import type { ComponentSize, GlassTheme, GlassType } from '../../types'
import type { GlassPopoverPlacement, GlassPopoverTrigger } from '../popover'

export interface GlassPopconfirmProps {
  /** 确认框标题 */
  title?: string
  /** 确认内容 */
  content?: string
  /** 确认按钮文案，默认使用 i18n common.confirm */
  confirmText?: string
  /** 取消按钮文案，默认使用 i18n common.cancel */
  cancelText?: string
  /** 确认按钮类型 */
  confirmType?: GlassType
  /** 是否显示取消按钮 */
  showCancel?: boolean
  /** 触发方式 */
  trigger?: GlassPopoverTrigger
  /** 弹出位置 */
  placement?: GlassPopoverPlacement
  /** 浮层宽度（数字按 px 处理） */
  width?: string | number
  /** 与触发元素的间距（px） */
  offset?: number
  /** 是否禁用 */
  disabled?: boolean
  /** 是否可见（支持 v-model:visible） */
  visible?: boolean
  /** Teleport 目标选择器，默认 body */
  teleportTo?: string
  /** 尺寸：large / default / small */
  size?: ComponentSize
  /** 毛玻璃风格：light / dark */
  glassTheme?: GlassTheme
  /** 自定义强调色 */
  color?: string
}

export interface GlassPopconfirmEmits {
  'update:visible': [value: boolean]
  confirm: []
  cancel: []
  open: []
  close: []
}
