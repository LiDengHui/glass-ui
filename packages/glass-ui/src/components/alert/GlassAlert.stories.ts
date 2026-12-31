import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassAlert from './GlassAlert.vue'
import type { GlassAlertType } from './types'

const alertTypes: GlassAlertType[] = ['success', 'warning', 'info', 'error']

const meta = preview.meta({
  title: '反馈组件/GlassAlert 警告',
  component: GlassAlert,
  tags: ['autodocs'],
  args: {
    title: '设备连接状态提示',
    description: '该类型告警支持自定义颜色、大小与黑白毛玻璃风格。',
    type: 'info',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    closable: true,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:12px;' },
      alertTypes.map((t) =>
        h(GlassAlert, {
          ...args,
          type: t,
          title: `${t.toUpperCase()} 类型提示`,
        }),
      )),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
      h(GlassAlert, { size: 'small', title: 'Small 小号提示' }),
      h(GlassAlert, { size: 'default', title: 'Default 默认提示' }),
      h(GlassAlert, { size: 'large', title: 'Large 大号提示' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', type: 'success' },
  render: (args) => () => h(GlassAlert, args),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', type: 'warning' },
  render: (args) => () => h(GlassAlert, args),
})

export const CustomColor = meta.story({
  args: { color: '#8b5cf6', glassTheme: 'dark', title: '自定义紫色提示' },
  render: (args) => () => h(GlassAlert, args),
})
