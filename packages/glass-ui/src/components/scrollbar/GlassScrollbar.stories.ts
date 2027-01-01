import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassScrollbar from './GlassScrollbar.vue'

function rows(prefix: string, count = 18) {
  return Array.from({ length: count }, (_, index) =>
    h('p', { style: 'margin:0 0 12px;' }, `${prefix} · 设备记录 ${index + 1}`),
  )
}

function renderScrollbar(args: Record<string, unknown>, prefix: string, width = '280px') {
  return () =>
    h('div', { style: `width:${width};` }, [
      h(GlassScrollbar, args, { default: () => rows(prefix) }),
    ])
}

const meta = preview.meta({
  title: '数据展示/GlassScrollbar 滚动条',
  component: GlassScrollbar,
  tags: ['autodocs'],
  args: {
    height: 200,
    maxHeight: undefined,
    visibility: 'always',
    minThumbSize: 28,
    focusable: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  render: (args) => renderScrollbar(args, '默认滚动条'),
})

export const Sizes = meta.story({
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(GlassScrollbar, { ...args, size: 'small' }, { default: () => rows('小尺寸', 14) }),
      h(GlassScrollbar, { ...args, size: 'default' }, { default: () => rows('默认尺寸', 14) }),
      h(GlassScrollbar, { ...args, size: 'large' }, { default: () => rows('大尺寸', 14) }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', visibility: 'hover' },
  render: (args) => renderScrollbar(args, '浅色毛玻璃滚动条'),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', visibility: 'scroll' },
  render: (args) => renderScrollbar(args, '深色毛玻璃滚动条'),
})

export const CustomColor = meta.story({
  args: { color: '#8b5cf6', glassTheme: 'dark' },
  render: (args) => renderScrollbar(args, '自定义强调色滚动条'),
})
