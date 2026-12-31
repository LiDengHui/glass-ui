<script setup vapor lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { resolveTypeAccentStyle } from '../../theme/semantic'
import GlassIconVapor from '../icon/GlassIconVapor.vue'
import type { GlassButtonProps } from './types'

const props = withDefaults(defineProps<GlassButtonProps>(), {
  type: 'primary',
  icon: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  disabled: false,
  loading: false,
  round: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)

const buttonStyle = computed(() =>
  resolveTypeAccentStyle(accent.value, accentStyle.value as Record<string, string>, props.type),
)

function onClick(event: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', event)
}
</script>

<template>
  <button
    type="button"
    class="gu-button"
    :class="[
      themeClass,
      sizeClass,
      `is-${type}`,
      {
        'is-round': round,
        'is-disabled': disabled || loading,
        'is-loading': loading,
        'has-leading': Boolean(icon) || loading,
      },
    ]"
    :style="buttonStyle"
    :disabled="disabled"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="loading" class="gu-button__spinner" aria-hidden="true"></span>
    <GlassIconVapor v-else-if="icon" class="gu-button__icon" :icon="icon" />
    <span class="gu-button__content">
      <slot />
    </span>
  </button>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-button {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--glass-gap);
  @include mix.glass-control-box;
  font-weight: 500;
  line-height: var(--glass-leading-solid);
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: transform var(--glass-motion-fast) var(--glass-ease-standard), box-shadow var(--glass-motion-normal) var(--glass-ease-standard), background-color var(--glass-motion-normal) var(--glass-ease-standard);
  background-image: linear-gradient(
    0deg,
    color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent),
    color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent)
  );
  border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));

  &:hover:not(.is-disabled) {
    transform: translateY(calc(-1 * var(--glass-border-width)));
    background-image: linear-gradient(
      0deg,
      color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), transparent),
      color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), transparent)
    );
  }

  &:active:not(.is-disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-round {
    border-radius: var(--glass-radius-pill);
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-button__spinner {
  width: 1em;
  height: 1em;
  border: calc(var(--glass-border-width) * 2) solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: gu-spin var(--glass-motion-spin) linear infinite;
}

.gu-button__content {
  display: inline-flex;
  align-items: center;
}

.gu-button.has-leading:has(> .gu-button__content:not(:empty)) {
  padding-right: calc(var(--glass-padding-x) + 1em + var(--glass-gap));
  padding-left: calc(var(--glass-padding-x) + 1em + var(--glass-gap));

  .gu-button__icon,
  .gu-button__spinner {
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--glass-padding-x);
    margin-block: auto;
  }
}

.gu-button__icon {
  flex-shrink: 0;
}

@keyframes gu-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
