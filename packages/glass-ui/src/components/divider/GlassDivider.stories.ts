import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassDivider from './GlassDivider.vue'

const sample = () =>
  h('div', { style: 'width:340px;max-width:100%;font-size:13px;line-height:1.7;' }, [
    h('p', { style: 'margin:0;' }, '玻璃面板内容区域'),
    h(GlassDivider, null, { default: () => '分割线' }),
    h('p', { style: 'margin:0;' }, '另一段玻璃面板内容'),
  ])

const meta = preview.meta({
  title: '基础组件/GlassDivider 分割线',
  component: GlassDivider,
  tags: ['autodocs'],
  args: {
    direction: 'horizontal',
    contentPosition: 'center',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'width:340px;' }, [
    h('div', { style: 'margin-bottom:12px;font-size:13px;' }, '文本上方'),
    h(GlassDivider, args, { default: () => '分割线' }),
    h('div', { style: 'font-size:13px;' }, '文本下方'),
  ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'width:340px;display:flex;flex-direction:column;gap:10px;' }, [
      h(GlassDivider, { size: 'small' }, { default: () => 'small' }),
      h(GlassDivider, { size: 'default' }, { default: () => 'default' }),
      h(GlassDivider, { size: 'large' }, { default: () => 'large' }),
      h('div', { style: 'display:flex;align-items:center;height:28px;font-size:13px;' }, [
        h('span', null, '左侧'),
        h(GlassDivider, { direction: 'vertical' }),
        h('span', null, '右侧'),
      ]),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', contentPosition: 'left' },
  render: (args) => () => sample(),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', contentPosition: 'right' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [sample()]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);' }, [sample()]),
})
