import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import GlassScrollbar from '../packages/glass-ui/src/components/scrollbar/GlassScrollbar.vue'
import type {
  GlassScrollbarExpose,
  GlassScrollbarScrollPayload,
} from '../packages/glass-ui/src/components/scrollbar/types'

interface Metrics {
  clientHeight?: number
  scrollHeight?: number
  clientWidth?: number
  scrollWidth?: number
}

const cleanups: Array<() => void> = []

function setMetrics(wrap: HTMLElement, metrics: Metrics) {
  let top = 0
  let left = 0
  Object.defineProperties(wrap, {
    clientHeight: { configurable: true, get: () => metrics.clientHeight ?? 0 },
    scrollHeight: { configurable: true, get: () => metrics.scrollHeight ?? 0 },
    clientWidth: { configurable: true, get: () => metrics.clientWidth ?? 0 },
    scrollWidth: { configurable: true, get: () => metrics.scrollWidth ?? 0 },
    scrollTop: {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value
      },
    },
    scrollLeft: {
      configurable: true,
      get: () => left,
      set: (value: number) => {
        left = value
      },
    },
  })
}

function mountScrollbar(props: Record<string, unknown> = {}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const events: GlassScrollbarScrollPayload[] = []
  let instance: GlassScrollbarExpose | null = null
  const app: App = createApp({
    render: () =>
      h(
        GlassScrollbar,
        {
          ...props,
          ref: (el: unknown) => {
            instance = el as GlassScrollbarExpose | null
          },
          onScroll: (payload: GlassScrollbarScrollPayload) => {
            events.push(payload)
          },
        },
        { default: () => h('p', '滚动内容') },
      ),
  })
  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })
  return {
    host,
    root: () => host.querySelector<HTMLElement>('.gu-scrollbar')!,
    wrap: () => host.querySelector<HTMLElement>('.gu-scrollbar__wrap')!,
    bars: () => host.querySelectorAll<HTMLElement>('.gu-scrollbar__bar'),
    exposed: () => {
      if (!instance) throw new Error('GlassScrollbar 未暴露实例')
      return instance
    },
    events,
    tick: () => nextTick(),
  }
}

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  vi.useRealTimers()
})

describe('GlassScrollbar 滚动条', () => {
  it('内容未溢出时不渲染滚动条', async () => {
    const m = mountScrollbar({ height: 200 })
    setMetrics(m.wrap(), { clientHeight: 200, scrollHeight: 200, clientWidth: 200, scrollWidth: 200 })
    m.exposed().update()
    await m.tick()
    expect(m.bars()).toHaveLength(0)
    expect(m.root().style.height).toBe('200px')
  })

  it('垂直溢出渲染滑块并按比例计算尺寸与偏移', async () => {
    const m = mountScrollbar({ maxHeight: '50vh' })
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800 })
    m.exposed().update()
    await m.tick()
    const bar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical')!
    expect(bar).not.toBeNull()
    expect(bar.classList.contains('is-active')).toBe(true)
    const thumb = bar.querySelector<HTMLElement>('.gu-scrollbar__thumb')!
    expect(thumb.style.height).toBe('50px')
    expect(thumb.style.transform).toBe('translateY(0px)')

    m.exposed().setScrollTop(400)
    await m.tick()
    expect(thumb.style.transform).toBe('translateY(100px)')
    expect(m.root().style.maxHeight).toBe('50vh')
  })

  it('滑块遵循 minThumbSize 下限并可用 props 覆盖', async () => {
    const m = mountScrollbar({ minThumbSize: 40 })
    setMetrics(m.wrap(), { clientHeight: 200, scrollHeight: 4000 })
    m.exposed().update()
    await m.tick()
    const thumb = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical .gu-scrollbar__thumb')!
    expect(thumb.style.height).toBe('40px')
  })

  it('水平溢出渲染水平滑块并随 scrollLeft 移动', async () => {
    const m = mountScrollbar()
    setMetrics(m.wrap(), { clientWidth: 200, scrollWidth: 600 })
    m.exposed().update()
    await m.tick()
    const bar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-horizontal')!
    expect(bar).not.toBeNull()
    const thumb = bar.querySelector<HTMLElement>('.gu-scrollbar__thumb')!
    expect(thumb.style.width).toBe('67px')
    m.exposed().setScrollLeft(200)
    await m.tick()
    expect(thumb.style.transform).toBe('translateX(66.5px)')
  })

  it('滚动时派发 scroll 负载并刷新滑块', async () => {
    const m = mountScrollbar()
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800, clientWidth: 100, scrollWidth: 100 })
    m.exposed().update()
    m.exposed().setScrollTop(300)
    wrap.dispatchEvent(new Event('scroll'))
    await m.tick()
    expect(m.events).toHaveLength(1)
    expect(m.events[0]).toMatchObject({
      scrollTop: 300,
      scrollLeft: 0,
      scrollHeight: 800,
      clientHeight: 200,
      clientWidth: 100,
      scrollWidth: 100,
    })
    const thumb = m.host.querySelector<HTMLElement>('.gu-scrollbar__thumb')!
    expect(thumb.style.transform).toBe('translateY(75px)')
  })

  it('visibility=hover 时悬停显示、移出隐藏', async () => {
    const m = mountScrollbar({ visibility: 'hover' })
    setMetrics(m.wrap(), { clientHeight: 200, scrollHeight: 800 })
    m.exposed().update()
    await m.tick()
    const bar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical')!
    expect(bar.classList.contains('is-active')).toBe(false)
    m.root().dispatchEvent(new PointerEvent('pointerenter'))
    await m.tick()
    expect(bar.classList.contains('is-active')).toBe(true)
    m.root().dispatchEvent(new PointerEvent('pointerleave'))
    await m.tick()
    expect(bar.classList.contains('is-active')).toBe(false)
  })

  it('visibility=scroll 时滚动出现并在延时后隐藏', async () => {
    vi.useFakeTimers()
    const m = mountScrollbar({ visibility: 'scroll' })
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800 })
    m.exposed().update()
    await m.tick()
    const bar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical')!
    expect(bar.classList.contains('is-active')).toBe(false)
    wrap.dispatchEvent(new Event('scroll'))
    await m.tick()
    expect(bar.classList.contains('is-active')).toBe(true)
    vi.advanceTimersByTime(800)
    await m.tick()
    expect(bar.classList.contains('is-active')).toBe(false)
  })

  it('拖动滑块按位移比例滚动内容', async () => {
    const m = mountScrollbar()
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800 })
    m.exposed().update()
    await m.tick()
    const thumb = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical .gu-scrollbar__thumb')!
    thumb.dispatchEvent(new PointerEvent('pointerdown', { clientY: 100, bubbles: true }))
    await m.tick()
    expect(thumb.classList.contains('is-dragging')).toBe(true)
    thumb.dispatchEvent(new PointerEvent('pointermove', { clientY: 250, bubbles: true }))
    await m.tick()
    expect(wrap.scrollTop).toBe(600)
    expect(m.events.at(-1)?.scrollTop).toBe(600)
    thumb.dispatchEvent(new PointerEvent('pointerup', { clientY: 250, bubbles: true }))
    await m.tick()
    expect(thumb.classList.contains('is-dragging')).toBe(false)
  })

  it('点击垂直与水平轨道跳转到对应位置', async () => {
    const m = mountScrollbar()
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800, clientWidth: 200, scrollWidth: 600 })
    m.exposed().update()
    await m.tick()

    const verticalBar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-vertical')!
    verticalBar.getBoundingClientRect = () => ({ top: 0, left: 0, bottom: 200, right: 8, width: 8, height: 200, x: 0, y: 0, toJSON: () => ({}) })
    verticalBar.dispatchEvent(new PointerEvent('pointerdown', { clientY: 120, bubbles: true }))
    await m.tick()
    expect(wrap.scrollTop).toBe(380)

    const horizontalBar = m.host.querySelector<HTMLElement>('.gu-scrollbar__bar.is-horizontal')!
    horizontalBar.getBoundingClientRect = () => ({ top: 0, left: 0, bottom: 8, right: 200, width: 200, height: 8, x: 0, y: 0, toJSON: () => ({}) })
    horizontalBar.dispatchEvent(new PointerEvent('pointerdown', { clientX: 100, bubbles: true }))
    await m.tick()
    expect(wrap.scrollLeft).toBeGreaterThan(0)
  })

  it('暴露方法 scrollTo / scrollToTop / scrollToBottom / setScrollLeft', async () => {
    const m = mountScrollbar()
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 800, clientWidth: 200, scrollWidth: 600 })
    m.exposed().update()
    await m.tick()

    const scrollTo = vi.fn()
    Object.defineProperty(wrap, 'scrollTo', { configurable: true, writable: true, value: scrollTo })
    m.exposed().scrollTo({ top: 120, behavior: 'smooth' })
    expect(scrollTo).toHaveBeenCalledWith({ top: 120, behavior: 'smooth' })

    wrap.scrollTo = undefined as unknown as typeof wrap.scrollTo
    m.exposed().scrollTo(40, 260)
    expect(wrap.scrollLeft).toBe(40)
    expect(wrap.scrollTop).toBe(260)

    m.exposed().scrollTo(60)
    expect(wrap.scrollLeft).toBe(60)
    expect(wrap.scrollTop).toBe(260)

    m.exposed().scrollToBottom()
    expect(wrap.scrollTop).toBe(800)
    m.exposed().scrollToTop()
    expect(wrap.scrollTop).toBe(0)

    m.exposed().setScrollLeft(120)
    expect(wrap.scrollLeft).toBe(120)
  })

  it('focusable 与主题/尺寸/强调色属性生效', async () => {
    const m = mountScrollbar({ focusable: false, glassTheme: 'dark', size: 'large', color: '#8b5cf6' })
    await m.tick()
    expect(m.wrap().hasAttribute('tabindex')).toBe(false)
    expect(m.root().classList.contains('glass-theme-dark')).toBe(true)
    expect(m.root().classList.contains('glass-size-large')).toBe(true)
    expect(m.root().style.getPropertyValue('--glass-accent')).toBe('#8b5cf6')

    const m2 = mountScrollbar({ focusable: true })
    await m2.tick()
    expect(m2.wrap().getAttribute('tabindex')).toBe('0')
  })

  it('未溢出时禁用轨道点击与拖动', async () => {
    const m = mountScrollbar()
    const wrap = m.wrap()
    setMetrics(wrap, { clientHeight: 200, scrollHeight: 200 })
    m.exposed().update()
    await m.tick()
    expect(m.bars()).toHaveLength(0)
    const thumb = m.host.querySelector<HTMLElement>('.gu-scrollbar__thumb')
    expect(thumb).toBeNull()
  })
})
