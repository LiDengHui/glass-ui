import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassResult from './GlassResult.vue'
import GlassButton from '../button/GlassButton.vue'

const meta = preview.meta({
  title: '反馈组件/GlassResult 结果',
  component: GlassResult,
  tags: ['autodocs'],
  args: {
    status: 'success',
    title: '操作成功',
    subTitle: '设备信息已同步到云端，可继续下一步配置。',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassResult, args, {
    default: () => h(GlassButton, { size: 'small' }, { default: () => '返回列表' }),
  }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;' }, [
      h(GlassResult, { size: 'small', title: 'Small 结果', subTitle: '小号说明' }),
      h(GlassResult, { size: 'default', title: 'Default 结果', subTitle: '默认说明' }),
      h(GlassResult, { size: 'large', title: 'Large 结果', subTitle: '大号说明' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', status: 'warning', title: '存在待处理项', subTitle: '请检查配置后重试。' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(255,255,255,0.2);' }, [
    h(GlassResult, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', status: 'error', title: '配网失败', subTitle: '设备未响应，请确认设备处于配网模式。' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassResult, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', status: 'info', title: '自定义颜色结果', subTitle: '使用自定义强调色渲染。' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassResult, args),
  ]),
})
