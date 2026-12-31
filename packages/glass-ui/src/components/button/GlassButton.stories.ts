import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassButton from './GlassButton.vue'
import type { GlassType } from '../../types'

const types: GlassType[] = ['primary', 'success', 'warning', 'danger', 'info']

const meta = preview.meta({
  title: '基础组件/GlassButton 按钮',
  component: GlassButton,
  tags: ['autodocs'],
  args: {
    type: 'primary',
    icon: undefined,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    disabled: false,
    loading: false,
    round: false,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassButton, args, { default: () => '确定按钮' }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(GlassButton, { size: 'small' }, { default: () => '小号 Small' }),
      h(GlassButton, { size: 'default' }, { default: () => '默认 Default' }),
      h(GlassButton, { size: 'large' }, { default: () => '大号 Large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:12px;flex-wrap:wrap;' },
      types.map((t) => h(GlassButton, { ...args, type: t }, { default: () => t }))),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:12px;flex-wrap:wrap;' },
      types.map((t) => h(GlassButton, { ...args, type: t }, { default: () => t }))),
})

export const CustomColor = meta.story({
  args: { color: '#8b5cf6', glassTheme: 'dark', round: true },
  render: (args) => () => h(GlassButton, args, { default: () => '自定义颜色圆角按钮' }),
})

export const WithIcon = meta.story({
  args: { icon: 'ep:search', type: 'primary' },
  render: (args) => () => h(GlassButton, args, { default: () => '搜索设备' }),
})
