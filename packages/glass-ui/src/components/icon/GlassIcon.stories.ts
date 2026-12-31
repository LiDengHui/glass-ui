import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassIcon from './GlassIcon.vue'

const sampleIcons = ['ep:search', 'ep:setting', 'ep:edit', 'ep:delete', 'ep:check', 'ep:close', 'ep:view', 'ep:hide']

const meta = preview.meta({
  title: '基础组件/GlassIcon 图标',
  component: GlassIcon,
  tags: ['autodocs'],
  args: {
    icon: 'ep:search',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    spin: false,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'display:inline-flex;font-size:24px;padding:12px;' }, [h(GlassIcon, args)]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;font-size:24px;' }, [
      h(GlassIcon, { icon: 'ep:setting', size: 'small' }),
      h(GlassIcon, { icon: 'ep:setting', size: 'default' }),
      h(GlassIcon, { icon: 'ep:setting', size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () => h('div', { style: 'display:flex;gap:14px;align-items:center;font-size:20px;padding:14px;border-radius:10px;background:rgba(255,255,255,0.25);' }, sampleIcons.map((icon) => h(GlassIcon, { ...args, icon }))),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'display:flex;gap:14px;align-items:center;font-size:20px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);color:#f3f6ff;' }, sampleIcons.map((icon) => h(GlassIcon, { ...args, icon }))),
})

export const CustomColor = meta.story({
  args: { glassTheme: 'dark', color: '#a855f7' },
  render: (args) => () => h('div', { style: 'display:flex;gap:14px;align-items:center;font-size:20px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, sampleIcons.slice(0, 4).map((icon) => h(GlassIcon, { ...args, icon }))),
})

export const Spinning = meta.story({
  args: { icon: 'ep:loading', spin: true },
  render: (args) => () => h('div', { style: 'display:inline-flex;font-size:24px;padding:12px;' }, [h(GlassIcon, args)]),
})
