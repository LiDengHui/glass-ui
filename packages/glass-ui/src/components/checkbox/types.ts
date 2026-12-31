import type { ComponentSize, GlassTheme } from '../../types'

export type GlassCheckboxValue = string | number | boolean

export interface GlassCheckboxProps {
  /** 独立使用时的绑定值（支持 v-model） */
  modelValue?: boolean
  /** 在 CheckboxGroup 中的选项值 */
  value?: GlassCheckboxValue
  /** 标签文案 */
  label?: string
  /** 是否半选状态 */
  indeterminate?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 变化时是否触发 FormItem 校验 */
  validateEvent?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassCheckboxEmits {
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}

export interface GlassCheckboxGroupProps {
  /** 选中值数组（支持 v-model） */
  modelValue?: GlassCheckboxValue[]
  /** 统一禁用 */
  disabled?: boolean
  /** 排列方向 */
  direction?: 'horizontal' | 'vertical'
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassCheckboxGroupEmits {
  'update:modelValue': [value: GlassCheckboxValue[]]
  change: [value: GlassCheckboxValue[]]
}
