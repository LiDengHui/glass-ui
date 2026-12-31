import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSelect from './GlassSelect.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassSelectOption } from './types'

const sampleOptions: GlassSelectOption[] = [
  { label: 'DEVICE_INFO 设备信息查询', value: '0xFD' },
  { label: 'WIFI_CONFIG 配网配置', value: '0xFC' },
  { label: 'PROVISION_REQ 配网请求', value: '0xFB' },
  { label: '预留（禁用项）', value: '0xFE', disabled: true },
]

const meta = preview.meta({
  title: '表单组件/GlassSelect 选择器',
  component: GlassSelect,
  tags: ['autodocs'],
  args: {
    modelValue: '0xFD',
    options: sampleOptions,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    placeholder: '请选择指令',
    clearable: true,
    disabled: false,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassSelect, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassSelect, initial: '0xFD', size: 'small', options: sampleOptions }),
      h(ModelDemo, { component: GlassSelect, initial: '0xFC', size: 'default', options: sampleOptions }),
      h(ModelDemo, { component: GlassSelect, initial: '0xFB', size: 'large', options: sampleOptions }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: '0xFC' },
  render: (args) => () => h(ModelDemo, { component: GlassSelect, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: '0xFB' },
  render: (args) => () => h(ModelDemo, { component: GlassSelect, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#ec4899', glassTheme: 'dark', modelValue: '0xFD' },
  render: (args) => () => h(ModelDemo, { component: GlassSelect, initial: args.modelValue, ...args }),
})

export const Multiple = meta.story({
  render: () => () =>
    h(ModelDemo, {
      component: GlassSelect,
      initial: ['0xFD', '0xFC'],
      options: sampleOptions,
      multiple: true,
      clearable: true,
      placeholder: '请选择多个指令',
    }),
})
