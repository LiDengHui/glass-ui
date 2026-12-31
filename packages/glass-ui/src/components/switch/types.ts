import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSwitchProps {
  /** 开关状态（支持 v-model） */
  modelValue?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 开启状态的颜色 */
  color?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在 change 时触发表单校验 */
  validateEvent?: boolean
}

export interface GlassSwitchEmits {
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}
