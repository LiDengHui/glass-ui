import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import ModelDemo from '../../storybook/ModelDemo.vue'
import GlassCalendar from './GlassCalendar.vue'

const initialDate = new Date(2026, 11, 31)

const meta = preview.meta({
  title: '数据展示/GlassCalendar 日历',
  component: GlassCalendar,
  tags: ['autodocs'],
  args: {
    modelValue: initialDate,
    firstDayOfWeek: 1,
    showToday: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, { component: GlassCalendar, initial: args.modelValue, ...args }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(ModelDemo, { component: GlassCalendar, initial: initialDate, size: 'small' }),
      h(ModelDemo, { component: GlassCalendar, initial: initialDate, size: 'default' }),
      h(ModelDemo, { component: GlassCalendar, initial: initialDate, size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', firstDayOfWeek: 0 },
  render: (args) => () => h(ModelDemo, { component: GlassCalendar, initial: args.modelValue, ...args }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(ModelDemo, { component: GlassCalendar, initial: args.modelValue, ...args }),
    ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () =>
    h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [
      h(ModelDemo, { component: GlassCalendar, initial: args.modelValue, ...args }),
    ]),
})
