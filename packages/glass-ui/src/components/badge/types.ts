import type { ComponentSize, GlassTheme, GlassType } from '../../types'

export interface GlassBadgeProps {
  /** 徽标内容，数字超过 max 显示为 max+ */
  value?: string | number
  /** 数字上限 */
  max?: number
  /** 是否只显示圆点 */
  isDot?: boolean
  /** 是否隐藏徽标 */
  hidden?: boolean
  /** 徽标类型颜色 */
  type?: GlassType
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义徽标颜色（覆盖 type） */
  color?: string
}
