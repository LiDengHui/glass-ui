import { inject, type ComputedRef, type InjectionKey } from 'vue'

export interface GlassCarouselItemContext {
  id: string
  label?: string
}

export interface GlassCarouselContext {
  activeIndex: ComputedRef<number>
  itemCount: ComputedRef<number>
  register: (item: GlassCarouselItemContext) => void
  unregister: (id: string) => void
}

export const GlassCarouselKey: InjectionKey<GlassCarouselContext> = Symbol('glass-carousel')

export function useGlassCarousel() {
  return inject(GlassCarouselKey, null)
}
