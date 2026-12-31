import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassInputProps {
  /** 绑定值（支持 v-model） */
  modelValue?: string
  /** 原生输入类型或密码框 */
  type?: 'text' | 'password'
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 聚焦时的强调颜色 */
  color?: string
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 最大输入长度 */
  maxlength?: number
  /** 是否在 change / blur 时触发表单校验 */
  validateEvent?: boolean
  /** 前缀图标（Iconify 图标名，例如 ep:search） */
  prefixIcon?: string
  /** 后缀图标（Iconify 图标名，例如 ep:search） */
  suffixIcon?: string
}

export interface GlassInputEmits {
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}
