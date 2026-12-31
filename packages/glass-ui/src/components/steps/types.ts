import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassStepItem {
  title: string
  description?: string
  icon?: string
  disabled?: boolean
}

export type GlassStepsStatus = 'process' | 'error'

export interface GlassStepsProps {
  /** 当前激活步骤索引，从 0 开始 */
  active?: number
  /** 步骤数据 */
  items?: GlassStepItem[]
  /** 排列方向 */
  direction?: 'horizontal' | 'vertical'
  /** 是否允许点击步骤 */
  clickable?: boolean
  /** 当前激活步骤的状态 */
  status?: GlassStepsStatus
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassStepsEmits {
  change: [index: number]
}
