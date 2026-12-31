<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassLoadingProps } from './types'

const props = withDefaults(defineProps<GlassLoadingProps>(), {
  loading: true,
  text: undefined,
  fullscreen: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const loadingText = computed(() => props.text ?? t('common.loading'))
</script>

<template>
  <Transition name="gu-loading-fade">
    <div
      v-if="loading"
      class="gu-loading"
      :class="[themeClass, sizeClass, { 'is-fullscreen': fullscreen }]"
      :style="accentStyle"
      role="status"
      aria-live="polite"
    >
      <GlassIcon class="gu-loading__spinner" icon="ep:loading" spin />
      <span v-if="loadingText" class="gu-loading__text">{{ loadingText }}</span>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-loading {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  gap: var(--glass-gap);
  padding: var(--glass-space-sm) var(--glass-padding-x);
  border-radius: var(--glass-radius);
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);

  &.is-fullscreen {
    position: fixed;
    inset: 0;
    z-index: var(--glass-z-dialog);
    flex-direction: column;
    justify-content: center;
    padding: 0;
    border: none;
    border-radius: 0;
    background: var(--glass-overlay-bg);
    box-shadow: none;
    backdrop-filter: blur(var(--glass-overlay-blur));
    -webkit-backdrop-filter: blur(var(--glass-overlay-blur));
  }
}

.gu-loading__spinner {
  color: var(--glass-accent);
  font-size: calc(var(--glass-control-height) * 0.55);
}

.gu-loading__text {
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-loading-fade-enter-active,
.gu-loading-fade-leave-active {
  transition: opacity var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-loading-fade-enter-from,
.gu-loading-fade-leave-to {
  opacity: 0;
}
</style>
