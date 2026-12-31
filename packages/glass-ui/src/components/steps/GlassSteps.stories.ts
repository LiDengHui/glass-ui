import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassSteps from './GlassSteps.vue'
import type { GlassStepItem } from './types'

const items: GlassStepItem[] = [
  { title: '填写信息', description: '输入设备型号与通道' },
  { title: '校验配置', description: '校验参数合法性' },
  { title: '提交完成', description: '写入设备并生效' },
]

const meta = preview.meta({
  title: '导航组件/GlassSteps 步骤条',
  component: GlassSteps,
  tags: ['autodocs'],
  args: {
    active: 1,
    items,
    direction: 'horizontal',
    clickable: false,
    status: 'process',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'width:560px;max-width:100%;' }, [h(GlassSteps, args)]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:20px;width:560px;max-width:100%;' }, [
      h(GlassSteps, { items, active: 1, size: 'small' }),
      h(GlassSteps, { items, active: 1, size: 'default' }),
      h(GlassSteps, { items, active: 1, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', direction: 'vertical', clickable: true },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(255,255,255,0.25);display:inline-block;' }, [
    h(GlassSteps, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', active: 2, status: 'error' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);width:560px;max-width:100%;' }, [
    h(GlassSteps, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', active: 1 },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);width:560px;max-width:100%;' }, [
    h(GlassSteps, args),
  ]),
})

export const Interactive = meta.story({
  render: () => {
    const active = ref(0)
    return () => h('div', { style: 'width:560px;max-width:100%;display:flex;flex-direction:column;gap:14px;' }, [
      h(GlassSteps, { items, active: active.value, clickable: true, onChange: (index: number) => { active.value = index } }),
      h('span', { style: 'font-size:12px;opacity:0.75;' }, `当前步骤：${active.value + 1} / ${items.length}`),
    ])
  },
})
