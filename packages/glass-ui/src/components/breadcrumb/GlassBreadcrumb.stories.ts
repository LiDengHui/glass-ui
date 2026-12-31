import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassBreadcrumb from './GlassBreadcrumb.vue'
import type { GlassBreadcrumbItem } from './types'

const items: GlassBreadcrumbItem[] = [
  { label: '首页', href: '#home' },
  { label: '设备管理', href: '#devices' },
  { label: '配网终端 A' },
]

const meta = preview.meta({
  title: '导航组件/GlassBreadcrumb 面包屑',
  component: GlassBreadcrumb,
  tags: ['autodocs'],
  args: {
    items,
    separator: '/',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassBreadcrumb, args),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;align-items:flex-start;' }, [
      h(GlassBreadcrumb, { items, size: 'small' }),
      h(GlassBreadcrumb, { items, size: 'default' }),
      h(GlassBreadcrumb, { items, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', separator: '›' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(255,255,255,0.25);display:inline-block;' }, [
    h(GlassBreadcrumb, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassBreadcrumb, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassBreadcrumb, args),
  ]),
})
