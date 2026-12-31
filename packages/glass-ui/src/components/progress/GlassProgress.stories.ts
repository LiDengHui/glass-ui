import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassProgress from './GlassProgress.vue'

const meta = preview.meta({
  title: '数据展示/GlassProgress 进度条',
  component: GlassProgress,
  tags: ['autodocs'],
  args: {
    percentage: 62,
    type: 'line',
    status: undefined,
    showText: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'display:flex;flex-direction:column;gap:16px;' }, [
    h(GlassProgress, args),
    h(GlassProgress, { ...args, type: 'circle' }),
  ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:14px;' }, [
      h(GlassProgress, { percentage: 30, size: 'small' }),
      h(GlassProgress, { percentage: 55, size: 'default' }),
      h(GlassProgress, { percentage: 80, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', percentage: 45, status: 'success' },
  render: (args) => () => h(GlassProgress, args),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', type: 'circle', percentage: 72, status: 'warning' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(GlassProgress, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', percentage: 90 },
  render: (args) => () => h('div', { style: 'display:flex;flex-direction:column;gap:14px;padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
    h(GlassProgress, args),
    h(GlassProgress, { ...args, color: undefined, type: 'circle' }),
  ]),
})

export const Interactive = meta.story({
  render: () => {
    const value = ref(40)
    return () => h('div', { style: 'display:flex;flex-direction:column;gap:12px;width:280px;' }, [
      h(GlassProgress, { percentage: value.value }),
      h('input', {
        type: 'range',
        min: 0,
        max: 100,
        value: value.value,
        onInput: (e: Event) => {
          value.value = Number((e.target as HTMLInputElement).value)
        },
      }),
    ])
  },
})
