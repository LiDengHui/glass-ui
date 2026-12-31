import { computed, type CSSProperties } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { ICON_MASKS } from '../../icons/data'
import type { GlassIconProps } from './types'

export function useGlassIcon(props: GlassIconProps) {
  const { localThemeClass, localSizeClass, size } = useGlassConfig(props)

  const maskUrl = computed(() => {
    const icon = props.icon ?? ''
    const key = icon.includes(':') ? icon : `ep:${icon}`
    return ICON_MASKS[key] ?? ''
  })

  const iconStyle = computed<CSSProperties>(() => {
    const style: Record<string, string> = {}
    if (props.color) style.color = props.color
    if (maskUrl.value) style['--glass-icon-mask'] = maskUrl.value
    return style as CSSProperties
  })

  return { localThemeClass, localSizeClass, size, maskUrl, iconStyle }
}
