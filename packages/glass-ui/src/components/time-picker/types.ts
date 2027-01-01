import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassTimePickerProps {
  /** 绑定值（HH:mm，showSeconds 时为 HH:mm:ss，支持 v-model） */
  modelValue?: string
  /** 是否显示秒列 */
  showSeconds?: boolean
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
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

export interface GlassTimePickerEmits {
  'update:modelValue': [value: string]
  change: [value: string]
  clear: []
}
