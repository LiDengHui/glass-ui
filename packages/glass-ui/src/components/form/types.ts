import type { ComponentSize, GlassTheme } from '../../types'

export type GlassFormRuleTrigger = 'blur' | 'change'

export interface GlassFormRule {
  required?: boolean
  message?: string
  trigger?: GlassFormRuleTrigger | GlassFormRuleTrigger[]
  min?: number
  max?: number
  len?: number
  pattern?: RegExp
  validator?: (
    value: unknown,
    rule: GlassFormRule,
    model: Record<string, unknown>,
    callback: (error?: string | Error) => void,
  ) => void | boolean | string | Promise<void | boolean | string>
}

export interface GlassFormProps {
  /** 表单数据对象 */
  model?: Record<string, unknown>
  /** 表单级校验规则（按字段 prop 映射） */
  rules?: Record<string, GlassFormRule[]>
  /** 标签宽度，如 90px */
  labelWidth?: string
  /** 标签位置 */
  labelPosition?: 'left' | 'right' | 'top'
  /** 是否统一禁用子项 */
  disabled?: boolean
  /** 是否显示校验错误信息 */
  showMessage?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassFormExpose {
  validate: () => Promise<boolean>
  validateField: (props: string | string[]) => Promise<boolean>
  resetFields: (props?: string | string[]) => void
  clearValidate: (props?: string | string[]) => void
  scrollToField: (prop: string) => void
}

export interface GlassFormItemProps {
  /** 字段路径，支持 a.b[0] */
  prop?: string
  /** 标签文案 */
  label?: string
  /** 标签宽度，如 90px */
  labelWidth?: string
  /** 是否必填（覆盖规则里的 required 推断） */
  required?: boolean
  /** 字段级校验规则 */
  rules?: GlassFormRule[]
  /** 外部传入的错误信息（优先展示） */
  error?: string
  /** 是否显示校验错误信息 */
  showMessage?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassFormItemEmits {
  validate: [prop: string, isValid: boolean, message: string]
}
