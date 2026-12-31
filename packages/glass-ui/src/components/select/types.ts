import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export type GlassSelectSingleValue = string | number | ''

export type GlassSelectModelValue = GlassSelectSingleValue | Array<string | number>

export interface GlassSelectProps {
  /** 选中值（支持 v-model；multiple 模式下为数组） */
  modelValue?: GlassSelectModelValue
  /** 选项列表 */
  options?: GlassSelectOption[]
  /** 是否多选 */
  multiple?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 选中高亮颜色 */
  color?: string
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
}

export interface GlassSelectEmits {
  'update:modelValue': [value: GlassSelectModelValue]
  change: [value: GlassSelectModelValue]
  clear: []
  'visible-change': [visible: boolean]
}
