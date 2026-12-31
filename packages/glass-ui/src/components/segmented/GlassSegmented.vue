<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import type { GlassSegmentedEmits, GlassSegmentedOption, GlassSegmentedProps } from './types'

const props = withDefaults(defineProps<GlassSegmentedProps>(), {
  modelValue: '',
  options: () => [],
  block: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassSegmentedEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const model = useGlassModel<string | number>(props, emit, '')

function select(option: GlassSegmentedOption) {
  if (option.disabled || option.value === model.value) return
  model.value = option.value
  emit('change', option.value)
}
</script>

<template>
  <div
    class="gu-segmented"
    :class="[themeClass, sizeClass, { 'is-block': block }]"
    :style="accentStyle"
    role="radiogroup"
    :aria-label="t('segmented.label')"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      class="gu-segmented__item"
      :class="{ 'is-active': option.value === model, 'is-disabled': option.disabled }"
      :aria-checked="option.value === model"
      :disabled="option.disabled"
      @click="select(option)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-segmented {
  @include mix.glass-tab-list(calc(var(--glass-radius) * var(--glass-segment-radius-ratio)));

  font-size: var(--glass-font-size);

  &.is-block {
    display: flex;
    width: 100%;
  }
}

.gu-segmented__item {
  @include mix.glass-tab-item;

  flex: 1;
  border: none;
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  background: transparent;
  line-height: var(--glass-leading-solid);
  white-space: nowrap;

  &:hover:not(.is-active):not(.is-disabled) {
    color: var(--glass-text-color);
    background: var(--glass-bg-surface-hover);
  }

  &.is-active {
    @include mix.glass-tab-active;

    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
  }
}
</style>
