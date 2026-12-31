import type { ComponentSize, GlassTheme } from '../../types'
import type { GlassPlacement } from '../../utils/position'

export type GlassPopoverPlacement = GlassPlacement
export type GlassPopoverTrigger = 'click' | 'hover' | 'focus'

export interface GlassPopoverProps {
  /** 标题 */
  title?: string
  /** 内容文案 */
  content?: string
  /** 触发方式 */
  trigger?: GlassPopoverTrigger
  /** 弹出位置 */
  placement?: GlassPopoverPlacement
  /** 浮层宽度（数字按 px 处理） */
  width?: string | number
  /** 与触发元素的间距（px） */
  offset?: number
  /** 是否禁用 */
  disabled?: boolean
  /** 是否可见（支持 v-model:visible） */
  visible?: boolean
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassPopoverEmits {
  'update:visible': [value: boolean]
  open: []
  close: []
}
