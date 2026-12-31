import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassDividerProps {
  /** 方向：水平 / 垂直 */
  direction?: 'horizontal' | 'vertical'
  /** 水平分割线文案位置 */
  contentPosition?: 'left' | 'center' | 'right'
  /** 分割线样式 */
  borderStyle?: 'solid' | 'dashed' | 'dotted'
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 强调色 */
  color?: string
}
