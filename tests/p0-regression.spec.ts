import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import GlassSwitch from '../packages/glass-ui/src/components/switch/GlassSwitch.vue'
import GlassInput from '../packages/glass-ui/src/components/input/GlassInput.vue'
import GlassSelect from '../packages/glass-ui/src/components/select/GlassSelect.vue'
import GlassSlider from '../packages/glass-ui/src/components/slider/GlassSlider.vue'
import GlassTabs from '../packages/glass-ui/src/components/tabs/GlassTabs.vue'
import GlassDialog from '../packages/glass-ui/src/components/dialog/GlassDialog.vue'
import GlassButton from '../packages/glass-ui/src/components/button/GlassButton.vue'
import GlassAlert from '../packages/glass-ui/src/components/alert/GlassAlert.vue'
import GlassConfigProvider from '../packages/glass-ui/src/components/config-provider/GlassConfigProvider.vue'
import GlassUI, { useGlassConfig } from '../packages/glass-ui/src/index'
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

describe('非受控与受控模型统一行为', () => {
  it('Switch 无 v-model 点击翻转并发出正确 change', async () => {
    let changed: boolean | undefined
    const m = track(mountGlass(GlassSwitch, { modelValue: false, onChange: (v: boolean) => { changed = v } }, { vModel: false }))
    const btn = m.host.querySelector('.gu-switch') as HTMLButtonElement
    fireClick(btn)
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()
    expect(changed).toBe(true)
    expect(btn.getAttribute('aria-checked')).toBe('true')
  })

  it('Input 无 v-model 输入与清空都生效，且 clear 不触发 blur', async () => {
    const m = track(mountGlass(GlassInput, { modelValue: 'abc', clearable: true }, { vModel: false }))
    await m.tick()
    const input = m.host.querySelector('input') as HTMLInputElement
    let blurred = false
    input.addEventListener('blur', () => { blurred = true })

    const clearBtn = m.host.querySelector('.gu-input__icon-btn') as HTMLButtonElement
    const md = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    clearBtn.dispatchEvent(md)
    expect(md.defaultPrevented).toBe(true)
    fireClick(clearBtn)
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()

    expect(input.value).toBe('')
    expect(blurred).toBe(false)
  })

  it('Select 无 v-model 点选选项后回显更新', async () => {
    const m = track(mountGlass(GlassSelect, {
      modelValue: 'a',
      options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    }, { vModel: false }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-select__trigger'))
    await m.tick()
    const options = document.querySelectorAll('.gu-select__option')
    expect(options.length).toBe(2)
    fireClick(options[1])
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()
    expect(m.host.querySelector('.gu-select__label')?.textContent.trim()).toBe('B')
  })

  it('Tabs 无 v-model 点击切换激活项', async () => {
    const m = track(mountGlass(GlassTabs, {
      modelValue: 't1',
      items: [{ label: '1', name: 't1' }, { label: '2', name: 't2' }],
    }, { vModel: false }))
    await m.tick()
    const tabs = m.host.querySelectorAll('.gu-tabs__item')
    fireClick(tabs[1])
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()
    expect(tabs[1].classList.contains('is-active')).toBe(true)
  })

  it('Slider 无 v-model 键盘步进更新数值', async () => {
    const m = track(mountGlass(GlassSlider, { modelValue: 10, step: 5 }, { vModel: false }))
    await m.tick()
    const thumb = m.host.querySelector('.gu-slider__thumb') as HTMLElement
    thumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await new Promise((r) => setTimeout(r, 20))
    await m.tick()
    expect(thumb.getAttribute('aria-valuenow')).toBe('15')
  })

  it('Dialog 无 v-model 关闭释放滚动锁；多个弹窗 Esc 只关最上层', async () => {
    const m = track(mountGlass(GlassDialog, { modelValue: true }, { vModel: false }))
    await m.tick()
    expect(document.body.style.overflow).toBe('hidden')
    fireClick(document.querySelector('.gu-dialog__close'))
    await new Promise((r) => setTimeout(r, 350))
    expect(document.body.style.overflow).not.toBe('hidden')
    expect(document.querySelector('.gu-dialog')).toBeNull()

  })
})

describe('弹窗层叠与 Esc 栈', () => {
  it('同时打开两个 Dialog 时 Esc 只关闭最上层弹窗', async () => {
    const outer = track(mountGlass(GlassDialog, { modelValue: true, title: '外层弹窗' }, { vModel: true }))
    const inner = track(mountGlass(GlassDialog, { modelValue: true, title: '内层弹窗' }, { vModel: true }))
    await outer.tick()
    await new Promise((r) => setTimeout(r, 20))

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await new Promise((r) => setTimeout(r, 400))
    expect(outer.props.modelValue).toBe(true)
    expect(inner.props.modelValue).toBe(false)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await new Promise((r) => setTimeout(r, 400))
    expect(outer.props.modelValue).toBe(false)
  })
})

describe('ConfigProvider 父子合并与全局颜色覆盖', () => {
  it('内层只传 color/locale 不重置外层 theme/size', async () => {
    const Probe = {
      setup() {
        const c = useGlassConfig({})
        return () => h('span', { class: 'probe' }, `${c.theme.value}|${c.size.value}|${c.accent.value}`)
      },
    }
    const Inner = {
      render: () => h(GlassConfigProvider, { color: '#112233' }, { default: () => h(Probe) }),
    }
    const m = track(mountGlass(GlassConfigProvider, { theme: 'dark', size: 'large' }, { slots: { default: () => h(Inner) } }))
    await m.tick()
    expect(m.host.querySelector('.probe')?.textContent).toBe('dark|large|#112233')
  })

  it('ConfigProvider 全局 color 不被非 primary type 色覆盖（Button/Tag/Alert）', async () => {
    const m = track(mountGlass(GlassConfigProvider, { color: '#123456' }, {
      slots: { default: () => [h(GlassButton, { type: 'success' }), h(GlassAlert, { type: 'warning' })] },
    }))
    await m.tick()
    expect((m.host.querySelector('.gu-button') as HTMLElement).style.getPropertyValue('--glass-accent').trim()).toBe('#123456')
    expect((m.host.querySelector('.gu-alert') as HTMLElement).style.getPropertyValue('--glass-accent').trim()).toBe('#123456')
  })
})

describe('Alert 可重开与插件 install 全局配置', () => {
  it('Alert 关闭后可通过 v-model 外部重开，aria-label 走词典', async () => {
    const m = track(mountGlass(GlassAlert, { title: '提示' }, { vModel: true }))
    await m.tick()
    const closeBtn = m.host.querySelector('.gu-alert__close') as HTMLButtonElement
    expect(closeBtn.getAttribute('aria-label')).toBe('关闭警告')
    fireClick(closeBtn)
    await new Promise((r) => setTimeout(r, 40))
    await m.tick()
    expect(m.host.querySelector('.gu-alert')).toBeNull()

    m.props.modelValue = true
    await new Promise((r) => setTimeout(r, 40))
    await m.tick()
    expect(m.host.querySelector('.gu-alert')).not.toBeNull()
  })

  it('app.use(GlassUI, { theme, size, color, locale }) 注入全局默认', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const Probe = {
      setup() {
        const c = useGlassConfig({})
        return () => h('div', { class: 'install-probe' }, `${c.theme.value}|${c.size.value}|${c.accent.value}`)
      },
    }
    const app = createApp(Probe)
    app.use(GlassUI, { theme: 'dark', size: 'small', color: '#abcdef', locale: 'en-US' })
    app.mount(host)
    await nextTick()
    expect(host.querySelector('.install-probe')?.textContent).toBe('dark|small|#abcdef')
    app.unmount()
    host.remove()
  })
})
