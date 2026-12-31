import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTabs from './GlassTabs.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassTabItem } from './types'

const tabs: GlassTabItem[] = [
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel' },
  { label: '配网参数', name: 'wifi' },
  { label: '禁用项', name: 'disabled', disabled: true },
]

const meta = preview.meta({
  title: '导航组件/GlassTabs 标签页',
  component: GlassTabs,
  tags: ['autodocs'],
  args: {
    modelValue: 'info',
    items: tabs,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;' }, [
      h(ModelDemo, { component: GlassTabs, initial: 'info', items: tabs, size: 'small' }),
      h(ModelDemo, { component: GlassTabs, initial: 'channel', items: tabs, size: 'default' }),
      h(ModelDemo, { component: GlassTabs, initial: 'wifi', items: tabs, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: 'channel' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: 'channel' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#10b981', glassTheme: 'dark', modelValue: 'wifi' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})
