import { ref, type Ref } from 'vue'
import { onClickOutside, useEventListener } from '@vueuse/core'
import { computeFixedPosition, type GlassPlacement } from '../utils/position'

export function useGlassPopperPosition(
  triggerRef: Ref<HTMLElement | null | undefined>,
  getPlacement: () => GlassPlacement,
  initialTransform = 'translate(-50%, 0)',
  getGap?: () => number,
) {
  const position = ref({ top: 0, left: 0, transform: initialTransform })

  function updatePosition() {
    const el = triggerRef.value
    if (!el) return
    position.value = computeFixedPosition(el.getBoundingClientRect(), getPlacement(), getGap?.())
  }

  return { position, updatePosition }
}

export interface UseGlassPopperOptions {
  triggerRef: Ref<HTMLElement | null | undefined>
  panelRef?: Ref<HTMLElement | null | undefined>
  visible: Ref<boolean>
  updatePosition: () => void
  onClose: () => void
  outsideClick?: boolean
  escape?: boolean
}

export function useGlassPopper(options: UseGlassPopperOptions) {
  if (options.outsideClick !== false) {
    const ignore = options.panelRef ? [options.panelRef] : undefined
    onClickOutside(
      options.triggerRef,
      () => {
        if (options.visible.value) options.onClose()
      },
      ignore ? { ignore } : undefined,
    )
  }

  useEventListener(
    () => (typeof window !== 'undefined' ? window : undefined),
    'scroll',
    () => {
      if (options.visible.value) options.updatePosition()
    },
    { capture: true, passive: true },
  )

  useEventListener(
    () => (typeof window !== 'undefined' ? window : undefined),
    'resize',
    () => {
      if (options.visible.value) options.updatePosition()
    },
  )

  if (options.escape !== false) {
    useEventListener(
      () => (typeof document !== 'undefined' ? document : undefined),
      'keydown',
      (event: KeyboardEvent) => {
        if (options.visible.value && event.key === 'Escape' && !event.isComposing) options.onClose()
      },
    )
  }
}
