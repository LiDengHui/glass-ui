import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassPopover from './GlassPopover.vue'
import GlassButton from '../button/GlassButton.vue'

const meta = preview.meta({
  title: '反馈组件/GlassPopover 气泡卡片',
  component: GlassPopover,
  tags: ['autodocs'],
  args: {
    title: '设备信息',
    content: '型号 GLASS-UI-01，双通道配网模式。',
    trigger: 'click',
    placement: 'bottom',
    width: 240,
    disabled: false,
    visible: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassPopover, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '点击打开气泡卡片' }),
  }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:14px;align-items:center;' }, [
      h(GlassPopover, { title: 'Small', content: '小号气泡内容', size: 'small', trigger: 'hover' }, { default: () => h(GlassButton, { size: 'small' }, { default: () => 'Small' }) }),
      h(GlassPopover, { title: 'Default', content: '默认气泡内容', size: 'default', trigger: 'hover' }, { default: () => h(GlassButton, { size: 'default' }, { default: () => 'Default' }) }),
      h(GlassPopover, { title: 'Large', content: '大号气泡内容', size: 'large', trigger: 'hover' }, { default: () => h(GlassButton, { size: 'large' }, { default: () => 'Large' }) }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', placement: 'right', trigger: 'hover' },
  render: (args) => () => h(GlassPopover, args, {
    default: () => h(GlassButton, { type: 'info' }, { default: () => '悬停打开白色玻璃卡片' }),
  }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', placement: 'left', trigger: 'click' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassPopover, args, { default: () => h(GlassButton, { type: 'info' }, { default: () => '点击打开黑色玻璃卡片' }) }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: '自定义颜色', content: '启用毛玻璃描边强调色。', trigger: 'click' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassPopover, args, { default: () => h(GlassButton, { color: '#a855f7' }, { default: () => '自定义颜色气泡' }) }),
  ]),
})
