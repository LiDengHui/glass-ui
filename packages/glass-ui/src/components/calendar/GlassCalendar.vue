<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassCalendarEmits, GlassCalendarProps } from './types'

type CalendarPicker = 'days' | 'months' | 'years'

const props = withDefaults(defineProps<GlassCalendarProps>(), {
  modelValue: null,
  firstDayOfWeek: 1,
  showToday: true,
  disabledDate: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassCalendarEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t, locale } = useI18n()
const model = useGlassModel<Date | null>(props, emit, null)

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime())
}

const viewDate = ref(startOfMonth(isValidDate(props.modelValue) ? props.modelValue : new Date()))
const picker = ref<CalendarPicker>('days')

watch(model, (value) => {
  if (isValidDate(value)) {
    viewDate.value = startOfMonth(value)
    picker.value = 'days'
  }
})

const year = computed(() => viewDate.value.getFullYear())
const month = computed(() => viewDate.value.getMonth())
const decadeStart = computed(() => Math.floor(year.value / 10) * 10)

const yearLabel = computed(() =>
  new Intl.DateTimeFormat(locale.value, { year: 'numeric' }).format(viewDate.value),
)
const monthLabel = computed(() =>
  new Intl.DateTimeFormat(locale.value, { month: 'long' }).format(viewDate.value),
)
const decadeLabel = computed(() => `${decadeStart.value} - ${decadeStart.value + 9}`)

const monthOptions = computed(() => {
  const formatter = new Intl.DateTimeFormat(locale.value, { month: 'short' })
  return Array.from({ length: 12 }, (_, index) => ({
    value: index,
    label: formatter.format(new Date(2024, index, 1)),
  }))
})

const yearOptions = computed(() =>
  Array.from({ length: 12 }, (_, index) => decadeStart.value - 1 + index),
)

const prevLabel = computed(() => {
  if (picker.value === 'months') return t('calendar.prevYear')
  if (picker.value === 'years') return t('calendar.prevDecade')
  return t('calendar.prevMonth')
})

const nextLabel = computed(() => {
  if (picker.value === 'months') return t('calendar.nextYear')
  if (picker.value === 'years') return t('calendar.nextDecade')
  return t('calendar.nextMonth')
})

const weekdays = computed(() => {
  const formatter = new Intl.DateTimeFormat(locale.value, { weekday: 'short' })
  const labels = Array.from({ length: 7 }, (_, index) =>
    formatter.format(new Date(2024, 0, 7 + index)),
  )
  const start = props.firstDayOfWeek
  return [...labels.slice(start), ...labels.slice(0, start)]
})

interface CalendarCell {
  key: string
  date: Date
  currentMonth: boolean
}

const cells = computed<CalendarCell[]>(() => {
  const first = new Date(year.value, month.value, 1)
  const offset = (first.getDay() - props.firstDayOfWeek + 7) % 7
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(year.value, month.value, 1 - offset + index)
    return {
      key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      date,
      currentMonth: date.getMonth() === month.value,
    }
  })
})

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

const today = new Date()

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'full' }).format(date)
}

function isDateDisabled(date: Date) {
  return props.disabledDate?.(date) ?? false
}

function selectDate(date: Date) {
  if (isDateDisabled(date)) return
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  model.value = next
  viewDate.value = startOfMonth(next)
  picker.value = 'days'
  emit('change', next)
}

function changeRange(offset: number) {
  if (picker.value === 'months') {
    viewDate.value = new Date(year.value + offset, month.value, 1)
  } else if (picker.value === 'years') {
    viewDate.value = new Date(year.value + offset * 10, month.value, 1)
  } else {
    viewDate.value = new Date(year.value, month.value + offset, 1)
  }
}

function selectYear(value: number) {
  viewDate.value = new Date(value, month.value, 1)
  picker.value = 'months'
}

function selectMonth(value: number) {
  viewDate.value = new Date(year.value, value, 1)
  picker.value = 'days'
}

function goToday() {
  selectDate(today)
}
</script>

<template>
  <div
    class="gu-calendar"
    :class="[themeClass, sizeClass]"
    :style="accentStyle"
    role="group"
    :aria-label="t('calendar.label')"
  >
    <div class="gu-calendar__header">
      <button
        type="button"
        class="gu-calendar__nav"
        :aria-label="prevLabel"
        @click="changeRange(-1)"
      >
        <GlassIcon icon="ep:arrow-left" />
      </button>
      <div class="gu-calendar__title">
        <template v-if="picker === 'days'">
          <button
            type="button"
            class="gu-calendar__title-btn"
            :aria-label="`${t('calendar.selectYear')} ${yearLabel}`"
            @click="picker = 'years'"
          >
            {{ yearLabel }}
          </button>
          <button
            type="button"
            class="gu-calendar__title-btn"
            :aria-label="`${t('calendar.selectMonth')} ${monthLabel}`"
            @click="picker = 'months'"
          >
            {{ monthLabel }}
          </button>
        </template>
        <button
          v-else-if="picker === 'months'"
          type="button"
          class="gu-calendar__title-btn"
          :aria-label="`${t('calendar.selectYear')} ${yearLabel}`"
          @click="picker = 'years'"
        >
          {{ yearLabel }}
        </button>
        <span v-else class="gu-calendar__decade">{{ decadeLabel }}</span>
      </div>
      <button
        type="button"
        class="gu-calendar__nav"
        :aria-label="nextLabel"
        @click="changeRange(1)"
      >
        <GlassIcon icon="ep:arrow-right" />
      </button>
      <button v-if="showToday" type="button" class="gu-calendar__today" @click="goToday">
        {{ t('calendar.today') }}
      </button>
    </div>

    <template v-if="picker === 'days'">
      <div class="gu-calendar__weekdays">
        <span
          v-for="label in weekdays"
          :key="label"
          class="gu-calendar__weekday"
        >
          {{ label }}
        </span>
      </div>

      <div class="gu-calendar__grid">
        <button
          v-for="cell in cells"
          :key="cell.key"
          type="button"
          class="gu-calendar__day"
          :class="{
            'is-outside': !cell.currentMonth,
            'is-today': isSameDay(cell.date, today),
            'is-selected': isValidDate(model) && isSameDay(cell.date, model),
          }"
          :disabled="isDateDisabled(cell.date)"
          :aria-label="dateLabel(cell.date)"
          :aria-pressed="isValidDate(model) && isSameDay(cell.date, model)"
          :aria-current="isSameDay(cell.date, today) ? 'date' : undefined"
          @click="selectDate(cell.date)"
        >
          {{ cell.date.getDate() }}
        </button>
      </div>
    </template>

    <div v-else-if="picker === 'months'" class="gu-calendar__panel">
      <button
        v-for="item in monthOptions"
        :key="item.value"
        type="button"
        class="gu-calendar__month"
        :class="{ 'is-active': item.value === month }"
        :aria-pressed="item.value === month"
        @click="selectMonth(item.value)"
      >
        {{ item.label }}
      </button>
    </div>

    <div v-else class="gu-calendar__panel gu-calendar__panel--years">
      <button
        v-for="item in yearOptions"
        :key="item"
        type="button"
        class="gu-calendar__year"
        :class="{ 'is-active': item === year }"
        :aria-pressed="item === year"
        @click="selectYear(item)"
      >
        {{ item }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-calendar {
  @include mix.glass-surface;

  display: flex;
  flex-direction: column;
  gap: var(--glass-space-sm);
  width: 100%;
  max-width: calc(var(--glass-control-height) * 10);
  padding: var(--glass-space-sm);
  border-radius: var(--glass-radius);
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.gu-calendar__header {
  display: flex;
  align-items: center;
  gap: var(--glass-space-xs);
}

.gu-calendar__title {
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: var(--glass-space-sm);
  min-width: 0;
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-calendar__title-btn,
.gu-calendar__decade {
  white-space: nowrap;
}

.gu-calendar__title-btn {
  @include mix.glass-item-button;

  padding: var(--glass-space-xs);
  color: inherit;
  font-weight: 600;
  font-variant-numeric: normal;
}

.gu-calendar__nav,
.gu-calendar__today {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--glass-text-secondary);
  font: inherit;
  cursor: pointer;
  transition: color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover {
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-calendar__nav {
  width: calc(var(--glass-control-height) * 0.75);
  height: calc(var(--glass-control-height) * 0.75);
  border-radius: 50%;
  font-size: var(--glass-font-sm);
}

.gu-calendar__today {
  padding: var(--glass-space-xs) var(--glass-space-sm);
  @include mix.glass-edge;
  border-radius: var(--glass-radius-pill);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-calendar__weekdays,
.gu-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: var(--glass-space-xs);
}

.gu-calendar__panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--glass-space-xs);
}

.gu-calendar__panel--years {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.gu-calendar__weekday {
  @include mix.glass-caption;

  padding: var(--glass-space-xs) 0;
  text-align: center;
  font-weight: 600;
}

.gu-calendar__day,
.gu-calendar__month,
.gu-calendar__year {
  @include mix.glass-item-button;

  min-height: var(--glass-control-height);
}

.gu-calendar__day.is-outside {
  color: var(--glass-text-secondary);
  opacity: 0.55;
}

.gu-calendar__day:disabled {
  opacity: var(--glass-disabled-opacity);
  cursor: not-allowed;
}

.gu-calendar__day.is-today {
  border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));
  box-shadow: inset 0 var(--glass-border-width) 0 var(--glass-inset-top);
  color: var(--glass-accent);
  font-weight: 600;
}

.gu-calendar__day.is-selected,
.gu-calendar__month.is-active,
.gu-calendar__year.is-active {
  @include mix.glass-accent-fill;

  background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
  box-shadow: inset 0 var(--glass-border-width) 0 var(--glass-inset-top);
  color: var(--glass-accent);
  font-weight: 600;
}
</style>
