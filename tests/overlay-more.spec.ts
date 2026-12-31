import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import GlassDialog from '../packages/glass-ui/src/components/dialog/GlassDialog.vue'
import GlassDrawer from '../packages/glass-ui/src/components/drawer/GlassDrawer.vue'
import GlassTooltip from '../packages/glass-ui/src/components/tooltip/GlassTooltip.vue'
import GlassPopover from '../packages/glass-ui/src/components/popover/GlassPopover.vue'
import GlassDropdown from '../packages/glass-ui/src/components/dropdown/GlassDropdown.vue'
import GlassMessage from '../packages/glass-ui/src/components/message/GlassMessage.vue'
import GlassNotification from '../packages/glass-ui/src/components/notification/GlassNotification.vue'
import { resetMessages, showMessage } from '../packages/glass-ui/src/components/message'
import { resetNotifications, showNotification } from '../packages/glass-ui/src/components/notification'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  resetMessages()
  resetNotifications()
  document.body.style.overflow = ''
})

describe('浮层与反馈组件增强行为', () => {
  it('Dialog 支持禁用遮罩关闭、禁用 ESC、lockScroll=false 与 closed 事件', async () => {
    let closed = 0
    const m = track(mountGlass(GlassDialog, {
      modelValue: true,
      title: '设置',
      closeOnClickModal: false,
      closeOnPressEscape: false,
      lockScroll: false,
      onClosed: () => { closed += 1 },
    }))
    await nextTick()
    await wait(40)
    await nextTick()
    const overlay = document.querySelector<HTMLElement>('.gu-dialog__overlay')!
    expect(overlay).not.toBeNull()
    expect(document.body.style.overflow).not.toBe('hidden')

    fireClick(overlay)
    await wait(40)
    expect(m.props.modelValue).toBe(true)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wait(40)
    expect(m.props.modelValue).toBe(true)

    fireClick(document.querySelector('.gu-dialog__close'))
    await wait(450)
    expect(m.props.modelValue).toBe(false)
    expect(closed).toBe(1)
  })

  it('Dialog 点击遮罩关闭', async () => {
    const m = track(mountGlass(GlassDialog, { modelValue: true, title: '默认弹窗' }))
    await nextTick()
    await wait(40)
    await nextTick()
    const overlay = document.querySelector<HTMLElement>('.gu-dialog__overlay')!
    fireClick(overlay)
    await wait(400)
    expect(m.props.modelValue).toBe(false)
    expect(document.querySelector('.gu-dialog')).toBeNull()
  })

  it('Dialog / Drawer 全屏模式为面板与遮罩添加 is-fullscreen 类', async () => {
    const dialog = mountGlass(GlassDialog, { modelValue: true, title: '全屏弹窗', fullscreen: true })
    await dialog.tick()
    await wait(40)
    await nextTick()
    expect(document.querySelector('.gu-dialog__overlay')?.classList.contains('is-fullscreen')).toBe(true)
    expect(document.querySelector('.gu-dialog')?.classList.contains('is-fullscreen')).toBe(true)
    dialog.unmount()

    const drawer = mountGlass(GlassDrawer, { modelValue: true, title: '全屏抽屉', side: 'left', fullscreen: true })
    await drawer.tick()
    await wait(350)
    await nextTick()
    expect(document.querySelector('.gu-drawer__overlay')?.classList.contains('is-fullscreen')).toBe(true)
    expect(document.querySelector('.gu-drawer')?.classList.contains('is-fullscreen')).toBe(true)
    drawer.unmount()

    const sized = mountGlass(GlassDrawer, { modelValue: true, title: '100% 抽屉', side: 'bottom', drawerSize: '100%' })
    await sized.tick()
    await wait(350)
    await nextTick()
    expect(document.querySelector('.gu-drawer')?.classList.contains('is-fullscreen')).toBe(true)
    sized.unmount()
  })

  it('Drawer 支持方向类、footer close 插槽与点击遮罩关闭', async () => {
    const withFooter = track(mountGlass(GlassDrawer, {
      modelValue: true,
      title: '详情',
      side: 'left',
    }, {
      slots: {
        default: () => '抽屉内容',
        footer: ({ close }: { close: () => void }) =>
          h('button', { class: 'drawer-footer-close', onClick: close }, '关闭'),
      },
    }))
    await nextTick()
    await wait(350)
    await nextTick()
    const panel = document.querySelector<HTMLElement>('.gu-drawer')!
    expect(panel.classList.contains('is-left')).toBe(true)
    expect(panel.textContent).toContain('抽屉内容')
    fireClick(document.querySelector('.drawer-footer-close'))
    await wait(450)
    expect(withFooter.props.modelValue).toBe(false)
    expect(document.querySelector('.gu-drawer')).toBeNull()

    const withOverlay = track(mountGlass(GlassDrawer, { modelValue: true, title: '右侧', side: 'right' }))
    await nextTick()
    await wait(350)
    await nextTick()
    fireClick(document.querySelector('.gu-drawer__overlay'))
    await wait(450)
    expect(withOverlay.props.modelValue).toBe(false)
  })

  it('Tooltip 支持点击与聚焦触发、自定义内容插槽与禁用态', async () => {
    const click = track(mountGlass(GlassTooltip, { trigger: 'click', content: '默认', hideDelay: 0 }, {
      slots: {
        default: () => h('button', { class: 'tip-btn' }, '触发'),
        content: () => h('span', { class: 'custom-tip' }, '自定义提示'),
      },
    }))
    await click.tick()
    fireClick(click.host.querySelector('.gu-tooltip__trigger'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip .custom-tip')?.textContent).toBe('自定义提示')
    fireClick(click.host.querySelector('.gu-tooltip__trigger'))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')).toBeNull()

    const focus = track(mountGlass(GlassTooltip, { trigger: 'focus', content: '聚焦提示', hideDelay: 0 }, {
      slots: { default: () => h('button', { class: 'focus-tip' }, 'F') },
    }))
    await focus.tick()
    focus.host.querySelector('.gu-tooltip__trigger')!.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')?.textContent).toContain('聚焦提示')
    focus.host.querySelector('.gu-tooltip__trigger')!.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')).toBeNull()

    const disabled = track(mountGlass(GlassTooltip, { content: '禁用', disabled: true }, {
      slots: { default: () => h('button', 'D') },
    }))
    await disabled.tick()
    disabled.host.querySelector('.gu-tooltip__trigger')!.dispatchEvent(new MouseEvent('mouseenter'))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')).toBeNull()
  })

  it('Popover 支持 hover 触发、受控 visible 与更新事件', async () => {
    const hover = track(mountGlass(GlassPopover, { trigger: 'hover', content: '悬停内容' }, {
      slots: { default: () => h('button', 'H') },
    }))
    await hover.tick()
    hover.host.querySelector('.gu-popover__trigger')!.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-popover')?.textContent).toContain('悬停内容')
    hover.host.querySelector('.gu-popover__trigger')!.dispatchEvent(new MouseEvent('mouseleave'))
    await wait(180)
    await nextTick()
    expect(document.querySelector('.gu-popover')).toBeNull()

    const controlled = track(mountGlass(GlassPopover, { visible: true, title: '标题', content: '受控内容' }, {
      vModelKey: 'visible',
      slots: { default: () => h('button', 'C') },
    }))
    await controlled.tick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-popover')?.textContent).toContain('受控内容')
    fireClick(controlled.host.querySelector('.gu-popover__trigger'))
    await wait()
    await nextTick()
    expect(controlled.props.visible).toBe(false)
    expect(document.querySelector('.gu-popover')).toBeNull()
  })

  it('Dropdown 支持禁用、hover 触发、禁用菜单项与 bottom-end 对齐', async () => {
    const disabled = track(mountGlass(GlassDropdown, { disabled: true, items: [{ label: 'A' }] }, {
      slots: { default: () => h('button', 'D') },
    }))
    await disabled.tick()
    fireClick(disabled.host.querySelector('.gu-dropdown'))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-dropdown__panel')).toBeNull()

    let command: string | number | undefined
    let visibleChanges: boolean[] = []
    const m = track(mountGlass(GlassDropdown, {
      items: [
        { label: '查看', command: 'view', icon: 'ep:view' },
        { label: '禁用', command: 'disabled', disabled: true },
        { label: '删除', command: 'delete', divided: true },
      ],
      placement: 'bottom-end',
      onCommand: (value: string | number) => { command = value },
      'onVisible-change': (value: boolean) => { visibleChanges.push(value) },
    }, {
      slots: { default: () => h('button', '菜单') },
    }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-dropdown'))
    await nextTick()
    await wait()
    await nextTick()
    const panel = document.querySelector<HTMLElement>('.gu-dropdown__panel')!
    expect(panel.style.transform).toBe('translate(-100%, 0)')
    const items = panel.querySelectorAll<HTMLButtonElement>('.gu-dropdown__item')
    expect(items[1].disabled).toBe(true)
    fireClick(items[1])
    await wait()
    expect(command).toBeUndefined()
    fireClick(items[2])
    await wait()
    await nextTick()
    expect(command).toBe('delete')
    expect(visibleChanges).toEqual([true, false])
    expect(document.querySelector('.gu-dropdown__panel')).toBeNull()

    const hover = track(mountGlass(GlassDropdown, { trigger: 'hover', items: [{ label: 'H' }] }, {
      slots: { default: () => h('button', 'H') },
    }))
    await hover.tick()
    hover.host.querySelector('.gu-dropdown')!.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-dropdown__panel')).not.toBeNull()
    hover.host.querySelector('.gu-dropdown')!.dispatchEvent(new MouseEvent('mouseleave'))
    await wait(180)
    await nextTick()
    expect(document.querySelector('.gu-dropdown__panel')).toBeNull()
  })

  it('Message / Notification 组件属性与命令式自动关闭', async () => {
    const message = track(mountGlass(GlassMessage, { message: '错误消息', type: 'error', showClose: false }))
    await message.tick()
    expect(message.host.querySelector('.gu-message__icon .gu-icon')).not.toBeNull()
    expect(message.host.querySelector('.gu-message__close')).toBeNull()
    expect(message.host.querySelector<HTMLElement>('.gu-message')!.style.getPropertyValue('--glass-accent').trim()).toBe('var(--glass-color-danger)')

    const notification = track(mountGlass(GlassNotification, { title: '通知标题', message: '通知正文', showClose: false }))
    await notification.tick()
    expect(notification.host.querySelector('.gu-notification__close')).toBeNull()
    expect(notification.host.textContent).toContain('通知标题')
    expect(notification.host.textContent).toContain('通知正文')
    expect(notification.host.querySelector('.gu-notification')?.getAttribute('role')).toBe('alert')

    showMessage({ message: '自动关闭消息', duration: 60 })
    showNotification({ message: '自动关闭通知', duration: 60 })
    await wait(40)
    await nextTick()
    expect(document.querySelectorAll('.gu-message-root .gu-message').length).toBeGreaterThan(0)
    expect(document.querySelectorAll('.gu-notification-root .gu-notification').length).toBeGreaterThan(0)
    await wait(160)
    await nextTick()
    expect(document.querySelector('.gu-message-root .gu-message')).toBeNull()
    expect(document.querySelector('.gu-notification-root .gu-notification')).toBeNull()
  })
})
