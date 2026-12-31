import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassBadge from './GlassBadge.vue'

const anchor = (text: string) =>
  h('div', { style: 'width:42px;height:42px;border-radius:10px;background:rgba(64,158,255,0.25);display:inline-flex;align-items:center;justify-content:center;font-size:12px;' }, text)

const meta = preview.meta({
  title: '数据展示/GlassBadge 徽标',
  component: GlassBadge,
  tags: ['autodocs'],
  args: {
    value: 12,
    max: 99,
    isDot: false,
    hidden: false,
    type: 'danger',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'display:flex;gap:24px;padding:14px;' }, [
    h(GlassBadge, args, { default: () => anchor('消息') }),
    h(GlassBadge, { ...args, value: 'NEW' }, { default: () => anchor('动态') }),
    h(GlassBadge, { ...args, value: 120 }, { default: () => anchor('超限') }),
  ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:24px;align-items:center;padding:14px;' }, [
      h(GlassBadge, { value: 5, size: 'small' }, { default: () => anchor('小') }),
      h(GlassBadge, { value: 5, size: 'default' }, { default: () => anchor('中') }),
      h(GlassBadge, { value: 5, size: 'large' }, { default: () => anchor('大') }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', isDot: true },
  render: (args) => () => h('div', { style: 'display:flex;gap:24px;padding:14px;' }, [
    h(GlassBadge, args, { default: () => anchor('圆点') }),
    h(GlassBadge, { ...args, isDot: false, value: 8, type: 'primary' }, { default: () => anchor('通知') }),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', value: 99, type: 'warning' },
  render: (args) => () => h('div', { style: 'display:flex;gap:24px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassBadge, args, { default: () => anchor('告警') }),
    h(GlassBadge, { ...args, isDot: true }, { default: () => anchor('圆点') }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', value: 'PRO' },
  render: (args) => () => h('div', { style: 'display:flex;gap:24px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassBadge, args, { default: () => anchor('会员') }),
    h(GlassBadge, { ...args, value: undefined }, {}),
  ]),
})
