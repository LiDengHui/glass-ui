<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassCalendarEmits, GlassCalendarProps } from './types'

const props = withDefaults(defineProps<GlassCalendarProps>(), {
  modelValue: null,
  firstDayOfWeek: 1,
  showToday: true,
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

watch(model, (value) => {
  if (isValidDate(value)) viewDate.value = startOfMonth(value)
})

const year = computed(() => viewDate.value.getFullYear())
const month = computed(() => viewDate.value.getMonth())

const monthTitle = computed(() =>
  new Intl.DateTimeFormat(locale.value, { year: 'numeric', month: 'long' }).format(viewDate.value),
)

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

function selectDate(date: Date) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  model.value = next
  viewDate.value = startOfMonth(next)
  emit('change', next)
}

function changeMonth(offset: number) {
  viewDate.value = new Date(year.value, month.value + offset, 1)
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
        :aria-label="t('calendar.prevMonth')"
        @click="changeMonth(-1)"
      >
        <GlassIcon icon="ep:arrow-left" />
      </button>
      <div class="gu-calendar__title">{{ monthTitle }}</div>
      <button
        type="button"
        class="gu-calendar__nav"
        :aria-label="t('calendar.nextMonth')"
        @click="changeMonth(1)"
      >
        <GlassIcon icon="ep:arrow-right" />
      </button>
      <button v-if="showToday" type="button" class="gu-calendar__today" @click="goToday">
        {{ t('calendar.today') }}
      </button>
    </div>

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
        :aria-label="dateLabel(cell.date)"
        :aria-pressed="isValidDate(model) && isSameDay(cell.date, model)"
        :aria-current="isSameDay(cell.date, today) ? 'date' : undefined"
        @click="selectDate(cell.date)"
      >
        {{ cell.date.getDate() }}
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
  max-width: 100%;
  padding: var(--glass-space-md);
  border-radius: var(--glass-radius-lg);
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.gu-calendar__header {
  display: flex;
  align-items: center;
  gap: var(--glass-space-xs);
}

.gu-calendar__title {
  flex: 1;
  text-align: center;
  font-size: calc(var(--glass-font-size) * var(--glass-title-font-ratio));
  font-weight: 600;
  line-height: var(--glass-leading-tight);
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
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-pill);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-calendar__weekdays,
.gu-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: var(--glass-space-xs);
}

.gu-calendar__weekday {
  @include mix.glass-caption;

  padding: var(--glass-space-xs) 0;
  text-align: center;
  font-weight: 600;
}

.gu-calendar__day {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: calc(var(--glass-control-height) * 1.45);
  padding: 0;
  border: var(--glass-border-width) solid transparent;
  border-radius: var(--glass-radius-sm);
  background: transparent;
  color: var(--glass-text-color);
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background-color var(--glass-motion-fast) var(--glass-ease-standard),
    border-color var(--glass-motion-fast) var(--glass-ease-standard),
    color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover {
    background: var(--glass-bg-surface-hover);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-outside {
    color: var(--glass-text-secondary);
    opacity: 0.55;
  }

  &.is-today {
    border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));
    color: var(--glass-accent);
    font-weight: 600;
  }

  &.is-selected {
    @include mix.glass-accent-fill;

    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
    color: var(--glass-accent);
    font-weight: 600;
  }
}
</style>
