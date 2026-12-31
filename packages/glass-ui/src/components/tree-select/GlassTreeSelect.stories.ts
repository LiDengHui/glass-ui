import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTreeSelect from './GlassTreeSelect.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassTreeNode } from '../../types'

const data: GlassTreeNode[] = [
  {
    label: '华东区域',
    value: 'east',
    children: [
      { label: '上海', value: 'sh' },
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
  title: '表单组件/GlassTreeSelect 树形选择',
  component: GlassTreeSelect,
  tags: ['autodocs'],
  args: {
    data,
    modelValue: 'sh',
    multiple: false,
    placeholder: '请选择区域',
    clearable: true,
    disabled: false,
    defaultExpandAll: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassTreeSelect, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassTreeSelect, initial: 'sh', data, defaultExpandAll: true, size: 'small' }),
      h(ModelDemo, { component: GlassTreeSelect, initial: 'hz', data, defaultExpandAll: true, size: 'default' }),
      h(ModelDemo, { component: GlassTreeSelect, initial: 'bj', data, defaultExpandAll: true, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: 'hz' },
  render: (args) => () => h(ModelDemo, { component: GlassTreeSelect, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', multiple: true, modelValue: ['sh', 'hz'] },
  render: (args) => () => h('div', { style: 'padding:16px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassTreeSelect, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', multiple: true, modelValue: ['sh', 'bj'] },
  render: (args) => () => h('div', { style: 'padding:16px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassTreeSelect, initial: args.modelValue, ...args }),
  ]),
})

export const Multiple = meta.story({
  render: () => () => h(ModelDemo, {
    component: GlassTreeSelect,
    initial: ['sh'],
    data,
    multiple: true,
    defaultExpandAll: true,
    clearable: true,
    placeholder: '请选择多个区域',
  }),
})
