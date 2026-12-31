import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassDropdownItem {
  label: string
  command?: string | number
  disabled?: boolean
  divided?: boolean
  /** 图标名（Iconify 图标，例如 ep:view） */
  icon?: string
}

export type GlassDropdownPlacement = 'bottom-start' | 'bottom-end'
export type GlassDropdownTrigger = 'click' | 'hover'

export interface GlassDropdownProps {
  /** 菜单项数据 */
  items?: GlassDropdownItem[]
  /** 触发方式 */
  trigger?: GlassDropdownTrigger
  /** 弹出位置 */
  placement?: GlassDropdownPlacement
  /** 是否禁用 */
  disabled?: boolean
  /** 是否可见（支持 v-model:visible） */
  visible?: boolean
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassDropdownEmits {
  'update:visible': [value: boolean]
  command: [command: string | number]
  'visible-change': [value: boolean]
}
