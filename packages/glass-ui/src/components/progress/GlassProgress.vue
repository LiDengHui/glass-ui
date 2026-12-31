<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import type { GlassProgressProps, GlassProgressStatus } from './types'

const props = withDefaults(defineProps<GlassProgressProps>(), {
  percentage: 0,
  type: 'line',
  status: undefined,
  showText: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()

const STATUS_COLORS: Record<GlassProgressStatus, string> = {
  success: 'var(--glass-color-success)',
  warning: 'var(--glass-color-warning)',
  exception: 'var(--glass-color-danger)',
}

const progressStyle = computed(() => {
  const base = accentStyle.value as Record<string, string>
  if (!accent.value && props.status) return { ...base, '--glass-accent': STATUS_COLORS[props.status] }
  return base
})

const percent = computed(() => Math.min(100, Math.max(0, props.percentage)))
const circumference = 2 * Math.PI * 44
const dashOffset = computed(() => circumference * (1 - percent.value / 100))
</script>

<template>
  <div
    class="gu-progress"
    :class="[themeClass, sizeClass, `is-${type}`]"
    :style="progressStyle"
    role="progressbar"
    :aria-label="t('progress.label')"
    :aria-valuenow="percent"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <template v-if="type === 'line'">
      <div class="gu-progress__track">
        <div class="gu-progress__bar" :style="{ width: `${percent}%` }"></div>
      </div>
      <span v-if="showText" class="gu-progress__text">{{ percent }}%</span>
    </template>
    <template v-else>
      <div class="gu-progress__circle">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle class="gu-progress__circle-track" cx="50" cy="50" r="44" />
          <circle
            class="gu-progress__circle-bar"
            cx="50"
            cy="50"
            r="44"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
          />
        </svg>
        <span v-if="showText" class="gu-progress__text">{{ percent }}%</span>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-progress {
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);

  &.is-line {
    display: flex;
    align-items: center;
    gap: var(--glass-gap);
    width: var(--glass-slider-width);
    max-width: 100%;
  }
}

.gu-progress__track {
  flex: 1;
  height: calc(var(--glass-control-height) * var(--glass-progress-height-ratio));
  overflow: hidden;
  border-radius: var(--glass-radius-pill);
  background: var(--glass-bg-track);
}

.gu-progress__bar {
  height: 100%;
  border-radius: var(--glass-radius-pill);
  background: var(--glass-accent);
  opacity: var(--glass-bar-opacity);
  transition: width var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-progress__text {
  flex-shrink: 0;
  @include mix.glass-numeric-caption;
}

.gu-progress__circle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--glass-control-height) * var(--glass-progress-circle-ratio));
  height: calc(var(--glass-control-height) * var(--glass-progress-circle-ratio));

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .gu-progress__text {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--glass-text-color);
    font-size: var(--glass-font-size);
    font-weight: 600;
  }
}

.gu-progress__circle-track,
.gu-progress__circle-bar {
  fill: none;
  stroke-width: 8;
}

.gu-progress__circle-track {
  stroke: var(--glass-bg-track);
}

.gu-progress__circle-bar {
  stroke: var(--glass-accent);
  opacity: var(--glass-bar-opacity);
  stroke-linecap: round;
  transition: stroke-dashoffset var(--glass-motion-normal) var(--glass-ease-standard);
}
</style>
