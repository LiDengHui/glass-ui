<script setup vapor lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { resolveTypeAccentStyle } from '../../theme/semantic'
import { useI18n } from '../../i18n'
import GlassIconVapor from '../icon/GlassIconVapor.vue'
import type { GlassTagEmits, GlassTagProps } from './types'

const props = withDefaults(defineProps<GlassTagProps>(), {
  type: 'primary',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  round: false,
  closable: false,
})

const emit = defineEmits<GlassTagEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()

const tagStyle = computed(() =>
  resolveTypeAccentStyle(accent.value, accentStyle.value as Record<string, string>, props.type),
)
</script>

<template>
  <span
    class="gu-tag"
    :class="[themeClass, sizeClass, { 'is-round': round }]"
    :style="tagStyle"
  >
    <slot />
    <button
      v-if="closable"
      type="button"
      class="gu-tag__close"
      :aria-label="t('tag.close')"
      @click.stop="emit('close', $event)"
    >
      <GlassIconVapor icon="ep:close" />
    </button>
  </span>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tag {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  gap: var(--glass-gap);
  height: calc(var(--glass-control-height) * var(--glass-tag-height-ratio));
  padding: 0 calc(var(--glass-padding-x) * var(--glass-tag-pad-ratio));
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  font-weight: 500;
  color: color-mix(in srgb, var(--glass-accent) var(--glass-accent-text-mix), var(--glass-text-color));
  @include mix.glass-accent-fill;

  &.is-round {
    border-radius: var(--glass-radius-pill);
  }
}

.gu-tag__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--glass-space-lg);
  height: var(--glass-space-lg);
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: var(--glass-font-sm);
  line-height: var(--glass-leading-solid);
  cursor: pointer;

  &:hover {
    color: var(--glass-accent);
  }
}
</style>
