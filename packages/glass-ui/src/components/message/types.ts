import type { ComponentSize, GlassTheme } from '../../types'
import { SEMANTIC_STATUS_COLORS, SEMANTIC_STATUS_ICONS } from '../../theme/semantic'

export type GlassMessageType = 'info' | 'success' | 'warning' | 'error'

export interface GlassMessageProps {
  /** 消息文案 */
  message?: string
  /** 消息类型 */
  type?: GlassMessageType
  /** 是否显示关闭按钮 */
  showClose?: boolean
  /** 自动关闭时长（毫秒），0 表示不自动关闭 */
  duration?: number
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassMessageEmits {
  close: []
}

export interface GlassMessageOptions extends Omit<GlassMessageProps, 'message'> {
  message: string
}

export interface GlassMessageHandle {
  close: () => void
}

export const MESSAGE_TYPE_COLORS = SEMANTIC_STATUS_COLORS
export const MESSAGE_TYPE_ICONS = SEMANTIC_STATUS_ICONS
