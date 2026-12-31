import { afterEach, describe, expect, it } from 'vitest'
import { createApp, createVaporApp, h, nextTick, reactive, ref, type App, vaporInteropPlugin } from 'vue'
import GlassTag from '../packages/glass-ui/src/components/tag/GlassTag.vue'
import GlassButton from '../packages/glass-ui/src/components/button/GlassButton.vue'
import GlassSwitch from '../packages/glass-ui/src/components/switch/GlassSwitch.vue'
import GlassConfigProvider from '../packages/glass-ui/src/components/config-provider/GlassConfigProvider.vue'
import GlassIcon from '../packages/glass-ui/src/components/icon/GlassIcon.vue'

const cleanups: Array<() => void> = []
function trackCleanup(fn: () => void) {
  cleanups.push(fn)
}
afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
})

function mountVdomWithInterop(renderFn: () => unknown) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const app: App = createApp({ render: renderFn })
  app.use(vaporInteropPlugin)
  app.mount(host)
  trackCleanup(() => {
    app.unmount()
    host.remove()
  })
  return host
}

function mountPureVapor(component: unknown, props: Record<string, unknown> = {}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const app = createVaporApp(component as never, props as never)
  app.mount(host)
  trackCleanup(() => {
    app.unmount()
    host.remove()
  })
  return host
}

describe('Vapor GlassTag（VDOM interop 与纯 Vapor）', () => {
  it('VDOM interop：插槽、样式与响应 props、跨模式事件', async () => {
    const reactiveProps = reactive<Record<string, unknown>>({ type: 'success', round: true, closable: true })
    let closed = 0
    reactiveProps.onClose = () => { closed++ }
    const host = mountVdomWithInterop(() => h(GlassTag, reactiveProps, { default: () => 'Vapor 标签文本' }))
    await nextTick()

    const tag = host.querySelector('.gu-tag') as HTMLElement
    expect(tag.textContent).toContain('Vapor 标签文本')
    expect(tag.classList.contains('is-round')).toBe(true)
    expect(tag.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-success)')

    reactiveProps.closable = false
    await nextTick()
    expect(host.querySelector('.gu-tag__close')).toBeNull()
    reactiveProps.closable = true
    await nextTick()
    ;(host.querySelector('.gu-tag__close') as HTMLButtonElement).click()
    await new Promise((r) => setTimeout(r, 30))
    expect(closed).toBe(1)
  })

  it('纯 Vapor createVaporApp：不加载 VDOM 挂载与事件', async () => {
    let closed = 0
    const host = mountPureVapor(GlassTag, { round: true, closable: true, onClose: () => { closed++ } })
    const tag = host.querySelector('.gu-tag') as HTMLElement
    expect(tag.classList.contains('is-round')).toBe(true)
    ;(host.querySelector('.gu-tag__close') as HTMLButtonElement).click()
    await new Promise((r) => setTimeout(r, 30))
    expect(closed).toBe(1)
  })
})

describe('Vapor GlassButton', () => {
  it('纯 Vapor createVaporApp 挂载带图标的 Button，内部图标无需互操作插件', async () => {
    const host = mountPureVapor(GlassButton, { icon: 'ep:search' })
    const btn = host.querySelector('button.gu-button') as HTMLButtonElement
    expect(btn.querySelector('.gu-button__icon.gu-icon')).not.toBeNull()
  })

  it('VDOM 应用使用 GlassIcon 不依赖 vaporInteropPlugin', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp({ render: () => h(GlassIcon, { icon: 'ep:search' }) })
    app.mount(host)
    await nextTick()
    expect(host.querySelector('.gu-icon')).not.toBeNull()
    app.unmount()
    host.remove()
  })

  it('VDOM interop：插槽、加载禁用点击拦截、跨边界 inject ConfigProvider color', async () => {
    const loading = ref(false)
    let clicks = 0
    const host = mountVdomWithInterop(() =>
      h(GlassConfigProvider, { color: '#123456' }, {
        default: () =>
          h(GlassButton, {
            type: 'primary',
            loading: loading.value,
            onClick: () => { clicks++ },
          }, { default: () => '液态按钮' }),
      }),
    )
    await nextTick()
    const btn = host.querySelector('button.gu-button') as HTMLButtonElement
    expect(btn.textContent?.trim()).toBe('液态按钮')
    expect(btn.style.getPropertyValue('--glass-accent').trim()).toBe('#123456')

    btn.click()
    await new Promise((r) => setTimeout(r, 30))
    expect(clicks).toBe(1)

    loading.value = true
    await nextTick()
    expect(btn.querySelector('.gu-button__spinner')).not.toBeNull()
    btn.click()
    await new Promise((r) => setTimeout(r, 30))
    expect(clicks).toBe(1)
  })

  it('纯 Vapor createVaporApp 挂载 Button 并触发点击', async () => {
    let clicks = 0
    const host = mountPureVapor(GlassButton, { round: true, onClick: () => { clicks++ } })
    const btn = host.querySelector('button.gu-button') as HTMLButtonElement
    expect(btn.classList.contains('is-round')).toBe(true)
    btn.click()
    await new Promise((r) => setTimeout(r, 30))
    expect(clicks).toBe(1)
  })
})

describe('Vapor GlassSwitch', () => {
  it('VDOM interop：受控 v-model 切换与 aria-checked 同步', async () => {
    const state = ref(false)
    const host = mountVdomWithInterop(() =>
      h(GlassSwitch, {
        modelValue: state.value,
        'onUpdate:modelValue': (v: boolean) => { state.value = v },
      }),
    )
    await nextTick()
    const sw = host.querySelector('button[role="switch"]') as HTMLButtonElement
    expect(sw.getAttribute('aria-checked')).toBe('false')
    sw.click()
    await new Promise((r) => setTimeout(r, 40))
    await nextTick()
    expect(state.value).toBe(true)
    expect(sw.getAttribute('aria-checked')).toBe('true')
  })

  it('纯 Vapor createVaporApp：点击切换内部非受控状态', async () => {
    const host = mountPureVapor(GlassSwitch, { modelValue: false })
    const sw = host.querySelector('button[role="switch"]') as HTMLButtonElement
    sw.click()
    await new Promise((r) => setTimeout(r, 40))
    await nextTick()
    expect(sw.getAttribute('aria-checked')).toBe('true')
  })
})
