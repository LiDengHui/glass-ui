import { reactive } from 'vue'

export interface NoticeRecord<T> {
  id: number
  options: T
}

export interface NoticeStore<T extends { duration?: number }> {
  items: NoticeRecord<T>[]
  create: (options: T) => number
  close: (id: number) => void
  reset: () => void
}

export function createNoticeStore<T extends { duration?: number }>(defaultDuration: number): NoticeStore<T> {
  const items = reactive([]) as NoticeRecord<T>[]
  const timers = new Map<number, ReturnType<typeof setTimeout>>()
  let seed = 0

  function close(id: number) {
    const index = items.findIndex((item) => item.id === id)
    if (index >= 0) items.splice(index, 1)
    const timer = timers.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.delete(id)
    }
  }

  function create(options: T): number {
    const id = ++seed
    items.push({ id, options })
    const duration = options.duration ?? defaultDuration
    if (duration > 0) {
      timers.set(id, setTimeout(() => close(id), duration))
    }
    return id
  }

  function reset() {
    items.slice().forEach((item) => close(item.id))
  }

  return { items, create, close, reset }
}
