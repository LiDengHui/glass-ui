import type { ComponentSize, GlassTheme } from '../../types'

export type GlassScrollbarVisibility = 'always' | 'hover' | 'scroll'
export type GlassScrollbarAxis = 'vertical' | 'horizontal'

export interface GlassScrollbarProps {
  /** 滚动容器高度（数字按 px 处理），省略时撑满父容器 */
  height?: string | number
  /** 滚动容器最大高度（数字按 px 处理） */
  maxHeight?: string | number
  /** 滚动条显示时机：always 常显 / hover 悬停显示 / scroll 滚动时显示 */
  visibility?: GlassScrollbarVisibility
  /** 滑块最小尺寸（垂直为高度、水平为宽度，单位 px） */
  minThumbSize?: number
  /** 内容区是否可键盘聚焦以支持方向键滚动 */
  focusable?: boolean
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassScrollbarScrollPayload {
  scrollTop: number
  scrollLeft: number
  scrollHeight: number
  scrollWidth: number
  clientHeight: number
  clientWidth: number
}

export interface GlassScrollbarEmits {
  scroll: [payload: GlassScrollbarScrollPayload]
}

export interface GlassScrollbarExpose {
  /** 获取内部滚动视口元素 */
  getWrap: () => HTMLDivElement | null
  /** 滚动到指定位置 */
  scrollTo: (options: ScrollToOptions | number, y?: number) => void
  scrollToTop: () => void
  scrollToBottom: () => void
  setScrollTop: (value: number) => void
  setScrollLeft: (value: number) => void
  /** 重新测量内容并刷新滑块 */
  update: () => void
}
