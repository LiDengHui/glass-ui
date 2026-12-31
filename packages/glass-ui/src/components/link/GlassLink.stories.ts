import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassLink from './GlassLink.vue'
import type { GlassType } from '../../types'

const types: GlassType[] = ['primary', 'success', 'warning', 'danger', 'info']

const meta = preview.meta({
  title: '基础组件/GlassLink 链接',
  component: GlassLink,
  tags: ['autodocs'],
  args: {
    type: 'primary',
    underline: true,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassLink, args, { default: () => '查看设备详情' }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;' }, [
      h(GlassLink, { size: 'small' }, { default: () => 'Small 链接' }),
      h(GlassLink, { size: 'default' }, { default: () => 'Default 链接' }),
      h(GlassLink, { size: 'large' }, { default: () => 'Large 链接' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () => h('div', { style: 'display:flex;gap:14px;flex-wrap:wrap;' }, types.map((type) => h(GlassLink, { ...args, type }, { default: () => type }))),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'display:flex;gap:14px;flex-wrap:wrap;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, types.map((type) => h(GlassLink, { ...args, type }, { default: () => type }))),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassLink, args, { default: () => '自定义紫色链接' }),
  ]),
})
