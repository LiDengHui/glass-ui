import type { ComponentSize, GlassTheme } from '../../types'

export type GlassResultStatus = 'success' | 'warning' | 'info' | 'error'

export interface GlassResultProps {
  /** 结果状态 */
  status?: GlassResultStatus
  /** 标题，默认走 i18n */
  title?: string
  /** 副标题说明 */
  subTitle?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
