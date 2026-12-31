import GlassMessageHost from './GlassMessageHost.vue'
import { createNoticeService } from '../../utils/createNoticeService'
import { createMessage, closeMessage, messages, resetMessages } from './state'
import type { GlassMessageHandle, GlassMessageOptions } from './types'

const service = createNoticeService<GlassMessageOptions>(
  GlassMessageHost,
  'gu-message-root',
  { items: messages, create: createMessage, close: closeMessage, reset: resetMessages },
)

export function showMessage(options: string | GlassMessageOptions): GlassMessageHandle {
  return service.show(options)
}

export function closeAllMessages() {
  service.closeAll()
}
