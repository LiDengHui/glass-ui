import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassCollapseItem {
  name: string | number
  title: string
  content?: string
  disabled?: boolean
}

export interface GlassCollapseProps {
  /** 当前展开的面板 name 数组（支持 v-model） */
  modelValue?: Array<string | number>
  /** 折叠面板数据 */
  items?: GlassCollapseItem[]
  /** 是否手风琴模式（同时只展开一个） */
  accordion?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassCollapseEmits {
  'update:modelValue': [value: Array<string | number>]
  change: [value: Array<string | number>]
}
