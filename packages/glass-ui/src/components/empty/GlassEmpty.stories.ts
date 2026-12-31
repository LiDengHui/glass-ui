import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassEmpty from './GlassEmpty.vue'
import GlassButton from '../button/GlassButton.vue'

const meta = preview.meta({
  title: '数据展示/GlassEmpty 空状态',
  component: GlassEmpty,
  tags: ['autodocs'],
  args: {
    description: undefined,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(GlassEmpty, args),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(GlassEmpty, { size: 'small', description: 'Small 空状态' }),
      h(GlassEmpty, { size: 'default', description: 'Default 空状态' }),
      h(GlassEmpty, { size: 'large', description: 'Large 空状态' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', description: '暂无设备数据' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(255,255,255,0.2);' }, [
    h(GlassEmpty, args, { default: () => h(GlassButton, { size: 'small' }, { default: () => '刷新列表' }) }),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', description: '暂无设备数据' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassEmpty, args, { default: () => h(GlassButton, { size: 'small', type: 'info' }, { default: () => '刷新列表' }) }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', description: '自定义颜色空状态' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassEmpty, args),
  ]),
})
