import type { ComponentSize, GlassTheme } from '../../types'

export type GlassProgressStatus = 'success' | 'warning' | 'exception'

export interface GlassProgressProps {
  /** 百分比 0 - 100 */
  percentage?: number
  /** 进度条类型 */
  type?: 'line' | 'circle'
  /** 进度状态颜色 */
  status?: GlassProgressStatus
  /** 是否显示百分比文字 */
  showText?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义进度颜色 */
  color?: string
}
