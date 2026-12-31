import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassImage from './GlassImage.vue'

const sample = (label: string, from: string, to: string) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="36">${label}</text></svg>`,
  )}`

const previews = [
  sample('Glass 01', '#409eff', '#7c3aed'),
  sample('Glass 02', '#10b981', '#0ea5e9'),
  sample('Glass 03', '#f59e0b', '#ef4444'),
]

const meta = preview.meta({
  title: '数据展示/GlassImage 图片',
  component: GlassImage,
  tags: ['autodocs'],
  args: {
    src: previews[0],
    alt: 'Glass 示例图片',
    fit: 'cover',
    width: 260,
    height: 170,
    lazy: false,
    preview: true,
    previewSrcList: previews,
    initialIndex: 0,
    hideOnClickModal: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassImage, args),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap;' }, [
      h(GlassImage, { src: previews[0], alt: 'Small', width: 120, height: 80, size: 'small', preview: false }),
      h(GlassImage, { src: previews[1], alt: 'Default', width: 180, height: 120, size: 'default', preview: false }),
      h(GlassImage, { src: previews[2], alt: 'Large', width: 240, height: 160, size: 'large', preview: false }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', fit: 'contain' },
  render: (args) => () => h(GlassImage, args),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(GlassImage, args),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', preview: false },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(GlassImage, args),
    ]),
})
