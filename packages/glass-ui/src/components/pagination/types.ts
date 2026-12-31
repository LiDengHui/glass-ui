import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassPaginationProps {
  /** 总条数 */
  total?: number
  /** 当前页（支持 v-model:currentPage） */
  currentPage?: number
  /** 每页条数（支持 v-model:pageSize） */
  pageSize?: number
  /** 页码按钮数量（奇数，至少 5） */
  pagerCount?: number
  /** 是否禁用 */
  disabled?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassPaginationEmits {
  'update:currentPage': [value: number]
  'update:pageSize': [value: number]
  'current-change': [value: number]
  'size-change': [value: number]
}
