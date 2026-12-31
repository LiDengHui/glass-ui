import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSlider from './GlassSlider.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassSlider 滑块',
  component: GlassSlider,
  tags: ['autodocs'],
  args: {
    modelValue: 40,
    min: 0,
    max: 100,
    step: 1,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    disabled: false,
  },
})

export const Default = meta.story({
  render: (args) => () =>
    h('div', { style: 'display:flex;align-items:center;gap:14px;' }, [
      h(ModelDemo, { component: GlassSlider, initial: args.modelValue, ...args }),
    ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;' }, [
      h(ModelDemo, { component: GlassSlider, initial: 25, size: 'small' }),
      h(ModelDemo, { component: GlassSlider, initial: 50, size: 'default' }),
      h(ModelDemo, { component: GlassSlider, initial: 75, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: 60 },
  render: (args) => () => h(ModelDemo, { component: GlassSlider, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: 60 },
  render: (args) => () => h(ModelDemo, { component: GlassSlider, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#06b6d4', glassTheme: 'dark', modelValue: 72 },
  render: (args) => () => h(ModelDemo, { component: GlassSlider, initial: args.modelValue, ...args }),
})
