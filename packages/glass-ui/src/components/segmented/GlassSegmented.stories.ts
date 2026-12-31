import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSegmented from './GlassSegmented.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]

const meta = preview.meta({
  title: '导航组件/GlassSegmented 分段控制器',
  component: GlassSegmented,
  tags: ['autodocs'],
  args: {
    modelValue: 'week',
    options,
    block: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassSegmented, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;align-items:flex-start;' }, [
      h(ModelDemo, { component: GlassSegmented, initial: 'day', options, size: 'small' }),
      h(ModelDemo, { component: GlassSegmented, initial: 'week', options, size: 'default' }),
      h(ModelDemo, { component: GlassSegmented, initial: 'month', options, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', block: true },
  render: (args) => () => h('div', { style: 'width:300px;' }, [
    h(ModelDemo, { component: GlassSegmented, initial: args.modelValue, ...args }),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassSegmented, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassSegmented, initial: args.modelValue, ...args }),
  ]),
})
