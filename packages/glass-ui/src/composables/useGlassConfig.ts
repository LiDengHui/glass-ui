import { computed, inject, provide, type ComputedRef, type InjectionKey, type CSSProperties } from 'vue'
import type { ComponentSize, GlassTheme } from '../types'

export interface GlassGlobalConfig {
  theme: ComputedRef<GlassTheme>
  size: ComputedRef<ComponentSize>
  color: ComputedRef<string | undefined>
}

export const GlassConfigKey: InjectionKey<GlassGlobalConfig> = Symbol('glass-ui-config')

export function provideGlassConfig(config: GlassGlobalConfig) {
  provide(GlassConfigKey, config)
}

export function useGlassConfig(props: {
  glassTheme?: GlassTheme
  size?: ComponentSize
  color?: string
}) {
  const globalConfig = inject(GlassConfigKey, null)

  const theme = computed<GlassTheme>(() => props.glassTheme ?? globalConfig?.theme.value ?? 'light')
  const size = computed<ComponentSize>(() => props.size ?? globalConfig?.size.value ?? 'default')
  const accent = computed<string | undefined>(() => props.color ?? globalConfig?.color.value)

  const themeClass = computed(() => (theme.value === 'dark' ? 'glass-theme-dark' : 'glass-theme-light'))
  const sizeClass = computed(() => `glass-size-${size.value}`)
  const localThemeClass = computed(() =>
    props.glassTheme ? (props.glassTheme === 'dark' ? 'glass-theme-dark' : 'glass-theme-light') : '',
  )
  const localSizeClass = computed(() => (props.size ? `glass-size-${props.size}` : ''))
  const accentStyle = computed<CSSProperties>(() =>
    accent.value ? ({ '--glass-accent': accent.value } as CSSProperties) : {},
  )

  return { theme, size, accent, themeClass, sizeClass, localThemeClass, localSizeClass, accentStyle }
}
