import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTextarea from './GlassTextarea.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '表单组件/GlassTextarea 文本域',
  component: GlassTextarea,
  tags: ['autodocs'],
  args: {
    modelValue: '',
    rows: 3,
    autosize: false,
    maxlength: undefined,
    showWordLimit: false,
    placeholder: '请输入内容',
    clearable: false,
    disabled: false,
    resize: 'vertical',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: { clearable: true, showWordLimit: true, maxlength: 120, modelValue: '设备巡检记录：配网终端 A 通信正常' },
  render: (args) => () => h(ModelDemo, { component: GlassTextarea, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  args: { placeholder: '尺寸预览' },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassTextarea, initial: '', size: 'small', rows: 2, placeholder: args.placeholder }),
      h(ModelDemo, { component: GlassTextarea, initial: '', size: 'default', rows: 2, placeholder: args.placeholder }),
      h(ModelDemo, { component: GlassTextarea, initial: '', size: 'large', rows: 2, placeholder: args.placeholder }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: '浅色毛玻璃文本域', autosize: true },
  render: (args) => () => h(ModelDemo, { component: GlassTextarea, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: '深色毛玻璃文本域', showWordLimit: true, maxlength: 200 },
  render: (args) => () => h(ModelDemo, { component: GlassTextarea, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#8b5cf6', placeholder: '聚焦查看紫色描边', glassTheme: 'dark', clearable: true },
  render: (args) => () => h(ModelDemo, { component: GlassTextarea, initial: args.modelValue, ...args }),
})
