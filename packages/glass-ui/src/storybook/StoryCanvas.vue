<script setup lang="ts">
import GlassConfigProvider from '../components/config-provider/GlassConfigProvider.vue'
import type { GlassTheme } from '../types'

withDefaults(defineProps<{ glassTheme?: GlassTheme }>(), {
  glassTheme: 'light',
})
</script>

<template>
  <GlassConfigProvider :theme="glassTheme">
    <div class="story-canvas" :class="`is-${glassTheme}-canvas`">
      <slot />
    </div>
  </GlassConfigProvider>
</template>

<style lang="scss" scoped>
.story-canvas {
  min-height: 380px;
  padding: 48px;
  position: relative;
  isolation: isolate;
}

.story-canvas::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -2;
}

// 细网格纹理层：让 backdrop-filter 的磨砂模糊在画布上肉眼可见
.story-canvas::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(90, 110, 170, 0.18) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(90, 110, 170, 0.18) 1px, transparent 1px);
  background-size: 24px 24px;
}

.is-light-canvas::before {
  background:
    radial-gradient(circle at 15% 25%, rgba(77, 124, 255, 0.55), transparent 38%),
    radial-gradient(circle at 85% 20%, rgba(236, 72, 153, 0.48), transparent 38%),
    radial-gradient(circle at 55% 85%, rgba(6, 182, 212, 0.52), transparent 42%),
    radial-gradient(circle at 90% 85%, rgba(249, 115, 22, 0.4), transparent 32%),
    #eef2ff;
}

.is-dark-canvas::before {
  background:
    radial-gradient(circle at 18% 28%, rgba(64, 116, 255, 0.55), transparent 40%),
    radial-gradient(circle at 82% 22%, rgba(168, 85, 247, 0.52), transparent 38%),
    radial-gradient(circle at 48% 85%, rgba(16, 185, 129, 0.45), transparent 40%),
    radial-gradient(circle at 88% 80%, rgba(249, 115, 22, 0.45), transparent 34%),
    #0b1022;
}
</style>
