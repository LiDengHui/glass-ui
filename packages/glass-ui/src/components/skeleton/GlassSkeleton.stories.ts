import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSkeleton from './GlassSkeleton.vue'

const meta = preview.meta({
  title: '数据展示/GlassSkeleton 骨架屏',
  component: GlassSkeleton,
  tags: ['autodocs'],
  args: {
    rows: 3,
    animated: true,
    avatar: false,
    title: false,
    loading: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'width:320px;' }, [h(GlassSkeleton, args)]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:18px;width:320px;' }, [
      h(GlassSkeleton, { size: 'small', rows: 2 }),
      h(GlassSkeleton, { size: 'default', rows: 3 }),
      h(GlassSkeleton, { size: 'large', rows: 4 }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', avatar: true, title: true },
  render: (args) => () => h('div', { style: 'width:320px;padding:14px;border-radius:10px;background:rgba(255,255,255,0.2);' }, [
    h(GlassSkeleton, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', avatar: true, title: true, rows: 4 },
  render: (args) => () => h('div', { style: 'width:320px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassSkeleton, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: true, rows: 3, avatar: true },
  render: (args) => () => h('div', { style: 'width:320px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassSkeleton, args),
  ]),
})
