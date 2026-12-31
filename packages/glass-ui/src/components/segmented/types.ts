import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSegmentedOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface GlassSegmentedProps {
  /** 当前值（支持 v-model） */
  modelValue?: string | number
  /** 选项列表 */
  options?: GlassSegmentedOption[]
  /** 是否撑满容器 */
  block?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassSegmentedEmits {
  'update:modelValue': [value: string | number]
  change: [value: string | number]
}
