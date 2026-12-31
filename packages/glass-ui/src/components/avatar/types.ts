import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassAvatarProps {
  /** 图片地址 */
  src?: string
  /** 图片替代文本 */
  alt?: string
  /** 形状 */
  shape?: 'circle' | 'square'
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
