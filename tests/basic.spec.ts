import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import GlassSpace from '../packages/glass-ui/src/components/space/GlassSpace.vue'
import GlassDivider from '../packages/glass-ui/src/components/divider/GlassDivider.vue'
import GlassLink from '../packages/glass-ui/src/components/link/GlassLink.vue'
import GlassBadge from '../packages/glass-ui/src/components/badge/GlassBadge.vue'
import GlassAvatar from '../packages/glass-ui/src/components/avatar/GlassAvatar.vue'
import GlassProgress from '../packages/glass-ui/src/components/progress/GlassProgress.vue'
import GlassEmpty from '../packages/glass-ui/src/components/empty/GlassEmpty.vue'
import GlassSkeleton from '../packages/glass-ui/src/components/skeleton/GlassSkeleton.vue'
import GlassResult from '../packages/glass-ui/src/components/result/GlassResult.vue'
import GlassCard from '../packages/glass-ui/src/components/card/GlassCard.vue'
import GlassIcon from '../packages/glass-ui/src/components/icon/GlassIcon.vue'
import {
  createGlassIconMask,
  registerGlassIcons,
  resolveGlassIcon,
  unregisterGlassIcons,
} from '../packages/glass-ui/src/components/icon'
import GlassLoading from '../packages/glass-ui/src/components/loading/GlassLoading.vue'
import GlassBacktop from '../packages/glass-ui/src/components/backtop/GlassBacktop.vue'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true })
})

describe('基础展示组件', () => {
  it('Space 支持方向、换行、对齐与尺寸间距联动', async () => {
    const m = track(mountGlass(GlassSpace, { direction: 'vertical', wrap: true, justify: 'between', align: 'stretch', size: 'small' }, {
      slots: { default: () => [h('span', 'A'), h('span', 'B')] },
    }))
    await m.tick()
    const el = m.host.querySelector<HTMLElement>('.gu-space')!
    expect(el.classList.contains('is-vertical')).toBe(true)
    expect(el.classList.contains('is-wrap')).toBe(true)
    expect(el.classList.contains('is-justify-between')).toBe(true)
    expect(el.classList.contains('is-align-stretch')).toBe(true)
    expect(el.style.gap).toBe('var(--glass-space-xs)')

    const large = track(mountGlass(GlassSpace, { size: 'large' }))
    await large.tick()
    expect(large.host.querySelector<HTMLElement>('.gu-space')!.style.gap).toBe('var(--glass-space-md)')
  })

  it('Divider 渲染文案、方位与分隔角色', async () => {
    const m = track(mountGlass(GlassDivider, { contentPosition: 'left' }, { slots: { default: () => '分组' } }))
    await m.tick()
    const el = m.host.querySelector<HTMLElement>('.gu-divider')!
    expect(el.getAttribute('role')).toBe('separator')
    expect(el.getAttribute('aria-orientation')).toBe('horizontal')
    expect(el.classList.contains('is-left')).toBe(true)
    expect(el.textContent).toContain('分组')

    const vertical = track(mountGlass(GlassDivider, { direction: 'vertical' }))
    await vertical.tick()
    const vEl = vertical.host.querySelector<HTMLElement>('.gu-divider')!
    expect(vEl.classList.contains('is-vertical')).toBe(true)
    expect(vEl.getAttribute('aria-orientation')).toBe('vertical')
  })

  it('Link 支持类型颜色、禁用阻止点击与事件', async () => {
    let clicked = 0
    const m = track(mountGlass(GlassLink, { type: 'success', href: '#a', onClick: () => { clicked += 1 } }, {
      slots: { default: () => '详情' },
    }))
    await m.tick()
    const link = m.host.querySelector<HTMLAnchorElement>('.gu-link')!
    expect(link.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-success)')
    expect(link.getAttribute('href')).toBe('#a')
    fireClick(link)
    expect(clicked).toBe(1)

    const disabled = track(mountGlass(GlassLink, { disabled: true, onClick: () => { clicked += 1 } }, {
      slots: { default: () => '禁用' },
    }))
    await disabled.tick()
    const disabledLink = disabled.host.querySelector<HTMLAnchorElement>('.gu-link')!
    const event = new MouseEvent('click', { bubbles: true, cancelable: true })
    disabledLink.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
    expect(clicked).toBe(1)
    expect(disabledLink.getAttribute('aria-disabled')).toBe('true')
  })

  it('Badge 支持 max+、圆点、隐藏与自定义颜色', async () => {
    const m = track(mountGlass(GlassBadge, { value: 120, max: 99, type: 'warning' }, { slots: { default: () => h('span', '消息') } }))
    await m.tick()
    const badge = m.host.querySelector<HTMLElement>('.gu-badge__content')!
    expect(badge.textContent?.trim()).toBe('99+')
    expect(badge.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-warning)')

    const dot = track(mountGlass(GlassBadge, { isDot: true }))
    await dot.tick()
    expect(dot.host.querySelector('.gu-badge__content')?.classList.contains('is-dot')).toBe(true)
    expect(dot.host.querySelector('.gu-badge__content')?.classList.contains('is-standalone')).toBe(true)

    const hidden = track(mountGlass(GlassBadge, { value: 3, hidden: true }))
    await hidden.tick()
    expect(hidden.host.querySelector('.gu-badge__content')).toBeNull()

    const custom = track(mountGlass(GlassBadge, { value: 'NEW', color: '#a855f7' }))
    await custom.tick()
    expect(custom.host.querySelector<HTMLElement>('.gu-badge__content')!.style.getPropertyValue('--glass-accent').trim()).toBe('#a855f7')
  })

  it('Avatar 图片加载失败时回退到插槽，并支持方形', async () => {
    const m = track(mountGlass(GlassAvatar, { src: 'https://invalid.local/a.png', shape: 'square' }, {
      slots: { default: () => 'GU' },
    }))
    await m.tick()
    expect(m.host.querySelector('.gu-avatar')?.classList.contains('is-square')).toBe(true)
    const img = m.host.querySelector('img')!
    img.dispatchEvent(new Event('error'))
    await m.tick()
    expect(m.host.querySelector('img')).toBeNull()
    expect(m.host.querySelector('.gu-avatar')?.textContent).toBe('GU')
  })

  it('Progress 支持百分比钳制、环形、状态色与文字隐藏', async () => {
    const m = track(mountGlass(GlassProgress, { percentage: 150, status: 'warning' }))
    await m.tick()
    const el = m.host.querySelector<HTMLElement>('.gu-progress')!
    expect(el.getAttribute('aria-valuenow')).toBe('100')
    expect(el.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-warning)')
    expect(el.textContent).toContain('100%')

    const circle = track(mountGlass(GlassProgress, { percentage: 50, type: 'circle', showText: false }))
    await circle.tick()
    expect(circle.host.querySelectorAll('circle').length).toBe(2)
    expect(circle.host.querySelector('.gu-progress__text')).toBeNull()

    const negative = track(mountGlass(GlassProgress, { percentage: -20 }))
    await negative.tick()
    expect(negative.host.querySelector('.gu-progress')?.getAttribute('aria-valuenow')).toBe('0')
  })

  it('Empty 支持默认词典文案、自定义描述与额外插槽', async () => {
    const m = track(mountGlass(GlassEmpty))
    await m.tick()
    expect(m.host.querySelector('.gu-empty__description')?.textContent).toBe('暂无数据')

    const custom = track(mountGlass(GlassEmpty, { description: '没有设备' }, { slots: { default: () => h('button', '刷新') } }))
    await custom.tick()
    expect(custom.host.querySelector('.gu-empty__description')?.textContent).toBe('没有设备')
    expect(custom.host.querySelector('.gu-empty__extra button')?.textContent).toBe('刷新')
  })

  it('Skeleton 支持行数、头像、标题与 loading 插槽切换', async () => {
    const m = track(mountGlass(GlassSkeleton, { rows: 4, avatar: true, title: true, animated: false }))
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-skeleton')!
    expect(root.classList.contains('is-animated')).toBe(false)
    expect(m.host.querySelectorAll('.gu-skeleton__line').length).toBe(4)
    expect(m.host.querySelector('.gu-skeleton__avatar')).not.toBeNull()
    expect(m.host.querySelector('.gu-skeleton__title')).not.toBeNull()

    const loaded = track(mountGlass(GlassSkeleton, { loading: false }, { slots: { default: () => h('p', '内容') } }))
    await loaded.tick()
    expect(loaded.host.querySelector('.gu-skeleton')).toBeNull()
    expect(loaded.host.textContent).toContain('内容')
  })

  it('Result 支持状态图标、颜色、副标题与额外插槽', async () => {
    const m = track(mountGlass(GlassResult, { status: 'error', title: '失败', subTitle: '请重试' }, {
      slots: { default: () => h('button', '返回') },
    }))
    await m.tick()
    const el = m.host.querySelector<HTMLElement>('.gu-result')!
    expect(el.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-danger)')
    expect(el.textContent).toContain('失败')
    expect(el.textContent).toContain('请重试')
    expect(m.host.querySelector('.gu-result__icon .gu-icon')).not.toBeNull()
    expect(m.host.querySelector('.gu-result__extra button')?.textContent).toBe('返回')

    const defaultTitle = track(mountGlass(GlassResult))
    await defaultTitle.tick()
    expect(defaultTitle.host.querySelector('.gu-result__title')?.textContent).toBe('操作结果')
  })

  it('Card 支持 header/footer 插槽与 shadow 状态', async () => {
    const m = track(mountGlass(GlassCard, { shadow: 'never' }, {
      slots: { header: () => h('span', '标题'), default: () => h('p', '主体'), footer: () => h('span', '底部') },
    }))
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-card')!
    expect(root.classList.contains('is-shadow-never')).toBe(true)
    expect(m.host.querySelector('.gu-card__header')?.textContent).toBe('标题')
    expect(m.host.querySelector('.gu-card__body')?.textContent).toBe('主体')
    expect(m.host.querySelector('.gu-card__footer')?.textContent).toBe('底部')
  })

  it('Icon 支持 Iconify 短名、未知图标、spin、颜色与尺寸', async () => {
    const m = track(mountGlass(GlassIcon, { icon: 'close', size: 'large', spin: true, color: '#ff6b6b' }))
    await m.tick()
    const icon = m.host.querySelector<HTMLElement>('.gu-icon')!
    expect(icon.classList.contains('is-large')).toBe(true)
    expect(icon.classList.contains('is-spin')).toBe(true)
    expect(icon.style.color).toBe('#ff6b6b')
    expect(icon.style.getPropertyValue('--glass-icon-mask')).toContain('data:image/svg+xml')

    const missing = track(mountGlass(GlassIcon, { icon: 'ep:not-exist' }))
    await missing.tick()
    expect(missing.host.querySelector('.gu-icon')?.classList.contains('is-empty')).toBe(true)
  })

  it('图标注册表支持注册自定义 path、注销与解析回退', async () => {
    const mask = createGlassIconMask(['M0 0h10v10H0z'])
    expect(mask).toContain('data:image/svg+xml')
    expect(mask).toContain('viewBox')
    expect(resolveGlassIcon('')).toBe('')
    expect(resolveGlassIcon('ep:search')).toContain('data:image/svg+xml')

    const m = track(mountGlass(GlassIcon, { icon: 'app:probe' }))
    await m.tick()
    const icon = m.host.querySelector<HTMLElement>('.gu-icon')!
    expect(icon.classList.contains('is-empty')).toBe(true)

    registerGlassIcons({
      'app:probe': ['M0 0h10v10H0z'],
      bare: createGlassIconMask(['M1 1h4v4H1z'], '0 0 24 24'),
    })
    await nextTick()
    expect(icon.classList.contains('is-empty')).toBe(false)
    expect(icon.style.getPropertyValue('--glass-icon-mask')).toContain('data:image/svg+xml')
    expect(resolveGlassIcon('bare')).toBe(resolveGlassIcon('ep:bare'))

    unregisterGlassIcons(['app:probe', 'bare'])
    await nextTick()
    expect(icon.classList.contains('is-empty')).toBe(true)
    expect(resolveGlassIcon('app:probe')).toBe('')
  })

  it('Loading 支持文案、fullscreen 与关闭态', async () => {
    const m = track(mountGlass(GlassLoading, { fullscreen: true }))
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-loading')!
    expect(root.classList.contains('is-fullscreen')).toBe(true)
    expect(root.textContent).toContain('加载中')
    expect(root.querySelector('.gu-icon.is-spin')).not.toBeNull()

    const custom = track(mountGlass(GlassLoading, { text: '同步中' }))
    await custom.tick()
    expect(custom.host.textContent).toContain('同步中')

    const off = track(mountGlass(GlassLoading, { loading: false }))
    await off.tick()
    expect(off.host.querySelector('.gu-loading')).toBeNull()
  })

  it('Backtop 根据滚动距离显示并点击回顶', async () => {
    const scrollTo = vi.fn()
    const originalScrollTo = window.scrollTo
    window.scrollTo = scrollTo as unknown as typeof window.scrollTo
    const m = track(mountGlass(GlassBacktop, { visibilityHeight: 100 }))
    await m.tick()
    expect(m.host.querySelector('.gu-backtop')).toBeNull()

    Object.defineProperty(window, 'scrollY', { value: 260, writable: true, configurable: true })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    const button = m.host.querySelector<HTMLButtonElement>('.gu-backtop')!
    expect(button).not.toBeNull()
    expect(button.getAttribute('aria-label')).toBe('回到顶部')
    expect(button.querySelector('.gu-icon')).not.toBeNull()
    fireClick(button)
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })

    Object.defineProperty(window, 'scrollY', { value: 10, writable: true, configurable: true })
    window.dispatchEvent(new Event('scroll'))
    await wait()
    await nextTick()
    expect(m.host.querySelector('.gu-backtop')).toBeNull()
    window.scrollTo = originalScrollTo
  })
})
