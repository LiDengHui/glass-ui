import type { ComponentSize, GlassTheme } from '../../types'
import { SEMANTIC_STATUS_COLORS, SEMANTIC_STATUS_ICONS } from '../../theme/semantic'

export type GlassAlertType = 'success' | 'warning' | 'info' | 'error'

export interface GlassAlertProps {
  /** 是否显示（支持 v-model 控制显隐或外部重新打开；默认显示） */
  modelValue?: boolean
  /** 标题 */
  title?: string
  /** 辅助描述文本 */
  description?: string
  /** 警告类型，参考 Element Plus Alert type */
  type?: GlassAlertType
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 自定义主题颜色（覆盖 type 颜色） */
  color?: string
  /** 是否可关闭 */
  closable?: boolean
}

export interface GlassAlertEmits {
  'update:modelValue': [value: boolean]
  close: [event: MouseEvent]
}

export const ALERT_TYPE_COLORS = SEMANTIC_STATUS_COLORS
export const ALERT_TYPE_ICONS = SEMANTIC_STATUS_ICONS
