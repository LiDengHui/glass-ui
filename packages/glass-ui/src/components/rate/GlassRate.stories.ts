import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassRate from './GlassRate.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassRate 评分',
  component: GlassRate,
  tags: ['autodocs'],
  args: {
    modelValue: 3.5,
    max: 5,
    allowHalf: true,
    disabled: false,
    showScore: true,
    clearable: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassRate, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
      h(ModelDemo, { component: GlassRate, initial: 2, size: 'small', showScore: true }),
      h(ModelDemo, { component: GlassRate, initial: 3, size: 'default', showScore: true }),
      h(ModelDemo, { component: GlassRate, initial: 4, size: 'large', showScore: true }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () => h(ModelDemo, { component: GlassRate, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassRate, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassRate, initial: args.modelValue, ...args }),
  ]),
})
