import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassMessage from './GlassMessage.vue'
import GlassButton from '../button/GlassButton.vue'
import { showMessage } from './service'

const meta = preview.meta({
  title: '反馈组件/GlassMessage 消息提示',
  component: GlassMessage,
  tags: ['autodocs'],
  args: {
    message: '这是一条毛玻璃消息提示',
    type: 'info',
    showClose: true,
    duration: 3000,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassButton, {
    onClick: () => showMessage({
      message: args.message ?? '这是一条毛玻璃消息提示',
      type: args.type,
      duration: args.duration,
      showClose: args.showClose,
      glassTheme: args.glassTheme,
      color: args.color,
      size: args.size,
    }),
  }, { default: () => '显示消息' }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:12px;align-items:flex-start;' }, [
      h(GlassMessage, { size: 'small', message: 'Small 消息' }),
      h(GlassMessage, { size: 'default', message: 'Default 消息', type: 'success' }),
      h(GlassMessage, { size: 'large', message: 'Large 消息', type: 'warning' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', type: 'success', message: '白色毛玻璃成功消息' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(255,255,255,0.25);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassMessage, args),
      h(GlassButton, { size: 'small', onClick: () => showMessage({ message: args.message ?? '', glassTheme: 'light', type: 'success' }) }, { default: () => '调用 showMessage' }),
    ]),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', type: 'error', message: '黑色毛玻璃错误消息' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassMessage, args),
      h(GlassButton, { size: 'small', type: 'info', onClick: () => showMessage({ message: args.message ?? '', glassTheme: 'dark', type: 'error' }) }, { default: () => '调用 showMessage' }),
    ]),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', message: '自定义颜色消息' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'display:flex;gap:10px;' }, [
      h(GlassMessage, args),
      h(GlassButton, { size: 'small', color: '#a855f7', onClick: () => showMessage({ message: args.message ?? '', glassTheme: 'dark', color: args.color }) }, { default: () => '调用 showMessage' }),
    ]),
  ]),
})
