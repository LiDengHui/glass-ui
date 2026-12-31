export { default as GlassMessage } from './GlassMessage.vue'
export { closeAllMessages, showMessage } from './service'
export { closeMessage, messages, resetMessages } from './state'
export type {
  GlassMessageProps,
  GlassMessageEmits,
  GlassMessageOptions,
  GlassMessageHandle,
  GlassMessageType,
} from './types'
