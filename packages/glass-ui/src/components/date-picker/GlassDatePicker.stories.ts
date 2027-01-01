import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassDatePicker from './GlassDatePicker.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const initialValue = '2026-12-31'

const darkCanvas = 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);'

const meta = preview.meta({
  title: '表单组件/GlassDatePicker 日期选择器',
  component: GlassDatePicker,
  tags: ['autodocs'],
  args: {
    modelValue: initialValue,
    placeholder: '请选择日期',
    firstDayOfWeek: 1,
    clearable: true,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassDatePicker, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassDatePicker, initial: initialValue, size: 'small' }),
      h(ModelDemo, { component: GlassDatePicker, initial: initialValue, size: 'default' }),
      h(ModelDemo, { component: GlassDatePicker, initial: initialValue, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', firstDayOfWeek: 0 },
  render: (args) => () => h(ModelDemo, { component: GlassDatePicker, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: darkCanvas }, [
      h(ModelDemo, { component: GlassDatePicker, initial: args.modelValue, ...args }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: darkCanvas }, [
      h(ModelDemo, { component: GlassDatePicker, initial: args.modelValue, ...args }),
    ]),
})
