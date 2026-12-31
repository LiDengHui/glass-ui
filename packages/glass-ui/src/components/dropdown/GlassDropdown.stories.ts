import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassDropdown from './GlassDropdown.vue'
import GlassButton from '../button/GlassButton.vue'
import type { GlassDropdownItem } from './types'

const items: GlassDropdownItem[] = [
  { label: '查看详情', command: 'view', icon: 'ep:view' },
  { label: '编辑配置', command: 'edit', icon: 'ep:edit' },
  { label: '删除设备', command: 'delete', icon: 'ep:delete', divided: true },
  { label: '禁用项', command: 'disabled', disabled: true },
]

const meta = preview.meta({
  title: '导航组件/GlassDropdown 下拉菜单',
  component: GlassDropdown,
  tags: ['autodocs'],
  args: {
    items,
    trigger: 'click',
    placement: 'bottom-start',
    disabled: false,
    visible: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassDropdown, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '更多操作 ▾' }),
  }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:14px;align-items:center;' }, [
      h(GlassDropdown, { items, size: 'small' }, { default: () => h(GlassButton, { size: 'small', type: 'info' }, { default: () => 'Small' }) }),
      h(GlassDropdown, { items, size: 'default' }, { default: () => h(GlassButton, { size: 'default', type: 'info' }, { default: () => 'Default' }) }),
      h(GlassDropdown, { items, size: 'large' }, { default: () => h(GlassButton, { size: 'large', type: 'info' }, { default: () => 'Large' }) }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', placement: 'bottom-end' },
  render: (args) => () => h(GlassDropdown, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '白色毛玻璃下拉菜单' }),
  }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassDropdown, args, { default: () => h(GlassButton, { type: 'info' }, { default: () => '黑色毛玻璃下拉菜单' }) }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassDropdown, args, { default: () => h(GlassButton, { color: '#a855f7' }, { default: () => '自定义颜色下拉菜单' }) }),
  ]),
})

export const Interactive = meta.story({
  render: () => {
    const last = ref('')
    return () => h('div', { style: 'display:flex;gap:12px;align-items:center;' }, [
      h(GlassDropdown, { items, onCommand: (command: string | number) => { last.value = String(command) } }, {
        default: () => h(GlassButton, { type: 'info' }, { default: () => '更多操作 ▾' }),
      }),
      h('span', { style: 'font-size:12px;opacity:0.75;' }, `最近命令：${last.value || '无'}`),
    ])
  },
})
