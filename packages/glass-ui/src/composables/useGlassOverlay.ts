import { computed, onBeforeUnmount, watch, type Ref } from 'vue'
import { useEventListener, useScrollLock } from '@vueuse/core'
import { useGlassModel } from './useGlassModel'
import { useOverlayStack } from './useOverlayStack'

export interface UseGlassOverlayOptions {
  props: {
    modelValue?: boolean
    lockScroll?: boolean
    closeOnPressEscape?: boolean
    closeOnClickModal?: boolean
  }
  emit: (event: any, ...args: any[]) => void
  onOpen: () => void
  onClose: () => void
}

export function useGlassOverlay(options: UseGlassOverlayOptions): {
  visible: Ref<boolean>
  close: () => void
  onOverlayClick: () => void
} {
  const { props } = options
  const visible = useGlassModel<boolean>(props, options.emit, false)
  const bodyTarget = computed<HTMLElement | undefined>(() =>
    typeof document !== 'undefined' ? document.body : undefined,
  )
  const scrollLocked = useScrollLock(bodyTarget)
  const { isTopmost } = useOverlayStack(Symbol('glass-overlay'), visible)

  watch(
    visible,
    (next, prev) => {
      scrollLocked.value = next && (props.lockScroll ?? true)
      if (next && !prev) options.onOpen()
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    scrollLocked.value = false
  })

  function close() {
    visible.value = false
    options.onClose()
  }

  function onOverlayClick() {
    if (props.closeOnClickModal ?? true) close()
  }

  useEventListener(
    () => (typeof document !== 'undefined' ? document : undefined),
    'keydown',
    (event: KeyboardEvent) => {
      if (
        visible.value &&
        (props.closeOnPressEscape ?? true) &&
        event.key === 'Escape' &&
        !event.isComposing &&
        isTopmost()
      ) {
        close()
      }
    },
  )

  return { visible, close, onOverlayClick }
}
