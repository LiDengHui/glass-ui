import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassInput from './GlassInput.vue'
import GlassIcon from '../icon/GlassIcon.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassInput 输入框',
  component: GlassInput,
  tags: ['autodocs'],
  args: {
    modelValue: '',
    type: 'text',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    placeholder: '请输入内容',
    clearable: true,
    disabled: false,
    prefixIcon: undefined,
    suffixIcon: undefined,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassInput, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  args: { placeholder: '尺寸预览' },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassInput, initial: '', size: 'small', placeholder: args.placeholder }),
      h(ModelDemo, { component: GlassInput, initial: '', size: 'default', placeholder: args.placeholder }),
      h(ModelDemo, { component: GlassInput, initial: '', size: 'large', placeholder: args.placeholder }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: '0xFD DEVICE_INFO' },
  render: (args) => () => h(ModelDemo, { component: GlassInput, initial: args.modelValue, ...args }, { prefix: () => '前缀' }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', type: 'password', modelValue: 'glass-secret' },
  render: (args) => () => h(ModelDemo, { component: GlassInput, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#8b5cf6', placeholder: '聚焦查看紫色描边', glassTheme: 'dark' },
  render: (args) => () => h(ModelDemo, { component: GlassInput, initial: args.modelValue, ...args }),
})

export const Slots = meta.story({
  render: () => () =>
    h(ModelDemo, {
      component: GlassInput,
      initial: '0xFD',
      clearable: true,
      prefixIcon: 'ep:search',
      suffixIcon: 'ep:setting',
      placeholder: '带图标、前缀与后缀插槽的输入框',
    }, {
      prepend: () => h('span', { style: 'display:inline-flex;align-items:center;gap:6px;' }, [
        h(GlassIcon, { icon: 'ep:message' }),
        '指令',
      ]),
      suffix: () => h(GlassIcon, { icon: 'ep:view' }),
      append: () => h('span', { style: 'display:inline-flex;align-items:center;' }, '查询'),
    }),
})
