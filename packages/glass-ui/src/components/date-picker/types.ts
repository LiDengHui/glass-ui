import type { ComponentSize, GlassTheme } from '../../types'
import type { GlassCalendarFirstDay } from '../calendar'

export interface GlassDatePickerProps {
  /** 绑定值（YYYY-MM-DD，支持 v-model） */
  modelValue?: string
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 每周起始日，0 为周日，1 为周一 */
  firstDayOfWeek?: GlassCalendarFirstDay
  /** 禁用日期判断：返回 true 表示该日期不可选 */
  disabledDate?: (date: Date) => boolean
  /** 变化时是否触发 FormItem 校验 */
  validateEvent?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassDatePickerEmits {
  'update:modelValue': [value: string]
  change: [value: string]
  clear: []
}
