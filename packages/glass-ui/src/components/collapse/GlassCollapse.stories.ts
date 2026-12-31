import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassCollapse from './GlassCollapse.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassCollapseItem } from './types'

const items: GlassCollapseItem[] = [
  { name: '1', title: '什么是两层 SCSS Token？', content: '第一层是基础基数与色板，第二层由倍数派生并支持单独精确覆盖。' },
  { name: '2', title: '如何切换黑白毛玻璃？', content: '通过 glassTheme 属性或 GlassConfigProvider 的 theme 统一设置。' },
  { name: '3', title: '禁用面板示例', content: '该面板不可展开。', disabled: true },
]

const meta = preview.meta({
  title: '数据展示/GlassCollapse 折叠面板',
  component: GlassCollapse,
  tags: ['autodocs'],
  args: {
    modelValue: ['1'],
    items,
    accordion: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassCollapse, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:16px;' }, [
      h(ModelDemo, { component: GlassCollapse, initial: ['1'], items: items.slice(0, 2), size: 'small' }),
      h(ModelDemo, { component: GlassCollapse, initial: ['1'], items: items.slice(0, 2), size: 'default' }),
      h(ModelDemo, { component: GlassCollapse, initial: ['1'], items: items.slice(0, 2), size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', accordion: true },
  render: (args) => () => h(ModelDemo, { component: GlassCollapse, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassCollapse, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassCollapse, initial: args.modelValue, ...args }),
  ]),
})
