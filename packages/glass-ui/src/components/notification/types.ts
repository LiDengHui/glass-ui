import type { ComponentSize, GlassTheme } from '../../types'
import { SEMANTIC_STATUS_COLORS, SEMANTIC_STATUS_ICONS } from '../../theme/semantic'

export type GlassNotificationType = 'info' | 'success' | 'warning' | 'error'

export interface GlassNotificationProps {
  /** 标题 */
  title?: string
  /** 正文文案 */
  message?: string
  /** 通知类型 */
  type?: GlassNotificationType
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

export interface GlassNotificationEmits {
  close: []
}

export interface GlassNotificationOptions {
  title?: string
  message?: string
  type?: GlassNotificationType
  showClose?: boolean
  duration?: number
  size?: ComponentSize
  glassTheme?: GlassTheme
  color?: string
}

export interface GlassNotificationHandle {
  close: () => void
}

export const NOTIFICATION_TYPE_COLORS = SEMANTIC_STATUS_COLORS
export const NOTIFICATION_TYPE_ICONS = SEMANTIC_STATUS_ICONS
