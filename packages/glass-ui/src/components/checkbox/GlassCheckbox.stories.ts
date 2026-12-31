import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassCheckbox from './GlassCheckbox.vue'
import GlassCheckboxGroup from './GlassCheckboxGroup.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassCheckbox 复选框',
  component: GlassCheckbox,
  tags: ['autodocs'],
  args: {
    modelValue: true,
    label: '同意用户协议',
    indeterminate: false,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassCheckbox, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassCheckbox, initial: true, size: 'small', label: 'Small' }),
      h(ModelDemo, { component: GlassCheckbox, initial: true, size: 'default', label: 'Default' }),
      h(ModelDemo, { component: GlassCheckbox, initial: true, size: 'large', label: 'Large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () => h(ModelDemo, { component: GlassCheckbox, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', label: '黑色毛玻璃复选框' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassCheckbox, initial: args.modelValue, ...args }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', label: '自定义颜色复选框' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassCheckbox, initial: args.modelValue, ...args }),
  ]),
})

export const Group = meta.story({
  render: () => () =>
    h(ModelDemo, { component: GlassCheckboxGroup, initial: ['a'], disabled: false, direction: 'horizontal' }, {
      default: () => [
        h(GlassCheckbox, { value: 'a', label: '选项 A' }),
        h(GlassCheckbox, { value: 'b', label: '选项 B' }),
        h(GlassCheckbox, { value: 'c', label: '选项 C' }),
      ],
    }),
})
