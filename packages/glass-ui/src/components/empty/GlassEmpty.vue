<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassEmptyProps } from './types'

const props = withDefaults(defineProps<GlassEmptyProps>(), {
  description: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const descriptionText = computed(() => props.description ?? t('common.empty'))
</script>

<template>
  <div class="gu-empty" :class="[themeClass, sizeClass]" :style="accentStyle">
    <div class="gu-empty__image" aria-hidden="true">
      <slot name="image">
        <GlassIcon icon="ep:box" />
      </slot>
    </div>
    <p class="gu-empty__description">{{ descriptionText }}</p>
    <div v-if="$slots.default" class="gu-empty__extra">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.gu-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--glass-gap);
  padding: var(--glass-space-xl) var(--glass-space-lg);
  color: var(--glass-text-secondary);
  font-size: var(--glass-font-size);
  text-align: center;
}

.gu-empty__image {
  display: inline-flex;
  color: var(--glass-text-secondary);
  opacity: 0.6;
  font-size: calc(var(--glass-control-height) * 2.4);
}

.gu-empty__description {
  margin: 0;
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  line-height: var(--glass-leading-body);
}

.gu-empty__extra {
  margin-top: var(--glass-space-xs);
}
</style>
