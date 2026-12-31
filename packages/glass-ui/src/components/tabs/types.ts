import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassTabItem {
  label: string
  name: string
  disabled?: boolean
}

export interface GlassTabsProps {
  /** 当前激活的标签 name（支持 v-model） */
  modelValue?: string
  /** 标签页数据 */
  items?: GlassTabItem[]
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 激活标签强调颜色 */
  color?: string
}

export interface GlassTabsEmits {
  'update:modelValue': [name: string]
  tabChange: [name: string]
}
