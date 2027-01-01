import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import GlassMenu from '../packages/glass-ui/src/components/menu/GlassMenu.vue'
import type { GlassMenuItem } from '../packages/glass-ui/src/components/menu/types'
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

const items: GlassMenuItem[] = [
  { key: 'dashboard', label: '工作台', icon: 'ep:grid' },
  {
    key: 'devices',
    label: '设备管理',
    icon: 'ep:box',
    children: [
      { key: 'device-list', label: '设备列表', icon: 'ep:document' },
      {
        key: 'device-group',
        label: '分组配置',
        children: [
          { key: 'group-east', label: '华东分组' },
          { key: 'group-disabled', label: '已归档分组', disabled: true },
        ],
      },
    ],
  },
  {
    key: 'system',
    label: '系统设置',
    children: [
      { key: 'users', label: '用户与权限' },
      { key: 'notifications', label: '通知渠道' },
    ],
  },
]

function linkByText(text: string) {
  const el = [...document.querySelectorAll<HTMLButtonElement>('.gu-menu__link')].find((node) =>
    node.textContent?.includes(text),
  )
  if (!el) throw new Error(`未找到菜单项：${text}`)
  return el
}

describe('GlassMenu 多级导航菜单', () => {
  it('渲染多级子菜单与选中态', async () => {
    const m = track(
      mountGlass(GlassMenu, {
        items,
        modelValue: 'device-list',
        defaultOpenKeys: ['devices', 'device-group'],
      }),
    )
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-menu')!
    expect(root.classList.contains('gu-menu--vertical')).toBe(true)
    expect(root.getAttribute('aria-label')).toBe('导航菜单')
    expect(document.querySelectorAll('.gu-menu__submenu')).toHaveLength(2)
    const active = document.querySelector<HTMLElement>('.gu-menu__link.is-active')!
    expect(active.textContent).toContain('设备列表')
    expect(active.getAttribute('aria-current')).toBe('page')
    expect(document.querySelectorAll('.gu-menu__icon').length).toBeGreaterThan(0)
  })

  it('点击子菜单标题展开/收起并触发 open-change 与 update:openKeys', async () => {
    const openChanges: Array<Array<string | number>> = []
    const updates: Array<Array<string | number>> = []
    const m = track(
      mountGlass(GlassMenu, {
        items,
        defaultOpenKeys: [],
        'onOpen-change': (keys: Array<string | number>) => openChanges.push(keys),
        'onUpdate:openKeys': (keys: Array<string | number>) => updates.push(keys),
      }),
    )
    await m.tick()
    fireClick(linkByText('设备管理'))
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).not.toBeNull()
    expect(openChanges).toEqual([['devices']])
    expect(updates).toEqual([['devices']])
    expect(linkByText('设备管理')?.getAttribute('aria-expanded')).toBe('true')

    fireClick(linkByText('设备管理'))
    await wait(260)
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).toBeNull()
    expect(openChanges[openChanges.length - 1]).toEqual([])
  })

  it('点击叶子节点更新 v-model 并触发 select', async () => {
    let selectedKey: string | number | undefined
    let selectedLabel = ''
    const m = track(
      mountGlass(GlassMenu, {
        items,
        modelValue: '',
        defaultOpenKeys: ['devices', 'device-group'],
        onSelect: (key: string | number, item: GlassMenuItem) => {
          selectedKey = key
          selectedLabel = item.label
        },
      }),
    )
    await m.tick()
    fireClick(linkByText('华东分组'))
    await nextTick()
    expect(m.props.modelValue).toBe('group-east')
    expect(selectedKey).toBe('group-east')
    expect(selectedLabel).toBe('华东分组')
    expect(linkByText('华东分组')?.classList.contains('is-active')).toBe(true)
  })

  it('禁用菜单项与整体禁用时不响应选择', async () => {
    let selects = 0
    const disabledItem = track(
      mountGlass(GlassMenu, {
        items,
        defaultOpenKeys: ['devices', 'device-group'],
        onSelect: () => {
          selects += 1
        },
      }),
    )
    await disabledItem.tick()
    const disabledButton = linkByText('已归档分组')!
    expect(disabledButton.disabled).toBe(true)
    fireClick(disabledButton)
    await nextTick()
    expect(selects).toBe(0)
    disabledItem.unmount()

    const disabledRoot = track(
      mountGlass(GlassMenu, {
        items,
        disabled: true,
        defaultOpenKeys: ['devices'],
        onSelect: () => {
          selects += 1
        },
      }),
    )
    await disabledRoot.tick()
    expect(linkByText('设备列表')?.disabled).toBe(true)
    fireClick(linkByText('设备列表'))
    await nextTick()
    expect(selects).toBe(0)
  })

  it('手风琴模式同层级只展开一个子菜单', async () => {
    const updates: Array<Array<string | number>> = []
    const m = track(
      mountGlass(GlassMenu, {
        items,
        accordion: true,
        defaultOpenKeys: ['devices'],
        'onUpdate:openKeys': (keys: Array<string | number>) => updates.push(keys),
      }),
    )
    await m.tick()
    fireClick(linkByText('系统设置'))
    await nextTick()
    expect(updates[updates.length - 1]).toEqual(['system'])
    expect(linkByText('设备管理')?.getAttribute('aria-expanded')).toBe('false')
    expect(linkByText('系统设置')?.getAttribute('aria-expanded')).toBe('true')
  })

  it('hover 触发模式下悬停展开、移出延迟收起', async () => {
    const m = track(
      mountGlass(GlassMenu, {
        items,
        trigger: 'hover',
      }),
    )
    await m.tick()
    const group = linkByText('设备管理')!.closest<HTMLElement>('.gu-menu__item')!
    group.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).not.toBeNull()
    group.dispatchEvent(new MouseEvent('mouseleave'))
    await wait(80)
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).not.toBeNull()
    await wait(160)
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).toBeNull()
  })

  it('水平模式下选择叶子节点后收起子菜单', async () => {
    const openChanges: Array<Array<string | number>> = []
    const m = track(
      mountGlass(GlassMenu, {
        items,
        mode: 'horizontal',
        defaultOpenKeys: ['devices'],
        modelValue: '',
        onOpenChange: (keys: Array<string | number>) => openChanges.push(keys),
      }),
    )
    await m.tick()
    expect(m.host.querySelector('.gu-menu')?.classList.contains('gu-menu--horizontal')).toBe(true)
    fireClick(linkByText('设备列表'))
    await nextTick()
    expect(m.props.modelValue).toBe('device-list')
    expect(openChanges[openChanges.length - 1]).toEqual([])
    await wait(260)
    await nextTick()
    expect(document.querySelector('.gu-menu__submenu')).toBeNull()
  })
  it('item-suffix 插槽渲染到菜单项外侧并透传到子菜单层级', async () => {
    const m = track(
      mountGlass(
        GlassMenu,
        { items, modelValue: '', defaultOpenKeys: ['devices', 'device-group'] },
        {
          slots: {
            'item-suffix': (slotProps: { item: GlassMenuItem; level: number }) =>
              h('span', { class: 'suffix-probe' }, `${slotProps.item.key}:${slotProps.level}`),
          },
        },
      ),
    )
    await m.tick()
    const suffixes = [...document.querySelectorAll<HTMLElement>('.gu-menu__suffix .suffix-probe')]
    expect(suffixes.length).toBeGreaterThan(3)
    const rootSuffix = suffixes.find((node) => node.textContent === 'dashboard:0')
    expect(rootSuffix).not.toBeUndefined()
    expect(suffixes.find((node) => node.textContent === 'device-list:1')).not.toBeUndefined()
    expect(suffixes.find((node) => node.textContent === 'group-east:2')).not.toBeUndefined()
    expect(rootSuffix!.closest('.gu-menu__link')).toBeNull()
  })
})
