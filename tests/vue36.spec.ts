import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import { vaporInteropPlugin } from 'vue'
import GlassSelect from '../packages/glass-ui/src/components/select/GlassSelect.vue'
import GlassSlider from '../packages/glass-ui/src/components/slider/GlassSlider.vue'
import GlassDialog from '../packages/glass-ui/src/components/dialog/GlassDialog.vue'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  document.body.style.overflow = ''
})

describe('Vue 3.5/3.6 原生 API：useId / useTemplateRef / onWatcherCleanup / Teleport defer', () => {
  it('Select 使用 useId 建立 aria-controls / aria-activedescendant 联动', async () => {
    const m = track(mountGlass(GlassSelect, {
      modelValue: 'a',
      options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    }, { vModel: true }))
    await m.tick()
    const trigger = m.host.querySelector('.gu-select__trigger') as HTMLElement
    fireClick(trigger)
    await nextTick()
    await new Promise((r) => setTimeout(r, 30))

    const listbox = document.getElementById(trigger.getAttribute('aria-controls')!) as HTMLElement
    expect(listbox).not.toBeNull()
    const opts = listbox.querySelectorAll('.gu-select__option')
    expect(opts[0].id).toBeTruthy()
    expect(trigger.getAttribute('aria-activedescendant')).toBe(opts[0].id)

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await nextTick()
    expect(trigger.getAttribute('aria-activedescendant')).toBe(opts[1].id)
  })

  it('Slider 的 useTemplateRef 正确绑定到轨道 DOM 并支持指针计算', async () => {
    const m = track(mountGlass(GlassSlider, { modelValue: 0, min: 0, max: 100 }, { vModel: true }))
    await m.tick()
    const trackEl = m.host.querySelector('.gu-slider__track') as HTMLElement
    trackEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 6, right: 200, bottom: 6, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect

    m.host.querySelector('.gu-slider')?.dispatchEvent(
      new PointerEvent('pointerdown', { clientX: 100, button: 0, bubbles: true }),
    )
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()
    expect(m.props.modelValue).toBe(50)
  })

  it('Dialog 使用 Teleport defer 挂载到 body，标题 useId 关联 aria-labelledby，且 id 唯一', async () => {
    // 同一个 Vue 应用实例内挂载两个弹窗（真实业务只有一个 app 实例，useId 计数器共享）
    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp({
      render: () => [
        h(GlassDialog, { modelValue: true, title: '弹窗A' }),
        h(GlassDialog, { modelValue: true, title: '弹窗B' }),
      ],
    })
    app.use(vaporInteropPlugin)
    app.mount(host)
    cleanups.push(() => { app.unmount(); host.remove() })
    await nextTick()
    await new Promise((r) => setTimeout(r, 60))
    await nextTick()

    const dialogs = Array.from(document.querySelectorAll<HTMLElement>('.gu-dialog'))
    const dialogA = dialogs.find((d) => d.textContent?.includes('弹窗A'))!
    const dialogB = dialogs.find((d) => d.textContent?.includes('弹窗B'))!
    expect(dialogA).toBeTruthy()
    expect(dialogB).toBeTruthy()
    const labelledbyA = dialogA.getAttribute('aria-labelledby')
    const labelledbyB = dialogB.getAttribute('aria-labelledby')
    expect(labelledbyA).toBeTruthy()
    expect(labelledbyB).toBeTruthy()
    expect(labelledbyA).not.toBe(labelledbyB)
    expect(dialogA.querySelector('h3')?.id).toBe(labelledbyA)
    expect(dialogA.getAttribute('aria-label')).toBeNull()
  })

  it('onWatcherCleanup 在组件未关闭直接卸载时正确清理层叠栈顶', async () => {
    const bottom = track(mountGlass(GlassDialog, { modelValue: true, title: '底层弹窗' }, { vModel: true }))
    const top = track(mountGlass(GlassDialog, { modelValue: true, title: '顶层弹窗' }, { vModel: true }))
    await nextTick()
    await new Promise((r) => setTimeout(r, 50))

    // top 后打开位于栈顶；不关闭直接卸载 top，触发 onWatcherCleanup 移出栈
    top.unmount()
    cleanups.splice(cleanups.indexOf(top.unmount), 1)
    await nextTick()

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await new Promise((r) => setTimeout(r, 400))
    expect(bottom.props.modelValue).toBe(false)
  })
})
