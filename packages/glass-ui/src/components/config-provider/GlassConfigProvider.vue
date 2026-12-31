<script setup lang="ts">
import { computed, inject, watch } from 'vue'
import { GlassConfigKey, provideGlassConfig } from '../../composables/useGlassConfig'
import { ensureLocaleLoaded, provideI18nLocale, useI18n } from '../../i18n'
import type { GlassConfigProviderProps } from './types'

const props = withDefaults(defineProps<GlassConfigProviderProps>(), {
  theme: undefined,
  size: undefined,
  color: undefined,
  locale: undefined,
})

const parentConfig = inject(GlassConfigKey, null)
const mergedTheme = computed(() => props.theme ?? parentConfig?.theme.value ?? 'light')
const mergedSize = computed(() => props.size ?? parentConfig?.size.value ?? 'default')
const mergedColor = computed(() => props.color ?? parentConfig?.color.value)

provideGlassConfig({
  theme: mergedTheme,
  size: mergedSize,
  color: mergedColor,
})

const parentLocale = useI18n().locale
const currentLocale = computed(() => props.locale ?? parentLocale.value)
watch(currentLocale, (next) => ensureLocaleLoaded(next), { immediate: true })
provideI18nLocale(currentLocale)

const rootClass = computed(() => [
  mergedTheme.value === 'dark' ? 'glass-theme-dark' : 'glass-theme-light',
  `glass-size-${mergedSize.value}`,
])

const rootStyle = computed(() =>
  mergedColor.value ? ({ '--glass-accent': mergedColor.value } as Record<string, string>) : undefined,
)
</script>

<template>
  <div class="glass-config-provider" :class="rootClass" :style="rootStyle">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.glass-config-provider {
  display: block;
  color: var(--glass-text-color);
}
</style>
