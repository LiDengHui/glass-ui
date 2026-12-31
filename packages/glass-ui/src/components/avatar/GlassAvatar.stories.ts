import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassAvatar from './GlassAvatar.vue'

const meta = preview.meta({
  title: '数据展示/GlassAvatar 头像',
  component: GlassAvatar,
  tags: ['autodocs'],
  args: {
    alt: 'avatar',
    shape: 'circle',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassAvatar, args, { default: () => 'GU' }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:14px;align-items:center;' }, [
      h(GlassAvatar, { size: 'small' }, { default: () => 'S' }),
      h(GlassAvatar, { size: 'default' }, { default: () => 'M' }),
      h(GlassAvatar, { size: 'large' }, { default: () => 'L' }),
      h(GlassAvatar, { size: 'default', shape: 'square' }, { default: () => '方' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', shape: 'square' },
  render: (args) => () => h(GlassAvatar, args, { default: () => '白玻' }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassAvatar, args, { default: () => '黑玻' }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassAvatar, args, { default: () => '紫' }),
  ]),
})
