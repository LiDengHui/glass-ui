import type { ComponentSize, GlassTheme } from '../../types'

export type GlassTabsType = 'pill' | 'line' | 'card'

export interface GlassTabItem {
  label: string
  name: string
  disabled?: boolean
  /** 是否显示关闭按钮；未设置时跟随 Tabs 的 closable */
  closable?: boolean
}

export interface GlassTabsProps {
  /** 当前激活的标签 name（支持 v-model） */
  modelValue?: string
  /** 标签页数据（支持 v-model:items） */
  items?: GlassTabItem[]
  /** 标签样式：pill 胶囊 / line 下划线 / card 卡片 */
  type?: GlassTabsType
  /** 是否显示关闭按钮 */
  closable?: boolean
  /** 是否显示新增标签按钮 */
  addable?: boolean
  /** 自定义新增标签内容，未提供时生成「标签页 N」 */
  createTab?: (index: number) => GlassTabItem
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 激活标签强调颜色 */
  color?: string
}

export interface GlassTabsEmits {
  'update:modelValue': [name: string]
  'update:items': [items: GlassTabItem[]]
  tabChange: [name: string]
  tabAdd: [item: GlassTabItem]
  tabRemove: [item: GlassTabItem]
}
