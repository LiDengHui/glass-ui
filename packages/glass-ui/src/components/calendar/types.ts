import type { ComponentSize, GlassTheme } from '../../types'

export type GlassCalendarFirstDay = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface GlassCalendarProps {
  /** 当前选中日期（支持 v-model） */
  modelValue?: Date | null
  /** 每周起始日，0 为周日，1 为周一 */
  firstDayOfWeek?: GlassCalendarFirstDay
  /** 是否显示「今天」按钮 */
  showToday?: boolean
  /** 禁用日期判断：返回 true 表示该日期不可选 */
  disabledDate?: (date: Date) => boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassCalendarEmits {
  'update:modelValue': [value: Date]
  change: [value: Date]
}
