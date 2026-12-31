import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassRadio from './GlassRadio.vue'
import GlassRadioGroup from './GlassRadioGroup.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassRadio 单选框',
  component: GlassRadio,
  tags: ['autodocs'],
  args: {
    modelValue: 'a',
    value: 'a',
    label: '选项 A',
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () =>
    h(ModelDemo, { component: GlassRadioGroup, initial: args.modelValue, size: args.size, glassTheme: args.glassTheme, color: args.color }, {
      default: () => [
        h(GlassRadio, { value: 'a', label: '选项 A' }),
        h(GlassRadio, { value: 'b', label: '选项 B' }),
        h(GlassRadio, { value: 'c', label: '选项 C' }),
      ],
    }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:18px;align-items:center;flex-wrap:wrap;' }, [
      h(GlassRadio, { modelValue: 'a', value: 'a', size: 'small', label: 'Small' }),
      h(GlassRadio, { modelValue: 'a', value: 'a', size: 'default', label: 'Default' }),
      h(GlassRadio, { modelValue: 'a', value: 'a', size: 'large', label: 'Large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () =>
    h(ModelDemo, { component: GlassRadioGroup, initial: 'a', glassTheme: args.glassTheme, color: args.color }, {
      default: () => [
        h(GlassRadio, { value: 'a', label: '白色毛玻璃 A' }),
        h(GlassRadio, { value: 'b', label: '白色毛玻璃 B' }),
      ],
    }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(ModelDemo, { component: GlassRadioGroup, initial: 'a', glassTheme: args.glassTheme }, {
        default: () => [
          h(GlassRadio, { value: 'a', label: '黑色毛玻璃 A' }),
          h(GlassRadio, { value: 'b', label: '黑色毛玻璃 B' }),
        ],
      }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(ModelDemo, { component: GlassRadioGroup, initial: 'a', color: args.color, glassTheme: args.glassTheme }, {
        default: () => [
          h(GlassRadio, { value: 'a', label: '自定义颜色 A' }),
          h(GlassRadio, { value: 'b', label: '自定义颜色 B' }),
        ],
      }),
    ]),
})
