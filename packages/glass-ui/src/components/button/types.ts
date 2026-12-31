import type { ComponentSize, GlassTheme, GlassType } from '../../types'
import { GLASS_TYPE_COLORS as SEMANTIC_TYPE_COLORS } from '../../theme/semantic'

export interface GlassButtonProps {
  /** 按钮类型，参考 Element Plus type */
  type?: GlassType
  /** 左侧图标（Iconify 图标名，例如 ep:search） */
  icon?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 自定义主题强调色（覆盖 type 颜色） */
  color?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 是否加载中 */
  loading?: boolean
  /** 是否圆角胶囊按钮 */
  round?: boolean
}

export const GLASS_TYPE_COLORS = SEMANTIC_TYPE_COLORS
