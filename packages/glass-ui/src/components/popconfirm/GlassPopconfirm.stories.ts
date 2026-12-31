import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassButton from '../button/GlassButton.vue'
import GlassPopconfirm from './GlassPopconfirm.vue'

const meta = preview.meta({
  title: '反馈组件/GlassPopconfirm 气泡确认框',
  component: GlassPopconfirm,
  tags: ['autodocs'],
  args: {
    title: '删除确认',
    content: '删除后无法恢复，确定继续吗？',
    trigger: 'click',
    placement: 'bottom',
    width: 260,
    offset: 10,
    confirmType: 'danger',
    showCancel: true,
    disabled: false,
    visible: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () =>
    h(GlassPopconfirm, args, {
      default: () => h(GlassButton, { type: 'danger' }, { default: () => '删除设备' }),
    }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:14px;align-items:center;flex-wrap:wrap;' }, [
      h(GlassPopconfirm, { size: 'small', title: 'Small', content: '小号确认内容' }, {
        default: () => h(GlassButton, { size: 'small' }, { default: () => 'Small' }),
      }),
      h(GlassPopconfirm, { size: 'default', title: 'Default', content: '默认确认内容' }, {
        default: () => h(GlassButton, { size: 'default' }, { default: () => 'Default' }),
      }),
      h(GlassPopconfirm, { size: 'large', title: 'Large', content: '大号确认内容' }, {
        default: () => h(GlassButton, { size: 'large' }, { default: () => 'Large' }),
      }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', placement: 'right' },
  render: (args) => () =>
    h(GlassPopconfirm, args, {
      default: () => h(GlassButton, { type: 'info' }, { default: () => '白色玻璃确认框' }),
    }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', placement: 'left' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(GlassPopconfirm, args, {
        default: () => h(GlassButton, { type: 'info' }, { default: () => '黑色玻璃确认框' }),
      }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: '自定义颜色', content: '强调色覆盖确认按钮与描边。' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
      h(GlassPopconfirm, args, {
        default: () => h(GlassButton, { color: '#a855f7' }, { default: () => '自定义颜色确认框' }),
      }),
    ]),
})
