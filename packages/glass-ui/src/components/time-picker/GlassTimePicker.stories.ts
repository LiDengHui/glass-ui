import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTimePicker from './GlassTimePicker.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const initialValue = '09:30'
const darkCanvas = 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);'

const meta = preview.meta({
  title: '表单组件/GlassTimePicker 时间选择器',
  component: GlassTimePicker,
  tags: ['autodocs'],
  args: {
    modelValue: initialValue,
    placeholder: '请选择时间',
    showSeconds: false,
    clearable: true,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassTimePicker, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassTimePicker, initial: initialValue, size: 'small' }),
      h(ModelDemo, { component: GlassTimePicker, initial: initialValue, size: 'default' }),
      h(ModelDemo, { component: GlassTimePicker, initial: initialValue, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', showSeconds: true, modelValue: '09:30:15' },
  render: (args) => () => h(ModelDemo, { component: GlassTimePicker, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: darkCanvas }, [
      h(ModelDemo, { component: GlassTimePicker, initial: args.modelValue, ...args }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: darkCanvas }, [
      h(ModelDemo, { component: GlassTimePicker, initial: args.modelValue, ...args }),
    ]),
})
