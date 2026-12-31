import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassIconProps {
  /** Iconify 图标名（ep 图标集，可写 'ep:close' 或 'close'） */
  icon?: string
  /** 尺寸：large / default / small（按 em 缩放，跟随父级字号） */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 图标颜色（默认跟随 currentColor） */
  color?: string
  /** 是否旋转（加载态） */
  spin?: boolean
}
