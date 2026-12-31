import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSpaceProps {
  /** 排列方向 */
  direction?: 'horizontal' | 'vertical'
  /** 是否自动换行 */
  wrap?: boolean
  /** 主轴对齐方式 */
  justify?: 'start' | 'center' | 'end' | 'between'
  /** 交叉轴对齐方式 */
  align?: 'start' | 'center' | 'end' | 'stretch'
  /** 间距尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 强调色 */
  color?: string
}
