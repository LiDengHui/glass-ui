import type { ComponentSize, GlassTheme } from '../../types'

export type GlassMenuKey = string | number
export type GlassMenuMode = 'vertical' | 'horizontal'
export type GlassMenuTrigger = 'click' | 'hover'

export interface GlassMenuItem {
  key: GlassMenuKey
  label: string
  /** 图标名（Iconify 图标，例如 ep:folder） */
  icon?: string
  disabled?: boolean
  divided?: boolean
  /** 子菜单项，支持任意层级嵌套 */
  children?: GlassMenuItem[]
}

export interface GlassMenuProps {
  /** 菜单项数据 */
  items?: GlassMenuItem[]
  /** 当前选中项 key（支持 v-model） */
  modelValue?: GlassMenuKey
  /** 展开的子菜单 key 列表（支持 v-model:openKeys） */
  openKeys?: GlassMenuKey[]
  /** 默认展开的子菜单 key 列表（非受控） */
  defaultOpenKeys?: GlassMenuKey[]
  /** 排列方向：vertical 垂直 / horizontal 水平 */
  mode?: GlassMenuMode
  /** 子菜单触发方式：click 点击 / hover 悬停 */
  trigger?: GlassMenuTrigger
  /** 手风琴模式：同一层级只展开一个子菜单 */
  accordion?: boolean
  /** 整体禁用 */
  disabled?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassMenuEmits {
  'update:modelValue': [value: GlassMenuKey]
  'update:openKeys': [value: GlassMenuKey[]]
  select: [key: GlassMenuKey, item: GlassMenuItem]
  'open-change': [openKeys: GlassMenuKey[]]
}
