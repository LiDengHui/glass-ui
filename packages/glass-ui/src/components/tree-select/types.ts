import type { ComponentSize, GlassTheme, GlassTreeNode } from '../../types'

export type GlassTreeSelectValue = string | number | '' | Array<string | number>

export interface GlassTreeSelectProps {
  /** 选中值（支持 v-model；multiple 时为数组） */
  modelValue?: GlassTreeSelectValue
  /** 树节点数据 */
  data?: GlassTreeNode[]
  /** 是否多选（树节点复选框） */
  multiple?: boolean
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
  /** 是否默认展开全部节点 */
  defaultExpandAll?: boolean
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassTreeSelectEmits {
  'update:modelValue': [value: GlassTreeSelectValue]
  change: [value: GlassTreeSelectValue]
  clear: []
  'visible-change': [visible: boolean]
}
