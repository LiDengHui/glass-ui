import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassPagination from './GlassPagination.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'

const meta = preview.meta({
  title: '导航组件/GlassPagination 分页',
  component: GlassPagination,
  tags: ['autodocs'],
  args: {
    total: 128,
    currentPage: 1,
    pageSize: 10,
    pagerCount: 7,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h(ModelDemo, {
    component: GlassPagination,
    initial: args.currentPage,
    ...args,
    valueKey: 'currentPage',
  }),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:16px;align-items:flex-start;' }, [
      h(ModelDemo, { component: GlassPagination, initial: 1, total: 60, size: 'small', valueKey: 'currentPage' }),
      h(ModelDemo, { component: GlassPagination, initial: 2, total: 60, size: 'default', valueKey: 'currentPage' }),
      h(ModelDemo, { component: GlassPagination, initial: 3, total: 60, size: 'large', valueKey: 'currentPage' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', currentPage: 4, total: 200 },
  render: (args) => () => h(ModelDemo, {
    component: GlassPagination,
    initial: args.currentPage,
    ...args,
    valueKey: 'currentPage',
  }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', currentPage: 6, total: 200 },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassPagination, initial: args.currentPage, ...args, valueKey: 'currentPage' }),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', currentPage: 2, total: 200 },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h(ModelDemo, { component: GlassPagination, initial: args.currentPage, ...args, valueKey: 'currentPage' }),
  ]),
})
