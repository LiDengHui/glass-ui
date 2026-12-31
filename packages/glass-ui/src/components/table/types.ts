import type { ComponentSize, GlassTheme } from '../../types'

export type GlassTableSortOrder = 'asc' | 'desc' | ''

export interface GlassTableColumn {
  prop: string
  label: string
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

export interface GlassTableSortChange {
  prop: string
  order: GlassTableSortOrder
}

export interface GlassTableProps {
  /** 行数据；行内可含 children 树形数据 */
  data?: Array<Record<string, unknown>>
  /** 列配置 */
  columns?: GlassTableColumn[]
  /** 行唯一键字段路径（selection / 树形展开使用） */
  rowKey?: string
  /** 树形子节点字段名 */
  childrenKey?: string
  /** 是否默认展开全部树形节点 */
  defaultExpandAll?: boolean
  /** 是否显示多选列 */
  selection?: boolean
  /** 已选行的 key 数组（支持 v-model:selectedKeys） */
  selectedKeys?: Array<string | number>
  /** 是否斑马纹 */
  stripe?: boolean
  /** 是否显示纵向边框 */
  border?: boolean
  /** 空数据文案，默认走 i18n common.empty */
  emptyText?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassTableEmits {
  'sort-change': [payload: GlassTableSortChange]
  'update:selectedKeys': [keys: Array<string | number>]
  'selection-change': [rows: Array<Record<string, unknown>>]
  'row-click': [row: Record<string, unknown>, index: number, event: MouseEvent]
}
