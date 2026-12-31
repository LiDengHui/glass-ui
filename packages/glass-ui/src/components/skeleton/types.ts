import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassSkeletonProps {
  /** 行数 */
  rows?: number
  /** 是否播放微光动画 */
  animated?: boolean
  /** 是否显示头像占位 */
  avatar?: boolean
  /** 是否显示标题占位 */
  title?: boolean
  /** 加载态；false 时渲染默认插槽内容 */
  loading?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}
