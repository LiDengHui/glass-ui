import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTimeline from './GlassTimeline.vue'
import GlassTimelineItem from './GlassTimelineItem.vue'

const items = () => [
  h(GlassTimelineItem, { timestamp: '2026-12-31 09:30', type: 'success' }, { default: () => '设备配网完成，双通道在线。' }),
  h(GlassTimelineItem, { timestamp: '2026-12-31 10:15', type: 'primary', icon: 'ep:setting' }, { default: () => '同步通道参数与主题配置。' }),
  h(GlassTimelineItem, { timestamp: '2026-12-31 11:00', type: 'warning', hollow: true }, { default: () => '检测到固件版本可升级。' }),
  h(GlassTimelineItem, { timestamp: '2026-12-31 12:20', type: 'danger', nodeSize: 'large' }, { default: () => '通道 B 离线，等待恢复。' }),
]

const meta = preview.meta({
  title: '数据展示/GlassTimeline 时间线',
  component: GlassTimeline,
  tags: ['autodocs'],
  args: {
    reverse: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassTimeline, args, { default: items }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:28px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(GlassTimeline, { size: 'small' }, { default: items }),
      h(GlassTimeline, { size: 'default' }, { default: items }),
      h(GlassTimeline, { size: 'large' }, { default: items }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', reverse: true },
  render: (args) => () => h(GlassTimeline, args, { default: items }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(GlassTimeline, args, { default: items }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(GlassTimeline, args, { default: items }),
    ]),
})
