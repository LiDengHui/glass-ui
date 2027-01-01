<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import type { GlassSliderEmits, GlassSliderProps } from './types'

const props = withDefaults(defineProps<GlassSliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  disabled: false,
  validateEvent: true,
})

const emit = defineEmits<GlassSliderEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { isDisabled, labelledBy, validate } = useGlassFormControl(props)

const trackRef = useTemplateRef<HTMLElement>('trackRef')
const dragging = ref(false)
const value = useGlassModel<number>(props, emit, 0)
let valueAtDragStart = 0

const percent = computed(() => {
  const raw = ((value.value - props.min) / (props.max - props.min)) * 100
  return Math.min(100, Math.max(0, raw))
})

const stepDecimals = computed(() => {
  const text = String(props.step)
  const idx = text.indexOf('.')
  return idx >= 0 ? text.length - idx - 1 : 0
})

function valueFromClientX(clientX: number) {
  const track = trackRef.value
  if (!track) return props.min
  const rect = track.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  const raw = props.min + ratio * (props.max - props.min)
  const stepped = Math.round(raw / props.step) * props.step
  const clamped = Math.min(props.max, Math.max(props.min, stepped))
  return Number(clamped.toFixed(stepDecimals.value))
}

function startDrag(event: PointerEvent) {
  if (isDisabled.value || event.button !== 0) return
  event.preventDefault()
  dragging.value = true
  valueAtDragStart = value.value
  value.value = valueFromClientX(event.clientX)
}

function endDrag() {
  if (!dragging.value) return
  dragging.value = false
  if (value.value !== valueAtDragStart) {
    emit('change', value.value)
    validate()
  }
}

useEventListener(() => (typeof window !== 'undefined' ? window : undefined), 'pointermove', (event: PointerEvent) => {
  if (!dragging.value) return
  value.value = valueFromClientX(event.clientX)
})

useEventListener(() => (typeof window !== 'undefined' ? window : undefined), 'pointerup', endDrag)
useEventListener(() => (typeof window !== 'undefined' ? window : undefined), 'pointercancel', endDrag)

function commitValue(next: number) {
  const clamped = Math.min(props.max, Math.max(props.min, next))
  const rounded = Number(clamped.toFixed(stepDecimals.value))
  value.value = rounded
  emit('change', rounded)
  validate()
}

function onKeydown(event: KeyboardEvent) {
  if (isDisabled.value) return
  const { step, min, max } = props
  let next: number | null = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = value.value + step
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = value.value - step
  else if (event.key === 'PageUp') next = value.value + step * 10
  else if (event.key === 'PageDown') next = value.value - step * 10
  else if (event.key === 'Home') next = min
  else if (event.key === 'End') next = max
  if (next === null) return
  event.preventDefault()
  commitValue(next)
}
</script>

<template>
  <div
    class="gu-slider"
    :class="[themeClass, sizeClass, { 'is-disabled': isDisabled, 'is-dragging': dragging }]"
    :style="accentStyle"
    @pointerdown="startDrag"
  >
    <div ref="trackRef" class="gu-slider__track">
      <div class="gu-slider__bar" :style="{ width: `${percent}%` }"></div>
      <div
        class="gu-slider__thumb"
        :class="{ 'is-active': dragging }"
        :style="{ left: `${percent}%` }"
        role="slider"
        :tabindex="isDisabled ? -1 : 0"
        :aria-label="t('slider.label')"
        :aria-labelledby="labelledBy"
        :aria-valuenow="value"
        :aria-valuemin="min"
        :aria-valuemax="max"
        @keydown="onKeydown"
      ></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-slider {
  display: inline-flex;
  align-items: center;
  width: var(--glass-slider-width);
  max-width: 100%;
  height: var(--glass-control-height);
  cursor: pointer;
  user-select: none;
  touch-action: none;

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-slider__track {
  position: relative;
  width: 100%;
  height: calc(var(--glass-control-height) * var(--glass-slider-track-ratio));
  border-radius: var(--glass-radius-pill);
  @include mix.glass-edge;
  background: var(--glass-bg-track);
  backdrop-filter: blur(var(--glass-space-sm));
  -webkit-backdrop-filter: blur(var(--glass-space-sm));
}

.gu-slider__bar {
  height: 100%;
  border-radius: var(--glass-radius-pill);
  background: var(--glass-accent);
  opacity: var(--glass-bar-opacity);
}

.gu-slider__thumb {
  position: absolute;
  top: 50%;
  width: calc(var(--glass-control-height) * var(--glass-slider-thumb-ratio));
  height: calc(var(--glass-control-height) * var(--glass-slider-thumb-ratio));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: var(--glass-slider-thumb-bg);
  border: calc(var(--glass-border-width) * 2) solid var(--glass-accent);
  box-shadow: var(--glass-thumb-shadow);
  transition: box-shadow var(--glass-motion-normal) var(--glass-ease-standard);

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-active {
    box-shadow: 0 0 0 var(--glass-focus-ring-width) color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), transparent);
  }
}
</style>
