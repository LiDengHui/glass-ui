import type { ComponentSize, GlassTheme } from '../../types'

export type GlassTextareaResize = 'none' | 'vertical' | 'horizontal' | 'both'

export interface GlassTextareaProps {
  /** 绑定值（支持 v-model） */
  modelValue?: string
  /** 文本域行数 */
  rows?: number
  /** 是否按内容高度自适应（开启后忽略 resize） */
  autosize?: boolean
  /** 最大输入长度 */
  maxlength?: number
  /** 是否显示字数统计（配合 maxlength 时显示 已输 / 上限） */
  showWordLimit?: boolean
  /** 占位提示 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 原生拖拽缩放方向 */
  resize?: GlassTextareaResize
  /** 是否在 input / blur 时触发表单校验 */
  validateEvent?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassTextareaEmits {
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}
