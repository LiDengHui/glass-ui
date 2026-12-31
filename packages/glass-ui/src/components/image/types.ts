import type { ComponentSize, GlassTheme } from '../../types'

export type GlassImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface GlassImageProps {
  /** 图片地址 */
  src?: string
  /** 替代文本 */
  alt?: string
  /** 图片填充方式 */
  fit?: GlassImageFit
  /** 宽度（数字按 px 处理） */
  width?: string | number
  /** 高度（数字按 px 处理） */
  height?: string | number
  /** 是否开启懒加载 */
  lazy?: boolean
  /** 是否开启点击预览 */
  preview?: boolean
  /** 预览图片列表，默认使用 src */
  previewSrcList?: string[]
  /** 初始预览索引 */
  initialIndex?: number
  /** 点击遮罩是否关闭预览 */
  hideOnClickModal?: boolean
  /** 预览 Teleport 目标，默认 body */
  previewTeleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassImageEmits {
  load: [event: Event]
  error: [event: Event]
  previewOpen: [index: number]
  previewClose: []
}
