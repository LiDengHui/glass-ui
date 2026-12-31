import { h, ref, watch } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassDrawer from './GlassDrawer.vue'
import GlassButton from '../button/GlassButton.vue'
import type { GlassDrawerProps } from './types'

function renderDrawerDemo(args: GlassDrawerProps & { label?: string }) {
  const visible = ref(args.modelValue ?? false)
  watch(
    () => args.modelValue,
    (value) => {
      if (value !== undefined) visible.value = value
    },
  )
  return () =>
    h('div', [
      h(GlassButton, { onClick: () => (visible.value = true) }, { default: () => args.label ?? '打开抽屉' }),
      h(
        GlassDrawer,
        {
          ...args,
          modelValue: visible.value,
          'onUpdate:modelValue': (value: boolean) => {
            visible.value = value
          },
        },
        {
          default: () => '抽屉面板支持四方向滑出、遮罩点击关闭、ESC 关闭与滚动锁定。',
          footer: ({ close }: { close: () => void }) => [
            h(GlassButton, { type: 'info', onClick: close }, { default: () => '取消' }),
            h(GlassButton, { onClick: close }, { default: () => '确定' }),
          ],
        },
      ),
    ])
}

const meta = preview.meta({
  title: '反馈组件/GlassDrawer 抽屉',
  component: GlassDrawer,
  tags: ['autodocs'],
  args: {
    modelValue: false,
    title: '设备详情抽屉',
    side: 'right',
    drawerSize: undefined,
    closeOnClickModal: true,
    closeOnPressEscape: true,
    showClose: true,
    lockScroll: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => renderDrawerDemo(args),
})

export const Sizes = meta.story({
  render: () => {
    const right = renderDrawerDemo({ title: '默认尺寸', side: 'right', size: 'default', label: '右侧抽屉' })
    const bottom = renderDrawerDemo({ title: '底部抽屉', side: 'bottom', drawerSize: 260, size: 'small', label: '底部抽屉' })
    const left = renderDrawerDemo({ title: '左侧抽屉', side: 'left', drawerSize: 320, size: 'large', label: '左侧抽屉' })
    return () => h('div', { style: 'display:flex;gap:12px;flex-wrap:wrap;' }, [right(), bottom(), left()])
  },
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', title: '白色毛玻璃抽屉' },
  render: (args) => renderDrawerDemo(args),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', title: '黑色毛玻璃抽屉', side: 'bottom' },
  render: (args) => renderDrawerDemo({ ...args, label: '打开黑色毛玻璃抽屉' }),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: '自定义颜色抽屉' },
  render: (args) => renderDrawerDemo(args),
})

export const Fullscreen = meta.story({
  args: { fullscreen: true, title: '全屏抽屉' },
  render: (args) => renderDrawerDemo({ ...args, label: '打开全屏抽屉' }),
})
