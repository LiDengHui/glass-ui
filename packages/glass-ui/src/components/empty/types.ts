import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassEmptyProps {
  /** 描述文案，默认走 i18n common.empty */
  description?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
