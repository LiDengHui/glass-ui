<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { resolveTypeAccentStyle } from '../../theme/semantic'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassTimelineItemProps } from './types'

const props = withDefaults(defineProps<GlassTimelineItemProps>(), {
  timestamp: '',
  hideTimestamp: false,
  placement: 'bottom',
  type: 'primary',
  hollow: false,
  nodeSize: 'normal',
  icon: '',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } =
  useGlassConfig(props)

const itemStyle = computed(() =>
  resolveTypeAccentStyle(accent.value, accentStyle.value as Record<string, string>, props.type),
)
</script>

<template>
  <div
    class="gu-timeline-item"
    :class="[
      themeClass,
      sizeClass,
      `is-placement-${placement}`,
      { 'is-hollow': hollow, 'is-large': nodeSize === 'large' },
    ]"
    :style="itemStyle"
    role="listitem"
  >
    <div class="gu-timeline-item__node" aria-hidden="true">
      <slot name="dot">
        <GlassIcon v-if="icon" :icon="icon" />
      </slot>
    </div>
    <div class="gu-timeline-item__tail" aria-hidden="true"></div>
    <div class="gu-timeline-item__content">
      <div v-if="timestamp && !hideTimestamp && placement === 'top'" class="gu-timeline-item__timestamp">
        {{ timestamp }}
      </div>
      <div class="gu-timeline-item__body">
        <slot />
      </div>
      <div v-if="timestamp && !hideTimestamp && placement === 'bottom'" class="gu-timeline-item__timestamp">
        {{ timestamp }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-timeline-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--glass-space-md);
  padding-bottom: var(--glass-space-lg);

  &:last-child {
    padding-bottom: 0;

    .gu-timeline-item__tail {
      display: none;
    }
  }
}

.gu-timeline-item__node {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: calc(var(--glass-control-height) * 0.34);
  height: calc(var(--glass-control-height) * 0.34);
  margin-top: calc(var(--glass-control-height) * 0.13);
  border-radius: 50%;
  background: var(--glass-accent);
  color: var(--glass-color-on-accent);
  font-size: calc(var(--glass-font-size) * 0.65);
  z-index: var(--glass-z-base);
}

.gu-timeline-item.is-large .gu-timeline-item__node {
  width: calc(var(--glass-control-height) * 0.46);
  height: calc(var(--glass-control-height) * 0.46);
  margin-top: calc(var(--glass-control-height) * 0.07);
}

.gu-timeline-item.is-hollow .gu-timeline-item__node {
  border: calc(var(--glass-border-width) * 2) solid var(--glass-accent);
  background: var(--glass-bg-surface-strong);
  color: var(--glass-accent);
}

.gu-timeline-item__tail {
  position: absolute;
  top: calc(var(--glass-control-height) * 0.47);
  bottom: 0;
  left: calc(var(--glass-control-height) * 0.17 - var(--glass-border-width) / 2);
  border-left: var(--glass-border-width) solid var(--glass-divider-color);
}

.gu-timeline-item.is-large .gu-timeline-item__tail {
  top: calc(var(--glass-control-height) * 0.53);
  left: calc(var(--glass-control-height) * 0.23 - var(--glass-border-width) / 2);
}

.gu-timeline-item__content {
  flex: 1;
  min-width: 0;
  padding-top: calc(var(--glass-space-xs) * 0.5);
}

.gu-timeline-item__body {
  color: var(--glass-text-color);
  line-height: var(--glass-leading-body);
}

.gu-timeline-item__timestamp {
  @include mix.glass-caption;

  margin-top: var(--glass-space-xs);
}

.gu-timeline-item.is-placement-top .gu-timeline-item__timestamp {
  margin-top: 0;
  margin-bottom: var(--glass-space-xs);
}
</style>
