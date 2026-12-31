import type { ComponentSize, GlassTheme, GlassType } from '../../types'

export interface GlassTagProps {
  /** 标签类型 */
  type?: GlassType
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 自定义标签颜色（覆盖 type） */
  color?: string
  /** 是否胶囊圆角 */
  round?: boolean
  /** 是否可关闭 */
  closable?: boolean
}

export interface GlassTagEmits {
  close: [event: MouseEvent]
}
