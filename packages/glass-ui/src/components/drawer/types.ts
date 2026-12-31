import type { ComponentSize, GlassTheme } from '../../types'

export type GlassDrawerSide = 'right' | 'left' | 'top' | 'bottom'

export interface GlassDrawerProps {
  /** 是否显示抽屉（支持 v-model） */
  modelValue?: boolean
  /** 抽屉标题 */
  title?: string
  /** 弹出方向 */
  side?: GlassDrawerSide
  /** 抽屉尺寸：左右方向为宽度，上下方向为高度；数字按 px 处理 */
  drawerSize?: string | number
  /** 点击遮罩是否关闭 */
  closeOnClickModal?: boolean
  /** 按 ESC 是否关闭 */
  closeOnPressEscape?: boolean
  /** 是否显示关闭按钮 */
  showClose?: boolean
  /** 是否全屏显示 */
  fullscreen?: boolean
  /** 打开时是否锁定页面滚动 */
  lockScroll?: boolean
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassDrawerEmits {
  'update:modelValue': [value: boolean]
  open: []
  close: []
  closed: []
}
