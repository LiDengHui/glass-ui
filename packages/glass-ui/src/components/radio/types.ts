import type { ComponentSize, GlassTheme } from '../../types'

export type GlassRadioValue = string | number | boolean

export interface GlassRadioProps {
  /** 独立使用时的绑定值（支持 v-model） */
  modelValue?: GlassRadioValue
  /** 在 RadioGroup 中的选项值 */
  value?: GlassRadioValue
  /** 标签文案 */
  label?: string
  /** 原生 name */
  name?: string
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

export interface GlassRadioEmits {
  'update:modelValue': [value: GlassRadioValue]
  change: [value: GlassRadioValue]
}

export interface GlassRadioGroupProps {
  /** 选中值（支持 v-model） */
  modelValue?: GlassRadioValue
  /** 统一禁用 */
  disabled?: boolean
  /** 排列方向 */
  direction?: 'horizontal' | 'vertical'
  /** 原生 radio name */
  name?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassRadioGroupEmits {
  'update:modelValue': [value: GlassRadioValue]
  change: [value: GlassRadioValue]
}
