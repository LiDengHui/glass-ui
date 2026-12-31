import { createNoticeStore, type NoticeRecord } from '../../utils/notice'
import type { GlassNotificationOptions } from './types'

export type NotificationRecord = NoticeRecord<GlassNotificationOptions>

const store = createNoticeStore<GlassNotificationOptions>(4500)

export const notifications = store.items
export const createNotification = store.create
export const closeNotification = store.close
export const resetNotifications = store.reset
