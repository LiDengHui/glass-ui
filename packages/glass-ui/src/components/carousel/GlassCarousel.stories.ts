import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassCarousel from './GlassCarousel.vue'
import GlassCarouselItem from './GlassCarouselItem.vue'

const slide = (label: string, background: string) =>
  h(
    'div',
    {
      style: `width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:600;color:#fff;background:${background};`,
    },
    label,
  )

const slides = () => [
  h(GlassCarouselItem, { label: 'Slide 1' }, { default: () => slide('Slide 1', 'linear-gradient(135deg,#409eff,#7c3aed)') }),
  h(GlassCarouselItem, { label: 'Slide 2' }, { default: () => slide('Slide 2', 'linear-gradient(135deg,#10b981,#0ea5e9)') }),
  h(GlassCarouselItem, { label: 'Slide 3' }, { default: () => slide('Slide 3', 'linear-gradient(135deg,#f59e0b,#ef4444)') }),
]

const meta = preview.meta({
  title: '数据展示/GlassCarousel 走马灯',
  component: GlassCarousel,
  tags: ['autodocs'],
  args: {
    modelValue: 0,
    height: '220px',
    autoplay: false,
    interval: 3000,
    loop: true,
    arrow: 'always',
    indicatorPosition: 'inside',
    pauseOnHover: true,
    trigger: 'click',
    direction: 'horizontal',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassCarousel, args, { default: slides }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:16px;' }, [
      h(GlassCarousel, { size: 'small', height: '160px', arrow: 'always', autoplay: false }, { default: slides }),
      h(GlassCarousel, { size: 'default', height: '200px', arrow: 'always', autoplay: false }, { default: slides }),
      h(GlassCarousel, { size: 'large', height: '240px', arrow: 'always', autoplay: false }, { default: slides }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', indicatorPosition: 'outside' },
  render: (args) => () => h(GlassCarousel, args, { default: slides }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', direction: 'vertical' },
  render: (args) => () =>
    h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(GlassCarousel, args, { default: slides }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', arrow: 'hover' },
  render: (args) => () =>
    h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(GlassCarousel, args, { default: slides }),
    ]),
})
