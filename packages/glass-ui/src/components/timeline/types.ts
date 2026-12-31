import type { ComponentSize, GlassTheme, GlassType } from '../../types'

export type GlassTimelinePlacement = 'top' | 'bottom'
export type GlassTimelineNodeSize = 'normal' | 'large'

export interface GlassTimelineProps {
  /** 是否倒序排列 */
  reverse?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassTimelineItemProps {
  /** 时间戳文案 */
  timestamp?: string
  /** 是否隐藏时间戳 */
  hideTimestamp?: boolean
  /** 时间戳位置 */
  placement?: GlassTimelinePlacement
  /** 节点语义类型 */
  type?: GlassType
  /** 是否空心节点 */
  hollow?: boolean
  /** 节点尺寸 */
  nodeSize?: GlassTimelineNodeSize
  /** 节点图标（GlassIcon 图标名） */
  icon?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色（同时作为节点颜色） */
  color?: string
}
