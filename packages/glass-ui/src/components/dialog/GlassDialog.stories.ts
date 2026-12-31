import { h, ref, watch } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassDialog from './GlassDialog.vue'
import GlassButton from '../button/GlassButton.vue'
import type { GlassDialogProps } from './types'

function renderDialogDemo(args: GlassDialogProps & { label?: string }) {
  const visible = ref(args.modelValue ?? false)
  watch(
    () => args.modelValue,
    (v) => {
      if (v !== undefined) visible.value = v
    },
  )
  return () =>
    h('div', [
      h(GlassButton, { onClick: () => (visible.value = true) }, { default: () => args.label ?? '打开弹窗' }),
      h(
        GlassDialog,
        {
          ...args,
          modelValue: visible.value,
          'onUpdate:modelValue': (v: boolean) => {
            visible.value = v
          },
        },
        {
          default: () => '光线穿过弹窗边缘毛玻璃，背景产生磨砂虚化。支持 ESC 关闭与点击遮罩关闭。',
          footer: ({ close }: { close: () => void }) => [
            h(GlassButton, { type: 'info', onClick: close }, { default: () => '取消' }),
            h(GlassButton, { onClick: close }, { default: () => '确定' }),
          ],
        },
      ),
    ])
}

const meta = preview.meta({
  title: '反馈组件/GlassDialog 对话框',
  component: GlassDialog,
  tags: ['autodocs'],
  args: {
    modelValue: false,
    title: '协议参数确认',
    width: 520,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
    closeOnClickModal: true,
    closeOnPressEscape: true,
    showClose: true,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => renderDialogDemo(args),
})

export const Sizes = meta.story({
  render: () => {
    const small = renderDialogDemo({ title: 'Small 弹窗', size: 'small', label: 'Small 弹窗', glassTheme: 'light' })
    const medium = renderDialogDemo({ title: 'Default 弹窗', size: 'default', label: 'Default 弹窗', glassTheme: 'dark' })
    const large = renderDialogDemo({ title: 'Large 弹窗', size: 'large', label: 'Large 弹窗', glassTheme: 'dark' })
    return () => h('div', { style: 'display:flex;gap:14px;flex-wrap:wrap;' }, [small(), medium(), large()])
  },
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', title: '白色毛玻璃弹窗' },
  render: (args) => renderDialogDemo(args),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', title: '黑色毛玻璃弹窗' },
  render: (args) => renderDialogDemo({ ...args, label: '打开黑色毛玻璃弹窗' }),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', title: '自定义颜色弹窗' },
  render: (args) => renderDialogDemo(args),
})

export const Fullscreen = meta.story({
  args: { fullscreen: true, title: '全屏弹窗' },
  render: (args) => renderDialogDemo({ ...args, label: '打开全屏弹窗' }),
})
