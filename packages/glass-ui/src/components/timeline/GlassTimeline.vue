<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassTimelineProps } from './types'

const props = withDefaults(defineProps<GlassTimelineProps>(), {
  reverse: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
</script>

<template>
  <div
    class="gu-timeline"
    :class="[themeClass, sizeClass, { 'is-reverse': reverse }]"
    :style="accentStyle"
    role="list"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gu-timeline {
  display: flex;
  flex-direction: column;
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);

  &.is-reverse {
    flex-direction: column-reverse;
  }
}
</style>
