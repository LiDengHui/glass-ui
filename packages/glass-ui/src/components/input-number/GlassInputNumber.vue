<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassInputNumberEmits, GlassInputNumberProps } from './types'

const props = withDefaults(defineProps<GlassInputNumberProps>(), {
  modelValue: 0,
  min: undefined,
  max: undefined,
  step: 1,
  precision: undefined,
  disabled: false,
  controls: true,
  placeholder: '',
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassInputNumberEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { formItem, isDisabled, labelledBy, validate } = useGlassFormControl(props)
const model = useGlassModel<number>(props, emit, 0)

function format(value: number): string {
  if (!Number.isFinite(value)) return ''
  return props.precision !== undefined ? value.toFixed(props.precision) : String(value)
}

function normalize(value: number): number {
  let next = value
  if (props.min !== undefined) next = Math.max(props.min, next)
  if (props.max !== undefined) next = Math.min(props.max, next)
  if (props.precision !== undefined) next = Number(next.toFixed(props.precision))
  return next
}

const text = ref(format(model.value))
watch(model, (value) => {
  if (Number(text.value) !== value) text.value = format(value)
})

const atMin = computed(() => props.min !== undefined && model.value <= props.min)
const atMax = computed(() => props.max !== undefined && model.value >= props.max)

function commit(value: number) {
  const next = normalize(value)
  model.value = next
  text.value = format(next)
  emit('change', next)
  validate('change')
}

function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  text.value = raw
  if (raw.trim() === '') return
  const parsed = Number(raw)
  if (Number.isFinite(parsed)) model.value = parsed
}

function onBlur(event: FocusEvent) {
  const raw = text.value.trim()
  if (raw === '') {
    text.value = format(model.value)
  } else {
    const parsed = Number(raw)
    commit(Number.isFinite(parsed) ? parsed : model.value)
  }
  emit('blur', event)
  validate('blur')
}

function stepBy(direction: 1 | -1) {
  if (isDisabled.value) return
  const raw = Number(text.value)
  const current = Number.isFinite(raw) ? raw : model.value
  commit(current + direction * props.step)
}
</script>

<template>
  <div
    class="gu-input-number"
    :class="[themeClass, sizeClass, { 'is-disabled': isDisabled }]"
    :style="accentStyle"
  >
    <button
      v-if="controls"
      type="button"
      class="gu-input-number__btn"
      :disabled="isDisabled || atMin"
      :aria-label="t('inputNumber.decrease')"
      @click="stepBy(-1)"
    >
      <GlassIcon icon="ep:minus" />
    </button>
    <input
      class="gu-input-number__input"
      type="text"
      inputmode="decimal"
      :id="formItem?.inputId"
      :aria-label="t('inputNumber.label')"
      :aria-labelledby="labelledBy"
      :value="text"
      :disabled="isDisabled"
      :placeholder="placeholder"
      @input="onInput"
      @blur="onBlur"
      @focus="emit('focus', $event)"
    />
    <button
      v-if="controls"
      type="button"
      class="gu-input-number__btn"
      :disabled="isDisabled || atMax"
      :aria-label="t('inputNumber.increase')"
      @click="stepBy(1)"
    >
      <GlassIcon icon="ep:plus" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-input-number {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  width: var(--glass-input-width);
  max-width: 100%;
  height: var(--glass-control-height);
  padding: 0 var(--glass-space-xs);
  border-radius: var(--glass-radius);
  font-size: var(--glass-font-size);
  transition: border-color var(--glass-motion-normal) var(--glass-ease-standard), box-shadow var(--glass-motion-normal) var(--glass-ease-standard);

  @include mix.glass-field-focus-state;
}

.gu-input-number__input {
  @include mix.glass-native-input;

  text-align: center;
}

.gu-input-number__btn {
  @include mix.glass-icon-button(var(--glass-font-lg), false);

  flex-shrink: 0;
  width: calc(var(--glass-control-height) * 0.8);
  height: calc(var(--glass-control-height) * 0.8);
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));

  @include mix.glass-hover-tint;

  &:disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
