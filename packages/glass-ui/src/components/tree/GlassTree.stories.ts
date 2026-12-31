import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTree from './GlassTree.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassTreeNode } from '../../types'

const data: GlassTreeNode[] = [
  {
    label: '华东区域',
    value: 'east',
    children: [
      {
        label: '上海',
        value: 'sh',
        children: [
          { label: '浦东', value: 'pd' },
          { label: '徐汇', value: 'xh' },
        ],
      },
      { label: '杭州', value: 'hz' },
    ],
  },
  {
    label: '华北区域',
    value: 'north',
    children: [
      { label: '北京', value: 'bj' },
      { label: '天津', value: 'tj', disabled: true },
    ],
  },
]

const meta = preview.meta({
  title: '数据展示/GlassTree 树形控件',
  component: GlassTree,
  tags: ['autodocs'],
  args: {
    data,
    modelValue: 'sh',
    showCheckbox: false,
    defaultExpandAll: true,
    bordered: true,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassTree, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;' }, [
      h(ModelDemo, { component: GlassTree, initial: 'sh', data, defaultExpandAll: true, size: 'small' }),
      h(ModelDemo, { component: GlassTree, initial: 'sh', data, defaultExpandAll: true, size: 'default' }),
      h(ModelDemo, { component: GlassTree, initial: 'sh', data, defaultExpandAll: true, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', showCheckbox: true, modelValue: ['pd', 'hz'] },
  render: (args) => () => h(ModelDemo, { component: GlassTree, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', showCheckbox: true, modelValue: ['pd', 'bj'] },
  render: (args) => () => h('div', { style: 'padding:16px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassTree, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', showCheckbox: true, modelValue: ['xh', 'hz'] },
  render: (args) => () => h('div', { style: 'padding:16px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassTree, initial: args.modelValue, ...args }),
  ]),
})

export const CustomNode = meta.story({
  render: () => () => h(ModelDemo, { component: GlassTree, initial: 'sh', data, defaultExpandAll: true }, {
    node: ({ node }: { node: GlassTreeNode }) => h('span', { style: 'display:inline-flex;align-items:center;gap:6px;' }, [
      h('span', { style: 'opacity:0.6;' }, '●'),
      node.label,
    ]),
  }),
})
