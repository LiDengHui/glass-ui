import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassInputNumberProps {
  /** 数值（支持 v-model） */
  modelValue?: number
  /** 最小值 */
  min?: number
  /** 最大值 */
  max?: number
  /** 步进值 */
  step?: number
  /** 小数精度 */
  precision?: number
  /** 是否禁用 */
  disabled?: boolean
  /** 是否显示加减按钮 */
  controls?: boolean
  /** 占位提示 */
  placeholder?: string
  /** 变化时是否触发 FormItem 校验 */
  validateEvent?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassInputNumberEmits {
  'update:modelValue': [value: number]
  change: [value: number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}
