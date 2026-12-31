import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassBacktopProps {
  /** 滚动高度达到该值时显示按钮 */
  visibilityHeight?: number
  /** 距右侧距离（数字按 px 处理） */
  right?: number | string
  /** 距底部距离（数字按 px 处理） */
  bottom?: number | string
  /** 滚动容器选择器，默认使用 window */
  target?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
