import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassInfiniteScrollProps {
  /** 滚动容器高度（数字按 px 处理） */
  height?: string | number
  /** 距离底部多少 px 时触发加载 */
  distance?: number
  /** 是否禁用加载 */
  disabled?: boolean
  /** 是否正在加载 */
  loading?: boolean
  /** 是否已加载完毕 */
  finished?: boolean
  /** 挂载后若内容不足一屏是否立即触发加载 */
  immediate?: boolean
  /** 加载中文案，默认使用 i18n infiniteScroll.loading */
  loadingText?: string
  /** 完成文案，默认使用 i18n infiniteScroll.finished */
  finishedText?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassInfiniteScrollEmits {
  load: []
}
