import type { ComponentSize, GlassTheme } from '../../types'

export interface GlassCardProps {
  /** 卡片标题（也可使用 header 插槽） */
  header?: string
  /** 尺寸：large / default / small（控制内边距与字号） */
  size?: ComponentSize
  /** 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 */
  glassTheme?: GlassTheme
  /** 标题前强调色条颜色 */
  color?: string
  /** 阴影显示时机，参考 Element Plus Card shadow */
  shadow?: 'always' | 'hover' | 'never'
}
