<script setup lang="ts">
import { computed, nextTick, useTemplateRef, watch } from 'vue'
import { useGlassPickerState } from '../../composables/useGlassPicker'
import PickerField from '../date-picker/PickerField.vue'
import type { GlassTimePickerEmits, GlassTimePickerProps } from './types'

type TimePart = 'hour' | 'minute' | 'second'

interface TimeColumn {
  part: TimePart
  label: string
  current: number | null
  options: Array<{ value: number; label: string }>
}

const props = withDefaults(defineProps<GlassTimePickerProps>(), {
  modelValue: '',
  showSeconds: false,
  placeholder: undefined,
  clearable: false,
  disabled: false,
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTimePickerEmits>()
const {
  localThemeClass,
  localSizeClass,
  accentStyle,
  t,
  formItem,
  isDisabled,
  labelledBy,
  validate,
  value,
  open,
  placeholderText,
} = useGlassPickerState(props, emit, 'timePicker.placeholder')
const contentRef = useTemplateRef<HTMLElement>('contentRef')

function buildOptions(total: number) {
  return Array.from({ length: total }, (_, value) => ({
    value,
    label: String(value).padStart(2, '0'),
  }))
}

const hourOptions = buildOptions(24)
const minuteOptions = buildOptions(60)
const secondOptions = buildOptions(60)

function parseTime(text: string): [number, number, number] | null {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(text)
  if (!match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  const second = Number(match[3] ?? 0)
  if (hour > 23 || minute > 59 || second > 59) return null
  return [hour, minute, second]
}

function formatTime(parts: [number, number, number]) {
  const hour = String(parts[0]).padStart(2, '0')
  const minute = String(parts[1]).padStart(2, '0')
  if (!props.showSeconds) return `${hour}:${minute}`
  return `${hour}:${minute}:${String(parts[2]).padStart(2, '0')}`
}

const parsed = computed(() => parseTime(value.value))

const columns = computed<TimeColumn[]>(() => {
  const current = parsed.value
  const list: TimeColumn[] = [
    { part: 'hour', label: t('timePicker.hour'), current: current?.[0] ?? null, options: hourOptions },
    { part: 'minute', label: t('timePicker.minute'), current: current?.[1] ?? null, options: minuteOptions },
  ]
  if (props.showSeconds) {
    list.push({
      part: 'second',
      label: t('timePicker.second'),
      current: current?.[2] ?? null,
      options: secondOptions,
    })
  }
  return list
})

function commit(parts: [number, number, number]) {
  const next = formatTime(parts)
  value.value = next
  emit('change', next)
  validate()
}

function selectPart(part: TimePart, unit: number) {
  const current = parsed.value ?? [0, 0, 0]
  const next: [number, number, number] = [current[0], current[1], current[2]]
  if (part === 'hour') next[0] = unit
  else if (part === 'minute') next[1] = unit
  else next[2] = unit
  commit(next)
}

function selectNow() {
  const now = new Date()
  commit([now.getHours(), now.getMinutes(), props.showSeconds ? now.getSeconds() : 0])
}

function clearValue() {
  value.value = ''
  emit('clear')
  validate()
  open.value = false
}

function scrollSelected() {
  const options = contentRef.value?.querySelectorAll<HTMLElement>('.gu-time-picker__option.is-selected')
  if (!options) return
  options.forEach((option) => option.scrollIntoView?.({ block: 'center' }))
}

watch(open, (isOpen) => {
  if (isOpen) void nextTick(scrollSelected)
})
</script>

<template>
  <div
    class="gu-time-picker"
    :class="[localThemeClass, localSizeClass]"
    :style="accentStyle"
  >
    <PickerField
      v-model:open="open"
      :value="value"
      :placeholder="placeholderText"
      :panel-label="placeholderText"
      icon="ep:clock"
      :clearable="clearable"
      :clear-label="t('timePicker.clear')"
      :disabled="isDisabled"
      :input-id="formItem?.inputId"
      :labelled-by="labelledBy"
      :size="size"
      :glass-theme="glassTheme"
      :color="color"
      @clear="clearValue"
    >
      <div ref="contentRef" class="gu-time-picker__content">
        <div class="gu-time-picker__columns">
          <div
            v-for="column in columns"
            :key="column.part"
            class="gu-time-picker__column"
            role="listbox"
            :aria-label="column.label"
          >
            <button
              v-for="option in column.options"
              :key="option.value"
              type="button"
              class="gu-time-picker__option"
              :class="{ 'is-selected': column.current === option.value }"
              role="option"
              :aria-selected="column.current === option.value"
              @click="selectPart(column.part, option.value)"
            >
              {{ option.label }}
            </button>
          </div>
        </div>
        <button type="button" class="gu-time-picker__now" @click="selectNow">
          {{ t('timePicker.now') }}
        </button>
      </div>
    </PickerField>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-time-picker {
  display: inline-block;
  max-width: 100%;
}

.gu-time-picker__content {
  @include mix.glass-dropdown-surface;
  @include mix.glass-compact-panel;

  display: flex;
  flex-direction: column;
  color: var(--glass-text-color);
}

.gu-time-picker__columns {
  display: flex;
  gap: var(--glass-space-xs);
}

.gu-time-picker__column {
  @include mix.glass-scrollbar;

  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
  width: calc(var(--glass-control-height) * 1.75);
  max-height: calc(var(--glass-control-height) * 6);
  overflow-y: auto;
  padding: var(--glass-space-xs);
  border-radius: var(--glass-radius-sm);
  background-color: var(--glass-bg-surface-hover);
}

.gu-time-picker__option {
  @include mix.glass-item-button;

  min-height: var(--glass-control-height);
  font-size: var(--glass-font-size);

  &.is-selected {
    @include mix.glass-accent-fill;

    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
    color: var(--glass-accent);
    font-weight: 600;
  }
}

.gu-time-picker__now {
  @include mix.glass-item-button;

  align-self: flex-end;
  padding: var(--glass-space-xs) var(--glass-space-md);
  color: var(--glass-accent);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}
</style>
