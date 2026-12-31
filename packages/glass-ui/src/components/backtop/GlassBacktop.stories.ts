import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassBacktop from './GlassBacktop.vue'

const longContent = () =>
  h(
    'div',
    { style: 'min-height:1300px;padding:18px;border-radius:12px;background:rgba(64,158,255,0.08);font-size:13px;line-height:1.9;' },
    Array.from({ length: 30 }, (_, i) => h('p', { style: 'margin:0 0 8px;' }, `滚动内容第 ${i + 1} 行，向下滚动后右下角将出现毛玻璃回到顶部按钮。`)),
  )

const meta = preview.meta({
  title: '导航组件/GlassBacktop 回到顶部',
  component: GlassBacktop,
  tags: ['autodocs'],
  args: {
    visibilityHeight: 200,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'position:relative;' }, [longContent(), h(GlassBacktop, args)]),
})

export const Sizes = meta.story({
  render: () => () => h('div', { style: 'display:flex;gap:16px;align-items:center;padding:18px;' }, [
    h(GlassBacktop, { size: 'small', visibilityHeight: 0 }),
    h(GlassBacktop, { size: 'default', visibilityHeight: 0 }),
    h(GlassBacktop, { size: 'large', visibilityHeight: 0 }),
  ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', visibilityHeight: 0 },
  render: (args) => () => h('div', { style: 'height:120px;position:relative;background:rgba(255,255,255,0.25);border-radius:10px;' }, [
    h(GlassBacktop, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', visibilityHeight: 0 },
  render: (args) => () => h('div', { style: 'height:120px;position:relative;background:rgba(12,17,30,0.5);border-radius:10px;' }, [
    h(GlassBacktop, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', visibilityHeight: 0 },
  render: (args) => () => h('div', { style: 'height:120px;position:relative;background:rgba(12,17,30,0.5);border-radius:10px;' }, [
    h(GlassBacktop, args),
  ]),
})
