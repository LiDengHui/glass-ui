import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassDialogProps {
  /** 是否显示弹窗（支持 v-model） */
  modelValue?: boolean
  /** 弹窗标题 */
  title?: string
  /** 弹窗宽度，数字按 px 处理 */
  width?: string | number
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 强调颜色（关闭按钮悬停、内边距色点） */
  color?: string
  /** 点击遮罩是否关闭弹窗，参考 Element Plus close-on-click-modal */
  closeOnClickModal?: boolean
  /** 按 ESC 是否关闭弹窗，参考 Element Plus close-on-press-escape */
  closeOnPressEscape?: boolean
  /** 是否显示右上角关闭按钮 */
  showClose?: boolean
  /** 是否全屏显示 */
  fullscreen?: boolean
  /** 打开时是否锁定页面滚动 */
  lockScroll?: boolean
  /** Teleport 目标选择器，默认 body（预览场景可指向自定义容器） */
  teleportTo?: string
}

export interface GlassDialogEmits {
  'update:modelValue': [value: boolean]
  close: []
  closed: []
  open: []
}
