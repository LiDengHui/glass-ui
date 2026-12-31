import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassBreadcrumbItem {
  label: string
  href?: string
  disabled?: boolean
}

export interface GlassBreadcrumbProps {
  /** 面包屑项 */
  items?: GlassBreadcrumbItem[]
  /** 分隔符 */
  separator?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassBreadcrumbEmits {
  'item-click': [item: GlassBreadcrumbItem, index: number, event: MouseEvent]
}
