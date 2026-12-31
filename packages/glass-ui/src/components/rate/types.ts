import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassRateProps {
  /** 评分值（支持 v-model） */
  modelValue?: number
  /** 最大星数 */
  max?: number
  /** 是否允许半星 */
  allowHalf?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
  /** 是否显示当前分值 */
  showScore?: boolean
  /** 再次点击相同分值是否清空 */
  clearable?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassRateEmits {
  'update:modelValue': [value: number]
  change: [value: number]
}
