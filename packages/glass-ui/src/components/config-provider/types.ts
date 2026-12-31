import type { ComponentSize, GlassTheme } from '../../types'
import type { GlassLocale } from '../../i18n/types'

export interface GlassConfigProviderProps {
  theme?: GlassTheme
  size?: ComponentSize
  color?: string
  /** 局部语言覆盖（默认继承外层 ConfigProvider 或全局语言），如 'zh-CN'、'en-US' 或已注册词典的自定义标识 */
  locale?: GlassLocale
}
