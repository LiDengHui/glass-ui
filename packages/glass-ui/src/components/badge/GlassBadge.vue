<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { GLASS_TYPE_COLORS } from '../button/types'
import type { GlassBadgeProps } from './types'

const props = withDefaults(defineProps<GlassBadgeProps>(), {
  value: undefined,
  max: 99,
  isDot: false,
  hidden: false,
  type: 'danger',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)

const badgeStyle = computed(() =>
  accent.value ? (accentStyle.value as Record<string, string>) : { '--glass-accent': GLASS_TYPE_COLORS[props.type] },
)

const displayValue = computed(() => {
  if (props.isDot || props.value === undefined || props.value === '') return ''
  if (typeof props.value === 'number' && props.value > props.max) return `${props.max}+`
  return String(props.value)
})

const showBadge = computed(() => !props.hidden && (props.isDot || displayValue.value !== ''))
</script>

<template>
  <span class="gu-badge" :class="[themeClass, sizeClass]">
    <slot />
    <sup
      v-if="showBadge"
      class="gu-badge__content"
      :class="{ 'is-dot': isDot, 'is-standalone': !$slots.default }"
      :style="badgeStyle"
    >
      {{ displayValue }}
    </sup>
  </span>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: fit-content;
}

.gu-badge__content {
  position: absolute;
  top: 0;
  right: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: calc(var(--glass-font-size) * 1.35);
  height: calc(var(--glass-font-size) * 1.35);
  padding: 0 var(--glass-space-xs);
  border-radius: var(--glass-radius-pill);
  background: var(--glass-accent);
  color: var(--glass-color-on-accent);
  @include mix.glass-caption-strong;
  white-space: nowrap;
  transform: translate(50%, -50%);

  &.is-dot {
    min-width: 0;
    width: calc(var(--glass-font-size) * 0.55);
    height: calc(var(--glass-font-size) * 0.55);
    padding: 0;
  }

  &.is-standalone {
    position: static;
    transform: none;
  }
}
</style>
