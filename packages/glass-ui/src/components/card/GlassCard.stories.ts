import { h } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassCard from './GlassCard.vue'
import GlassButton from '../button/GlassButton.vue'

const meta = preview.meta({
  title: '数据展示/GlassCard 卡片',
  component: GlassCard,
  tags: ['autodocs'],
  args: {
    header: '设备信息卡片',
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    shadow: 'always',
  },
})

export const Default = meta.story({
  render: (args) => () =>
    h(
      GlassCard,
      args,
      {
        default: () => 'DEVICE_INFO 支持查询型号（7~12 字节 ASCII）、固件版本号与通道总数（0x01 单通道 / 0x02 双通道）。',
        footer: () => h(GlassButton, { size: 'small' }, { default: () => '详情' }),
      },
    ),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:20px;flex-wrap:wrap;' }, [
      h(GlassCard, { size: 'small', header: 'Small 卡片' }, { default: () => '小号内边距' }),
      h(GlassCard, { size: 'default', header: 'Default 卡片' }, { default: () => '默认内边距' }),
      h(GlassCard, { size: 'large', header: 'Large 卡片' }, { default: () => '大号内边距' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => () => h(GlassCard, args, { default: () => '白色毛玻璃卡片内容' }),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h(GlassCard, args, { default: () => '黑色毛玻璃卡片内容' }),
})

export const CustomColor = meta.story({
  args: { color: '#f59e0b', glassTheme: 'dark', header: '金色强调色卡片' },
  render: (args) => () => h(GlassCard, args, { default: () => '标题左侧色条颜色由 color 控制' }),
})
