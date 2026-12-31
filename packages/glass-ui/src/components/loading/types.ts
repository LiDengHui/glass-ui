import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassLoadingProps {
  /** 是否显示加载态 */
  loading?: boolean
  /** 加载文案，默认走 i18n common.loading */
  text?: string
  /** 是否全屏遮罩 */
  fullscreen?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
