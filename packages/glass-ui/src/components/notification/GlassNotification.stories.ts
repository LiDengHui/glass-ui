import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassNotification from './GlassNotification.vue'
import GlassButton from '../button/GlassButton.vue'
import { showNotification } from './service'

const meta = preview.meta({
  title: '反馈组件/GlassNotification 通知',
  component: GlassNotification,
  tags: ['autodocs'],
  args: {
    title: '设备状态通知',
    message: '设备 GLASS-UI-01 已成功连接到云端。',
    type: 'success',
    showClose: true,
    duration: 4500,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassButton, {
    onClick: () => showNotification({
      title: args.title,
      message: args.message,
      type: args.type,
      duration: args.duration,
      showClose: args.showClose,
      glassTheme: args.glassTheme,
      color: args.color,
      size: args.size,
    }),
  }, { default: () => '显示通知' }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:12px;align-items:flex-start;' }, [
      h(GlassNotification, { size: 'small', title: 'Small', message: '小号通知内容' }),
      h(GlassNotification, { size: 'default', title: 'Default', message: '默认通知内容', type: 'info' }),
      h(GlassNotification, { size: 'large', title: 'Large', message: '大号通知内容', type: 'warning' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', type: 'info', title: '白色毛玻璃通知' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(255,255,255,0.25);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassNotification, args),
      h(GlassButton, { size: 'small', onClick: () => showNotification({ title: args.title, message: args.message, glassTheme: 'light', type: 'info' }) }, { default: () => '调用 showNotification' }),
    ]),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', type: 'warning', title: '黑色毛玻璃通知', message: '设备离线，请检查网络连接。' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassNotification, args),
      h(GlassButton, { size: 'small', type: 'info', onClick: () => showNotification({ title: args.title, message: args.message, glassTheme: 'dark', type: 'warning' }) }, { default: () => '调用 showNotification' }),
    ]),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: '自定义颜色通知', message: '紫色毛玻璃描边通知。' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassNotification, args),
      h(GlassButton, { size: 'small', color: '#a855f7', onClick: () => showNotification({ title: args.title, message: args.message, glassTheme: 'dark', color: args.color }) }, { default: () => '调用 showNotification' }),
    ]),
  ]),
})
