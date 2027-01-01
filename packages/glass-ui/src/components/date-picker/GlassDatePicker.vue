<script setup lang="ts">
import { computed } from 'vue'
import { useGlassPickerState } from '../../composables/useGlassPicker'
import GlassCalendar from '../calendar/GlassCalendar.vue'
import PickerField from './PickerField.vue'
import type { GlassDatePickerEmits, GlassDatePickerProps } from './types'

const props = withDefaults(defineProps<GlassDatePickerProps>(), {
  modelValue: '',
  placeholder: undefined,
  clearable: false,
  disabled: false,
  firstDayOfWeek: 1,
  disabledDate: undefined,
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassDatePickerEmits>()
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
} = useGlassPickerState(props, emit, 'datePicker.placeholder')

function formatDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function parseDate(text: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return formatDate(date) === text ? date : null
}

const selectedDate = computed(() => parseDate(value.value))

function onPick(date: Date) {
  const next = formatDate(date)
  value.value = next
  emit('change', next)
  validate()
  open.value = false
}

function clearValue() {
  value.value = ''
  emit('clear')
  validate()
  open.value = false
}
</script>

<template>
  <div
    class="gu-date-picker"
    :class="[localThemeClass, localSizeClass]"
    :style="accentStyle"
  >
    <PickerField
      v-model:open="open"
      :value="value"
      :placeholder="placeholderText"
      :panel-label="placeholderText"
      icon="ep:calendar"
      :clearable="clearable"
      :clear-label="t('datePicker.clear')"
      :disabled="isDisabled"
      :input-id="formItem?.inputId"
      :labelled-by="labelledBy"
      :size="size"
      :glass-theme="glassTheme"
      :color="color"
      @clear="clearValue"
    >
      <GlassCalendar
        class="gu-date-picker__calendar"
        :model-value="selectedDate"
        :first-day-of-week="firstDayOfWeek"
        :disabled-date="disabledDate"
        :show-today="false"
        :size="size"
        :glass-theme="glassTheme"
        :color="color"
        @change="onPick"
      />
    </PickerField>
  </div>
</template>

<style lang="scss" scoped>
.gu-date-picker {
  display: inline-block;
  max-width: 100%;
}

.gu-date-picker__calendar {
  width: calc(var(--glass-control-height) * 10);
}
</style>
