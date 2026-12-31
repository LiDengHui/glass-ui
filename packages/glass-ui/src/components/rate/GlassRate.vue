<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassRateEmits, GlassRateProps } from './types'

const props = withDefaults(defineProps<GlassRateProps>(), {
  modelValue: 0,
  max: 5,
  allowHalf: false,
  disabled: false,
  showScore: false,
  clearable: false,
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassRateEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { isDisabled, labelledBy, validate } = useGlassFormControl(props)
const model = useGlassModel<number>(props, emit, 0)
const hover = ref(0)

const display = computed(() => (hover.value > 0 ? hover.value : model.value))
const stars = computed(() => Array.from({ length: props.max }, (_, index) => index + 1))

function starClass(index: number) {
  if (display.value >= index) return 'is-active'
  if (props.allowHalf && display.value >= index - 0.5) return 'is-half'
  return ''
}

function selectStar(index: number, event: MouseEvent) {
  if (isDisabled.value) return
  let next = index
  if (props.allowHalf) {
    const target = event.currentTarget as HTMLElement
    const rect = target.getBoundingClientRect()
    if (event.clientX - rect.left < rect.width / 2) next = index - 0.5
  }
  if (props.clearable && next === model.value) next = 0
  model.value = next
  emit('change', next)
  validate()
}
</script>

<template>
  <div
    class="gu-rate"
    :class="[themeClass, sizeClass, { 'is-disabled': isDisabled }]"
    :style="accentStyle"
    role="radiogroup"
    :aria-label="t('rate.label')"
    :aria-labelledby="labelledBy"
    @mouseleave="hover = 0"
  >
    <button
      v-for="index in stars"
      :key="index"
      type="button"
      class="gu-rate__item"
      :class="starClass(index)"
      role="radio"
      :aria-checked="model >= index"
      :aria-label="t('rate.star', { index })"
      :disabled="isDisabled"
      @mouseenter="hover = index"
      @click="selectStar(index, $event)"
    >
      <GlassIcon icon="ep:star-filled" />
    </button>
    <span v-if="showScore" class="gu-rate__score">{{ display }}</span>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-rate {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  font-size: var(--glass-font-size);

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-rate__item {
  padding: 0;
  border: none;
  background: transparent;
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-rate-scale));
  line-height: var(--glass-leading-solid);
  cursor: pointer;
  transition: color var(--glass-motion-fast) var(--glass-ease-standard), transform var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover {
    transform: scale(1.12);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-active {
    color: var(--glass-accent);
  }

  &.is-half .gu-icon {
    background: linear-gradient(90deg, var(--glass-accent) 50%, var(--glass-text-secondary) 50%);
  }
}

.gu-rate__score {
  margin-left: var(--glass-space-xs);
  @include mix.glass-numeric-caption;
}
</style>
