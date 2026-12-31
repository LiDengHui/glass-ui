import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSliderProps {
  /** 当前值（支持 v-model） */
  modelValue?: number
  /** 最小值 */
  min?: number
  /** 最大值 */
  max?: number
  /** 步长 */
  step?: number
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 滑条与滑块强调颜色 */
  color?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
}

export interface GlassSliderEmits {
  'update:modelValue': [value: number]
  change: [value: number]
}
