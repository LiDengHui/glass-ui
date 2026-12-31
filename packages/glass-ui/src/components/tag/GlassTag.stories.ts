import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTag from './GlassTag.vue'
import type { GlassType } from '../../types'

const types: GlassType[] = ['primary', 'success', 'warning', 'danger', 'info']

const meta = preview.meta({
  title: '数据展示/GlassTag 标签',
  component: GlassTag,
  tags: ['autodocs'],
  args: {
    type: 'primary',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    round: false,
    closable: true,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => {
    const visible = ref(true)
    return () =>
      visible.value
        ? h(GlassTag, { ...args, onClose: () => (visible.value = false) }, { default: () => '可关闭标签' })
        : h('span', null, '标签已关闭')
  },
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:12px;align-items:center;' }, [
      h(GlassTag, { size: 'small' }, { default: () => '小标签' }),
      h(GlassTag, { size: 'default' }, { default: () => '默认标签' }),
      h(GlassTag, { size: 'large' }, { default: () => '大标签' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', closable: false },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:10px;' },
      types.map((t) => h(GlassTag, { ...args, type: t }, { default: () => t }))),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', closable: false },
  render: (args) => () =>
    h('div', { style: 'display:flex;gap:10px;' },
      types.map((t) => h(GlassTag, { ...args, type: t }, { default: () => t }))),
})

export const CustomColor = meta.story({
  args: { color: '#f43f5e', round: true, closable: false, glassTheme: 'dark' },
  render: (args) => () => h(GlassTag, args, { default: () => '自定义颜色标签' }),
})
