import type { ComponentSize, GlassTheme } from '../../types'
import type { GlassPlacement } from '../../utils/position'

export type GlassTooltipPlacement = GlassPlacement
export type GlassTooltipTrigger = 'hover' | 'click' | 'focus'

export interface GlassTooltipProps {
  /** 提示文案 */
  content?: string
  /** 弹出位置 */
  placement?: GlassTooltipPlacement
  /** 触发方式 */
  trigger?: GlassTooltipTrigger
  /** 是否禁用 */
  disabled?: boolean
  /** 显示延迟（毫秒） */
  showDelay?: number
  /** 隐藏延迟（毫秒） */
  hideDelay?: number
  /** 与触发元素的间距（px） */
  offset?: number
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
