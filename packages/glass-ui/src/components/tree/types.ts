import type { ComponentSize, GlassTheme, GlassTreeNode } from '../../types'

export type GlassTreeValue = string | number | '' | Array<string | number>

export interface GlassTreeProps {
  /** 树节点数据 */
  data?: GlassTreeNode[]
  /** 选中值（支持 v-model；showCheckbox 时为数组） */
  modelValue?: GlassTreeValue
  /** 是否显示复选框（多选） */
  showCheckbox?: boolean
  /** 是否默认展开全部节点 */
  defaultExpandAll?: boolean
  /** 默认展开的节点 value 列表 */
  defaultExpandedKeys?: Array<string | number>
  /** 点击节点文字时是否展开/收起 */
  expandOnClickNode?: boolean
  /** 是否显示玻璃容器边框 */
  bordered?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
  /** 空数据文案，默认走 i18n */
  emptyText?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassTreeEmits {
  'update:modelValue': [value: GlassTreeValue]
  change: [value: GlassTreeValue]
  'node-click': [node: GlassTreeNode, event: MouseEvent]
  check: [value: Array<string | number>]
  'node-expand': [node: GlassTreeNode, expanded: boolean]
}
