import GlassNotificationHost from './GlassNotificationHost.vue'
import { createNoticeService } from '../../utils/createNoticeService'
import { createNotification, closeNotification, notifications, resetNotifications } from './state'
import type { GlassNotificationHandle, GlassNotificationOptions } from './types'

const service = createNoticeService<GlassNotificationOptions>(
  GlassNotificationHost,
  'gu-notification-root',
  { items: notifications, create: createNotification, close: closeNotification, reset: resetNotifications },
)

export function showNotification(options: string | GlassNotificationOptions): GlassNotificationHandle {
  return service.show(options)
}

export function closeAllNotifications() {
  service.closeAll()
}
