import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassInputNumber from './GlassInputNumber.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassInputNumber 数字输入框',
  component: GlassInputNumber,
  tags: ['autodocs'],
  args: {
    modelValue: 10,
    min: 0,
    max: 100,
    step: 1,
    precision: 0,
    disabled: false,
    controls: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassInputNumber, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassInputNumber, initial: 1, size: 'small', min: 0, max: 10 }),
      h(ModelDemo, { component: GlassInputNumber, initial: 5, size: 'default', min: 0, max: 10 }),
      h(ModelDemo, { component: GlassInputNumber, initial: 9, size: 'large', min: 0, max: 10 }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', step: 5 },
  render: (args) => () => h(ModelDemo, { component: GlassInputNumber, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', precision: 1, step: 0.5 },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassInputNumber, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassInputNumber, initial: args.modelValue, ...args }),
  ]),
})
