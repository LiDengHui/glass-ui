<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassCardProps } from './types'

const props = withDefaults(defineProps<GlassCardProps>(), {
  header: '',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  shadow: 'always',
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
</script>

<template>
  <div
    class="gu-card"
    :class="[themeClass, sizeClass, `is-shadow-${shadow}`]"
    :style="accentStyle"
  >
    <div v-if="header || $slots.header" class="gu-card__header">
      <slot name="header">
        <span class="gu-card__title">{{ header }}</span>
      </slot>
    </div>
    <div class="gu-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="gu-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-card {
  @include mix.glass-surface;

  border-radius: calc(var(--glass-radius) * var(--glass-card-radius-ratio));
  overflow: hidden;
  width: var(--glass-card-width);
  max-width: 100%;
  font-size: var(--glass-font-size);

  &.is-shadow-never {
    box-shadow: inset 0 var(--glass-border-width) 0 var(--glass-inset-top);
  }

  &.is-shadow-hover {
    box-shadow: inset 0 var(--glass-border-width) 0 var(--glass-inset-top);
    transition: box-shadow var(--glass-motion-normal) var(--glass-ease-standard), transform var(--glass-motion-normal) var(--glass-ease-standard);

    &:hover {
      box-shadow: var(--glass-shadow-hover), inset 0 var(--glass-border-width) 0 var(--glass-inset-top);
      transform: translateY(calc(-1 * var(--glass-space-xs) * 0.5));
    }
  }
}

.gu-card__header {
  display: flex;
  align-items: center;
  padding: calc(var(--glass-padding-x) * var(--glass-card-header-pad-y)) calc(var(--glass-padding-x) * var(--glass-card-pad-x));
  border-bottom: var(--glass-border-width) solid var(--glass-border-color);

  .gu-card__title {
    display: flex;
    align-items: center;
    gap: var(--glass-gap);
    font-weight: 600;
    font-size: calc(var(--glass-font-size) * var(--glass-title-font-ratio));

    &::before {
      content: '';
      width: var(--glass-space-xs);
      height: 1em;
      border-radius: var(--glass-border-width);
      background: var(--glass-accent);
    }
  }
}

.gu-card__body {
  padding: calc(var(--glass-padding-x) * var(--glass-card-pad-x));
  line-height: var(--glass-leading-body);
  color: var(--glass-text-color);
}

.gu-card__footer {
  padding: calc(var(--glass-padding-x) * var(--glass-card-footer-pad-y)) calc(var(--glass-padding-x) * var(--glass-card-pad-x));
  border-top: var(--glass-border-width) solid var(--glass-border-color);
}
</style>
