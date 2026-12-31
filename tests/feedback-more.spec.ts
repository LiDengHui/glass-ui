import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import GlassButton from '../packages/glass-ui/src/components/button/GlassButton.vue'
import GlassAlert from '../packages/glass-ui/src/components/alert/GlassAlert.vue'
import GlassTag from '../packages/glass-ui/src/components/tag/GlassTag.vue'
import GlassConfigProvider from '../packages/glass-ui/src/components/config-provider/GlassConfigProvider.vue'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
})

describe('基础反馈组件补充行为', () => {
  it('Button 支持图标、圆角、类型色、禁用与加载态', async () => {
    let clicks = 0
    const m = track(mountGlass(GlassButton, {
      type: 'success',
      round: true,
      icon: 'ep:search',
      onClick: () => { clicks += 1 },
    }, {
      slots: { default: () => '搜索' },
    }))
    await m.tick()
    const button = m.host.querySelector<HTMLButtonElement>('.gu-button')!
    expect(button.classList.contains('is-success')).toBe(true)
    expect(button.classList.contains('is-round')).toBe(true)
    expect(button.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-success)')
    expect(button.querySelector<HTMLElement>('.gu-button__icon')?.style.getPropertyValue('--glass-icon-mask')).toContain('data:image/svg+xml')
    fireClick(button)
    expect(clicks).toBe(1)

    const disabled = track(mountGlass(GlassButton, { disabled: true, onClick: () => { clicks += 1 } }, {
      slots: { default: () => '禁用' },
    }))
    await disabled.tick()
    const disabledButton = disabled.host.querySelector<HTMLButtonElement>('.gu-button')!
    expect(disabledButton.disabled).toBe(true)
    fireClick(disabledButton)
    expect(clicks).toBe(1)

    const loading = track(mountGlass(GlassButton, {
      loading: true,
      icon: 'ep:search',
      onClick: () => { clicks += 1 },
    }, {
      slots: { default: () => '加载' },
    }))
    await loading.tick()
    const loadingButton = loading.host.querySelector<HTMLButtonElement>('.gu-button')!
    expect(loadingButton.getAttribute('aria-busy')).toBe('true')
    expect(loadingButton.querySelector('.gu-button__spinner')).not.toBeNull()
    expect(loadingButton.querySelector('.gu-button__icon')).toBeNull()
    fireClick(loadingButton)
    expect(clicks).toBe(1)
  })

  it('Alert 支持类型图标、描述、禁用关闭与自定义颜色', async () => {
    const m = track(mountGlass(GlassAlert, {
      type: 'error',
      title: '失败',
      description: '详细说明',
      closable: false,
    }))
    await m.tick()
    const alert = m.host.querySelector<HTMLElement>('.gu-alert')!
    expect(alert.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-danger)')
    expect(alert.querySelector('.gu-alert__icon .gu-icon')).not.toBeNull()
    expect(alert.textContent).toContain('详细说明')
    expect(m.host.querySelector('.gu-alert__close')).toBeNull()

    const custom = track(mountGlass(GlassAlert, { color: '#a855f7', title: '自定义' }))
    await custom.tick()
    expect(custom.host.querySelector<HTMLElement>('.gu-alert')!.style.getPropertyValue('--glass-accent').trim()).toBe('#a855f7')
  })

  it('Tag 支持类型颜色、关闭事件与圆角', async () => {
    let closed = 0
    const m = track(mountGlass(GlassTag, {
      type: 'danger',
      round: true,
      closable: true,
      onClose: () => { closed += 1 },
    }, {
      slots: { default: () => '异常' },
    }))
    await m.tick()
    const tag = m.host.querySelector<HTMLElement>('.gu-tag')!
    expect(tag.classList.contains('is-round')).toBe(true)
    expect(tag.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-danger)')
    expect(tag.querySelector('.gu-tag__close .gu-icon')).not.toBeNull()
    fireClick(tag.querySelector('.gu-tag__close'))
    await wait()
    expect(closed).toBe(1)
  })

  it('ConfigProvider 将 theme/size/color 传递给后代组件', async () => {
    const m = track(mountGlass(GlassConfigProvider, {
      theme: 'dark',
      size: 'large',
      color: '#0ea5e9',
    }, {
      slots: {
        default: () => h(GlassButton, {}, { default: () => '全局配置' }),
      },
    }))
    await m.tick()
    const button = m.host.querySelector<HTMLButtonElement>('.gu-button')!
    expect(button.style.getPropertyValue('--glass-accent').trim()).toBe('#0ea5e9')
    expect(m.host.querySelector('.glass-config-provider')?.className).toContain('glass-theme-dark')
    expect(m.host.querySelector('.glass-config-provider')?.className).toContain('glass-size-large')
  })
})
