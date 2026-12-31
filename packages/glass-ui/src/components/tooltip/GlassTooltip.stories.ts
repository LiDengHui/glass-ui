import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTooltip from './GlassTooltip.vue'
import GlassButton from '../button/GlassButton.vue'

const meta = preview.meta({
  title: '反馈组件/GlassTooltip 文字提示',
  component: GlassTooltip,
  tags: ['autodocs'],
  args: {
    content: '这是一条毛玻璃文字提示',
    placement: 'top',
    trigger: 'hover',
    disabled: false,
    showDelay: 0,
    hideDelay: 100,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassTooltip, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '悬停查看提示' }),
  }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:14px;align-items:center;' }, [
      h(GlassTooltip, { content: 'Small 提示', size: 'small' }, { default: () => h(GlassButton, { size: 'small' }, { default: () => 'Small' }) }),
      h(GlassTooltip, { content: 'Default 提示', size: 'default' }, { default: () => h(GlassButton, { size: 'default' }, { default: () => 'Default' }) }),
      h(GlassTooltip, { content: 'Large 提示', size: 'large' }, { default: () => h(GlassButton, { size: 'large' }, { default: () => 'Large' }) }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', placement: 'right', trigger: 'click' },
  render: (args) => () => h(GlassTooltip, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '点击查看白色玻璃提示' }),
  }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', placement: 'bottom', trigger: 'hover' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassTooltip, args, { default: () => h(GlassButton, { type: 'info' }, { default: () => '悬停查看黑色玻璃提示' }) }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', placement: 'top', content: '自定义颜色提示' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassTooltip, args, { default: () => h(GlassButton, { color: '#a855f7' }, { default: () => '自定义颜色触发器' }) }),
  ]),
})
