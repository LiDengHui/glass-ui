import { createNoticeStore, type NoticeRecord } from '../../utils/notice'
import type { GlassMessageOptions } from './types'

export type MessageRecord = NoticeRecord<GlassMessageOptions>

const store = createNoticeStore<GlassMessageOptions>(3000)

export const messages = store.items
export const createMessage = store.create
export const closeMessage = store.close
export const resetMessages = store.reset
