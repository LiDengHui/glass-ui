import { defineComponent, h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTabs from './GlassTabs.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassTabItem } from './types'

const tabs: GlassTabItem[] = [
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel' },
  { label: '配网参数', name: 'wifi' },
  { label: '禁用项', name: 'disabled', disabled: true },
]

const meta = preview.meta({
  title: '导航组件/GlassTabs 标签页',
  component: GlassTabs,
  tags: ['autodocs'],
  args: {
    modelValue: 'info',
    items: tabs,
    type: 'pill',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;' }, [
      h(ModelDemo, { component: GlassTabs, initial: 'info', items: tabs, size: 'small' }),
      h(ModelDemo, { component: GlassTabs, initial: 'channel', items: tabs, size: 'default' }),
      h(ModelDemo, { component: GlassTabs, initial: 'wifi', items: tabs, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', modelValue: 'channel' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', modelValue: 'channel' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

export const CustomColor = meta.story({
  args: { color: '#10b981', glassTheme: 'dark', modelValue: 'wifi' },
  render: (args) => () => h(ModelDemo, { component: GlassTabs, initial: args.modelValue, ...args }),
})

const EditableTabs = defineComponent({
  setup() {
    const active = ref('tab-1')
    const items = ref<GlassTabItem[]>([
      { label: '标签页 1', name: 'tab-1' },
      { label: '标签页 2', name: 'tab-2' },
      { label: '固定标签', name: 'fixed', closable: false },
    ])
    return () =>
      h(GlassTabs, {
        modelValue: active.value,
        'onUpdate:modelValue': (value: string) => {
          active.value = value
        },
        items: items.value,
        'onUpdate:items': (value: GlassTabItem[]) => {
          items.value = value
        },
        closable: true,
        addable: true,
        createTab: (index: number) => ({ label: `自定义 ${index}`, name: `custom-${index}` }),
      })
  },
})

export const Editable = meta.story({
  render: () => () => h(EditableTabs),
})

export const Types = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:22px;' }, [
      h('div', { style: 'font-size:12px;opacity:0.7;' }, 'pill（默认胶囊）'),
      h(GlassTabs, { modelValue: 'channel', items: tabs, type: 'pill' }),
      h('div', { style: 'font-size:12px;opacity:0.7;' }, 'line（下划线）'),
      h(GlassTabs, { modelValue: 'channel', items: tabs, type: 'line' }),
      h('div', { style: 'font-size:12px;opacity:0.7;' }, 'card（卡片，可关闭与新增）'),
      h(GlassTabs, {
        modelValue: 'channel',
        items: tabs,
        type: 'card',
        closable: true,
        addable: true,
      }),
    ]),
})
