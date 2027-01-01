import { computed, type CSSProperties } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassIconProps } from './types'
import { resolveGlassIcon } from './registry'

export function useGlassIcon(props: GlassIconProps) {
  const { localThemeClass, localSizeClass, size } = useGlassConfig(props)

  const maskUrl = computed(() => resolveGlassIcon(props.icon ?? ''))

  const iconStyle = computed<CSSProperties>(() => {
    const style: Record<string, string> = {}
    if (props.color) style.color = props.color
    if (maskUrl.value) style['--glass-icon-mask'] = maskUrl.value
    return style as CSSProperties
  })

  return { localThemeClass, localSizeClass, size, maskUrl, iconStyle }
}
