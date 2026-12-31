import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSpace from './GlassSpace.vue'

const chip = (label: string, color: string) =>
  h(
    'span',
    {
      style: `display:inline-flex;align-items:center;justify-content:center;min-width:56px;height:32px;padding:0 12px;border-radius:8px;background:${color};font-size:13px;`,
    },
    label,
  )

const chips = () => [chip('A', 'rgba(64,158,255,0.22)'), chip('B', 'rgba(103,194,58,0.22)'), chip('C', 'rgba(230,162,60,0.22)')]

const meta = preview.meta({
  title: '基础组件/GlassSpace 间距',
  component: GlassSpace,
  tags: ['autodocs'],
  args: {
    direction: 'horizontal',
    wrap: false,
    justify: 'start',
    align: 'center',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
    h(GlassSpace, args, { default: chips }),
    h(GlassSpace, { direction: 'vertical', size: args.size, glassTheme: args.glassTheme }, { default: chips }),
  ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;' }, [
      h(GlassSpace, { size: 'small' }, { default: chips }),
      h(GlassSpace, { size: 'default' }, { default: chips }),
      h(GlassSpace, { size: 'large' }, { default: chips }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', justify: 'center' },
  render: (args) => () => h(GlassSpace, args, { default: chips }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', justify: 'between', wrap: true },
  render: (args) => () => h('div', { style: 'width:260px;padding:12px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassSpace, args, { default: chips }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', direction: 'vertical' },
  render: (args) => () => h('div', { style: 'padding:12px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassSpace, args, { default: chips }),
  ]),
})
