import type { ComponentSize, GlassTheme, GlassType } from '../../types'

export interface GlassLinkProps {
  /** 链接类型，参考 Element Plus type */
  type?: GlassType
  /** 是否显示下划线 */
  underline?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 原生链接地址 */
  href?: string
  /** 原生 target */
  target?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassLinkEmits {
  click: [event: MouseEvent]
}
