<script setup lang="ts">
import { ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassAvatarProps } from './types'

const props = withDefaults(defineProps<GlassAvatarProps>(), {
  src: undefined,
  alt: 'avatar',
  shape: 'circle',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const failed = ref(false)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <span class="gu-avatar" :class="[themeClass, sizeClass, `is-${shape}`]" :style="accentStyle">
    <img v-if="src && !failed" :src="src" :alt="alt" @error="failed = true" />
    <slot v-else />
  </span>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: calc(var(--glass-control-height) * var(--glass-avatar-size-ratio));
  height: calc(var(--glass-control-height) * var(--glass-avatar-size-ratio));
  overflow: hidden;
  @include mix.glass-circle-surface;
  @include mix.glass-caption-strong;

  &.is-square {
    border-radius: var(--glass-radius);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
