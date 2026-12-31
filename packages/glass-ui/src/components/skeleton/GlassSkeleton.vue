<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import type { GlassSkeletonProps } from './types'

const props = withDefaults(defineProps<GlassSkeletonProps>(), {
  rows: 3,
  animated: true,
  avatar: false,
  title: false,
  loading: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)

function lineStyle(index: number) {
  return index === props.rows && props.rows > 1 ? { width: '62%' } : undefined
}
</script>

<template>
  <div
    v-if="loading"
    class="gu-skeleton"
    :class="[themeClass, sizeClass, { 'is-animated': animated }]"
    :style="accentStyle"
    aria-busy="true"
  >
    <div v-if="avatar" class="gu-skeleton__avatar"></div>
    <div class="gu-skeleton__body">
      <div v-if="title" class="gu-skeleton__title"></div>
      <div
        v-for="n in rows"
        :key="n"
        class="gu-skeleton__line"
        :style="lineStyle(n)"
      ></div>
    </div>
  </div>
  <slot v-else />
</template>

<style lang="scss" scoped>
.gu-skeleton {
  display: flex;
  gap: var(--glass-space-md);
  width: 100%;
  font-size: var(--glass-font-size);
}

.gu-skeleton__avatar {
  flex-shrink: 0;
  width: calc(var(--glass-control-height) * 1.5);
  height: calc(var(--glass-control-height) * 1.5);
  border-radius: 50%;
  background: var(--glass-bg-surface-strong);
}

.gu-skeleton__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: calc(var(--glass-space-sm) * var(--glass-skeleton-line-gap-ratio));
  min-width: 0;
}

.gu-skeleton__title {
  width: 42%;
  height: calc(var(--glass-font-size) * var(--glass-skeleton-line-ratio) * 1.25);
  border-radius: var(--glass-radius-sm);
  background: var(--glass-bg-surface-strong);
}

.gu-skeleton__line {
  width: 100%;
  height: calc(var(--glass-font-size) * var(--glass-skeleton-line-ratio));
  border-radius: var(--glass-radius-sm);
  background: var(--glass-bg-surface-strong);
}

.is-animated {
  .gu-skeleton__avatar,
  .gu-skeleton__title,
  .gu-skeleton__line {
    background-image: linear-gradient(
      90deg,
      var(--glass-bg-surface) 25%,
      var(--glass-bg-surface-hover) 37%,
      var(--glass-bg-surface) 63%
    );
    background-size: 400% 100%;
    animation: gu-skeleton-wave calc(var(--glass-motion-spin) * 1.5) var(--glass-ease-standard) infinite;
  }
}

@keyframes gu-skeleton-wave {
  0% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0 50%;
  }
}
</style>
