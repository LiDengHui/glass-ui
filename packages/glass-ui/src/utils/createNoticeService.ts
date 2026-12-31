import { createApp, h, type App, type Component } from 'vue'
import type { NoticeStore } from './notice'

export interface NoticeHandle {
  close: () => void
}

export interface NoticeService<T extends { duration?: number }> {
  show: (options: string | T) => NoticeHandle
  closeAll: () => void
}

export function createNoticeService<T extends { duration?: number }>(
  host: Component,
  rootClass: string,
  store: NoticeStore<T>,
): NoticeService<T> {
  let hostApp: App | null = null
  let hostTask: Promise<void> | null = null

  function ensureHost() {
    if (hostApp || hostTask || typeof document === 'undefined') return
    const container = document.createElement('div')
    container.className = rootClass
    document.body.appendChild(container)
    hostTask = Promise.resolve().then(() => {
      const app = createApp({ render: () => h(host) })
      app.mount(container)
      hostApp = app
    })
  }

  function show(options: string | T): NoticeHandle {
    if (typeof document === 'undefined') return { close: () => {} }
    ensureHost()
    const normalized = (typeof options === 'string' ? { message: options } : { ...options }) as T
    const id = store.create(normalized)
    return { close: () => store.close(id) }
  }

  function closeAll() {
    store.items.slice().forEach((item) => store.close(item.id))
  }

  return { show, closeAll }
}
