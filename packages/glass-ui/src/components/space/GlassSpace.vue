<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassSpaceProps } from './types'

const props = withDefaults(defineProps<GlassSpaceProps>(), {
  direction: 'horizontal',
  wrap: false,
  justify: 'start',
  align: 'center',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, size } = useGlassConfig(props)

const gapVar = computed(() => {
  if (size.value === 'small') return 'var(--glass-space-xs)'
  if (size.value === 'large') return 'var(--glass-space-md)'
  return 'var(--glass-space-sm)'
})

const spaceStyle = computed(() => ({
  ...(accentStyle.value as Record<string, string>),
  gap: gapVar.value,
}))
</script>

<template>
  <div
    class="gu-space"
    :class="[
      themeClass,
      sizeClass,
      `is-${direction}`,
      `is-justify-${justify}`,
      `is-align-${align}`,
      { 'is-wrap': wrap },
    ]"
    :style="spaceStyle"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gu-space {
  display: inline-flex;

  &.is-horizontal {
    flex-direction: row;
  }

  &.is-vertical {
    flex-direction: column;
  }

  &.is-wrap {
    flex-wrap: wrap;
  }

  &.is-justify-start {
    justify-content: flex-start;
  }

  &.is-justify-center {
    justify-content: center;
  }

  &.is-justify-end {
    justify-content: flex-end;
  }

  &.is-justify-between {
    justify-content: space-between;
  }

  &.is-align-start {
    align-items: flex-start;
  }

  &.is-align-center {
    align-items: center;
  }

  &.is-align-end {
    align-items: flex-end;
  }

  &.is-align-stretch {
    align-items: stretch;
  }
}
</style>
