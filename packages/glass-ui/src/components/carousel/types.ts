import type { ComponentSize, GlassTheme } from '../../types'

export type GlassCarouselDirection = 'horizontal' | 'vertical'
export type GlassCarouselArrow = 'hover' | 'always' | 'never'
export type GlassCarouselIndicatorPosition = 'inside' | 'outside' | 'none'
export type GlassCarouselTrigger = 'click' | 'hover'

export interface GlassCarouselProps {
  /** 当前激活项索引（支持 v-model） */
  modelValue?: number
  /** 轮播区域高度（CSS 长度） */
  height?: string
  /** 是否自动轮播 */
  autoplay?: boolean
  /** 自动轮播间隔（毫秒） */
  interval?: number
  /** 是否循环播放 */
  loop?: boolean
  /** 箭头显示方式 */
  arrow?: GlassCarouselArrow
  /** 指示器位置 */
  indicatorPosition?: GlassCarouselIndicatorPosition
  /** 鼠标悬停时暂停自动轮播 */
  pauseOnHover?: boolean
  /** 指示器触发方式 */
  trigger?: GlassCarouselTrigger
  /** 轮播方向 */
  direction?: GlassCarouselDirection
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassCarouselEmits {
  'update:modelValue': [value: number]
  change: [current: number, prev: number]
}

export interface GlassCarouselItemProps {
  /** 轮播项标识 */
  name?: string | number
  /** 指示器提示文案 */
  label?: string
}
