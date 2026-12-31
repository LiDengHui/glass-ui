import { onBeforeUnmount } from 'vue'

export function useGlassTimer() {
  let timer: ReturnType<typeof setTimeout> | undefined

  function clearTimer() {
    if (timer) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  function scheduleTimer(callback: () => void, delay: number) {
    clearTimer()
    timer = setTimeout(callback, delay)
  }

  function dispose() {
    clearTimer()
  }

  onBeforeUnmount(dispose)

  return { clearTimer, scheduleTimer, dispose }
}
