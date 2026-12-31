import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassLoading from './GlassLoading.vue'

const meta = preview.meta({
  title: '反馈组件/GlassLoading 加载',
  component: GlassLoading,
  tags: ['autodocs'],
  args: {
    loading: true,
    text: undefined,
    fullscreen: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'padding:18px;' }, [h(GlassLoading, args)]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:center;flex-wrap:wrap;' }, [
      h(GlassLoading, { size: 'small' }),
      h(GlassLoading, { size: 'default' }),
      h(GlassLoading, { size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', text: '正在同步数据' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(255,255,255,0.25);display:inline-block;' }, [
    h(GlassLoading, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', text: '正在同步数据' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassLoading, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', text: '自定义颜色加载' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassLoading, args),
  ]),
})
