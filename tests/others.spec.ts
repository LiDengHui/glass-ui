import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import GlassPopconfirm from '../packages/glass-ui/src/components/popconfirm/GlassPopconfirm.vue'
import GlassCarousel from '../packages/glass-ui/src/components/carousel/GlassCarousel.vue'
import GlassCarouselItem from '../packages/glass-ui/src/components/carousel/GlassCarouselItem.vue'
import GlassTimeline from '../packages/glass-ui/src/components/timeline/GlassTimeline.vue'
import GlassTimelineItem from '../packages/glass-ui/src/components/timeline/GlassTimelineItem.vue'
import GlassCalendar from '../packages/glass-ui/src/components/calendar/GlassCalendar.vue'
import GlassImage from '../packages/glass-ui/src/components/image/GlassImage.vue'
import GlassInfiniteScroll from '../packages/glass-ui/src/components/infinite-scroll/GlassInfiniteScroll.vue'
import GlassDialog from '../packages/glass-ui/src/components/dialog/GlassDialog.vue'
import GlassDivider from '../packages/glass-ui/src/components/divider/GlassDivider.vue'
import { fireClick, mountGlass, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  document.body.style.overflow = ''
})

describe('Others 组件：交互行为', () => {
  it('Popconfirm 点击触发、确认与取消回调并关闭浮层', async () => {
    let confirmed = 0
    let cancelled = 0
    const m = track(
      mountGlass(
        GlassPopconfirm,
        {
          title: '删除确认',
          content: '确定删除吗？',
          onConfirm: () => { confirmed++ },
          onCancel: () => { cancelled++ },
        },
        { slots: { default: () => h('button', { class: 'pc-trigger' }, '删除') } },
      ),
    )
    await m.tick()
    fireClick(m.host.querySelector('.pc-trigger'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-popover')?.textContent).toContain('删除确认')
    const actions = document.querySelectorAll<HTMLButtonElement>('.gu-popconfirm__actions .gu-button')
    fireClick(actions[1])
    await wait()
    await nextTick()
    expect(confirmed).toBe(1)
    expect(cancelled).toBe(0)
    expect(document.querySelector('.gu-popover')).toBeNull()

    fireClick(m.host.querySelector('.pc-trigger'))
    await nextTick()
    await wait()
    await nextTick()
    const nextActions = document.querySelectorAll<HTMLButtonElement>('.gu-popconfirm__actions .gu-button')
    fireClick(nextActions[0])
    await wait()
    await nextTick()
    expect(cancelled).toBe(1)
  })

  it('Carousel 指示器与箭头切换、循环与禁用边界', async () => {
    const slides = () => [
      h(GlassCarouselItem, { label: 'A' }, { default: () => 'A' }),
      h(GlassCarouselItem, { label: 'B' }, { default: () => 'B' }),
      h(GlassCarouselItem, { label: 'C' }, { default: () => 'C' }),
    ]
    const m = track(
      mountGlass(GlassCarousel, { autoplay: false, modelValue: 0, arrow: 'always' }, { slots: { default: slides } }),
    )
    await m.tick()
    await wait()
    await m.tick()
    const indicators = m.host.querySelectorAll<HTMLButtonElement>('.gu-carousel__indicator')
    expect(indicators.length).toBe(3)
    fireClick(indicators[1])
    await nextTick()
    expect(m.props.modelValue).toBe(1)
    fireClick(m.host.querySelector('.gu-carousel__arrow.is-next'))
    await nextTick()
    expect(m.props.modelValue).toBe(2)
    fireClick(m.host.querySelector('.gu-carousel__arrow.is-next'))
    await nextTick()
    expect(m.props.modelValue).toBe(0)
    fireClick(m.host.querySelector('.gu-carousel__arrow.is-prev'))
    await nextTick()
    expect(m.props.modelValue).toBe(2)

    const bounded = track(
      mountGlass(GlassCarousel, { autoplay: false, loop: false, modelValue: 0, arrow: 'always' }, { slots: { default: slides } }),
    )
    await bounded.tick()
    await wait()
    await bounded.tick()
    const prev = bounded.host.querySelector<HTMLButtonElement>('.gu-carousel__arrow.is-prev')!
    expect(prev.disabled).toBe(true)
    fireClick(bounded.host.querySelector('.gu-carousel__arrow.is-next'))
    await nextTick()
    expect(bounded.props.modelValue).toBe(1)
  })

  it('Timeline 渲染时间戳、类型节点、倒序与顶部时间戳', async () => {
    const m = track(
      mountGlass(GlassTimeline, { reverse: true }, {
        slots: {
          default: () => [
            h(GlassTimelineItem, { timestamp: '2026-12-31', type: 'success' }, { default: () => '内容一' }),
            h(GlassTimelineItem, { timestamp: '2027-01-01', placement: 'top', hollow: true }, { default: () => '内容二' }),
          ],
        },
      }),
    )
    await m.tick()
    expect(m.host.querySelector('.gu-timeline.is-reverse')).not.toBeNull()
    expect(m.host.textContent).toContain('内容一')
    expect(m.host.querySelectorAll('.gu-timeline-item__timestamp').length).toBe(2)
    expect(m.host.querySelector('.gu-timeline-item.is-placement-top')).not.toBeNull()
    expect(m.host.querySelector('.gu-timeline-item.is-hollow')).not.toBeNull()
  })

  it('Calendar 选择日期、切换月份与回到今天', async () => {
    const m = track(mountGlass(GlassCalendar, { modelValue: new Date(2026, 11, 31) }))
    await m.tick()
    expect(m.host.querySelector('.gu-calendar__title')?.textContent).toContain('2026')
    const days = Array.from(m.host.querySelectorAll<HTMLButtonElement>('.gu-calendar__day'))
    const day15 = days.find((day) => day.textContent?.trim() === '15' && !day.classList.contains('is-outside'))!
    fireClick(day15)
    await nextTick()
    expect((m.props.modelValue as Date).getDate()).toBe(15)
    expect(day15.classList.contains('is-selected')).toBe(true)

    const navs = m.host.querySelectorAll<HTMLButtonElement>('.gu-calendar__nav')
    fireClick(navs[1])
    await nextTick()
    expect(m.host.querySelector('.gu-calendar__title')?.textContent).toContain('2027')
    fireClick(m.host.querySelector('.gu-calendar__today'))
    await nextTick()
    expect((m.props.modelValue as Date).getFullYear()).toBe(new Date().getFullYear())
  })

  it('Image 加载失败回退、打开预览、切换与关闭', async () => {
    let opened = 0
    let closed = 0
    const m = track(
      mountGlass(GlassImage, {
        src: 'a.png',
        alt: '示例图片',
        previewSrcList: ['a.png', 'b.png', 'c.png'],
        onPreviewOpen: () => { opened++ },
        onPreviewClose: () => { closed++ },
      }),
    )
    await m.tick()
    const img = m.host.querySelector<HTMLImageElement>('.gu-image__img')!
    expect(img.getAttribute('src')).toBe('a.png')
    fireClick(m.host.querySelector('.gu-image'))
    await wait()
    await m.tick()
    expect(opened).toBe(1)
    const preview = document.querySelector('.gu-image-preview')
    expect(preview).not.toBeNull()
    expect(preview?.querySelector('.gu-image-preview__img')?.getAttribute('src')).toBe('a.png')
    fireClick(document.querySelector('.gu-image-preview__arrow.is-next'))
    await nextTick()
    expect(document.querySelector('.gu-image-preview__img')?.getAttribute('src')).toBe('b.png')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wait()
    await m.tick()
    expect(closed).toBe(1)
    expect(document.querySelector('.gu-image-preview')).toBeNull()

    img.dispatchEvent(new Event('error'))
    await nextTick()
    expect(m.host.textContent).toContain('图片加载失败')
  })

  it('InfiniteScroll 滚动到底部触发一次加载并展示状态', async () => {
    let loads = 0
    const m = track(
      mountGlass(
        GlassInfiniteScroll,
        { height: 100, distance: 60, onLoad: () => { loads++ } },
        { slots: { default: () => h('div', { style: 'height:400px' }, '长内容') } },
      ),
    )
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-infinite-scroll')!
    Object.defineProperty(root, 'scrollHeight', { value: 400, configurable: true })
    Object.defineProperty(root, 'clientHeight', { value: 100, configurable: true })
    Object.defineProperty(root, 'scrollTop', { value: 260, configurable: true, writable: true })
    root.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(loads).toBe(1)
    root.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(loads).toBe(1)

    const loading = track(
      mountGlass(GlassInfiniteScroll, { loading: true }, { slots: { default: () => '内容' } }),
    )
    await loading.tick()
    expect(loading.host.textContent).toContain('加载中')
  })

  it('Dialog 全屏与 header 插槽、Divider 虚线样式', async () => {
    const dialog = track(
      mountGlass(GlassDialog, { modelValue: true, fullscreen: true }, {
        slots: { header: () => h('span', { class: 'custom-dialog-header' }, '自定义标题'), default: () => '内容' },
      }),
    )
    await dialog.tick()
    await wait()
    expect(document.querySelector('.gu-dialog.is-fullscreen')).not.toBeNull()
    expect(document.querySelector('.custom-dialog-header')?.textContent).toBe('自定义标题')

    const divider = track(
      mountGlass(GlassDivider, { borderStyle: 'dashed' }, { slots: { default: () => '分隔' } }),
    )
    await divider.tick()
    expect(divider.host.querySelector('.gu-divider.is-dashed')).not.toBeNull()
  })
})
