<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassDividerProps } from './types'

const props = withDefaults(defineProps<GlassDividerProps>(), {
  direction: 'horizontal',
  contentPosition: 'center',
  borderStyle: 'solid',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
</script>

<template>
  <div
    class="gu-divider"
    :class="[themeClass, sizeClass, `is-${direction}`, `is-${contentPosition}`, `is-${borderStyle}`]"
    :style="accentStyle"
    role="separator"
    :aria-orientation="direction === 'vertical' ? 'vertical' : 'horizontal'"
  >
    <span v-if="direction === 'horizontal' && $slots.default" class="gu-divider__text">
      <slot />
    </span>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-divider {
  @include mix.glass-caption-solid;

  &.is-dashed {
    --glass-border-style: dashed;
  }

  &.is-dotted {
    --glass-border-style: dotted;
  }

  &.is-horizontal {
    display: flex;
    align-items: center;
    margin: var(--glass-space-md) 0;

    &::before,
    &::after {
      content: '';
      flex: 1;
      border-top: var(--glass-border-width) var(--glass-border-style, solid) var(--glass-divider-color);
    }

    &.is-left::before {
      flex: 0 0 12%;
    }

    &.is-right::after {
      flex: 0 0 12%;
    }
  }

  &.is-vertical {
    display: inline-block;
    height: 1em;
    margin: 0 var(--glass-gap);
    border-left: var(--glass-border-width) var(--glass-border-style, solid) var(--glass-divider-color);
    vertical-align: middle;
  }
}

.gu-divider__text {
  padding: 0 var(--glass-gap);
  white-space: nowrap;
}
</style>
