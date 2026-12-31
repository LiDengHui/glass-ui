import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSwitch from './GlassSwitch.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassSwitch 开关',
  component: GlassSwitch,
  tags: ['autodocs'],
  args: {
    modelValue: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    disabled: false,
  },
})

export const Default = meta.story({
  render: (args) => () =>
    h('div', { style: 'display:flex;align-items:center;gap:12px;' }, [
      h(ModelDemo, { component: GlassSwitch, initial: args.modelValue, ...args }),
      h('span', null, '点击开关可交互'),
    ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:20px;align-items:center;' }, [
      h(ModelDemo, { component: GlassSwitch, initial: true, size: 'small' }),
      h(ModelDemo, { component: GlassSwitch, initial: true, size: 'default' }),
      h(ModelDemo, { component: GlassSwitch, initial: true, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: true },
  render: (args) => () => h(ModelDemo, { component: GlassSwitch, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: true },
  render: (args) => () => h(ModelDemo, { component: GlassSwitch, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#10b981', glassTheme: 'dark', modelValue: true },
  render: (args) => () => h(ModelDemo, { component: GlassSwitch, initial: args.modelValue, ...args }),
})
