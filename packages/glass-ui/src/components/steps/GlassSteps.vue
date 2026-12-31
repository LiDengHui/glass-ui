<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassStepItem, GlassStepsEmits, GlassStepsProps } from './types'

const props = withDefaults(defineProps<GlassStepsProps>(), {
  active: 0,
  items: () => [],
  direction: 'horizontal',
  clickable: false,
  status: 'process',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassStepsEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)

function stepState(index: number): 'finish' | 'process' | 'error' | 'wait' {
  if (index < props.active) return 'finish'
  if (index === props.active) return props.status
  return 'wait'
}

function stepAriaLabel(item: GlassStepItem, index: number) {
  return item.icon ? item.title : `${item.title} ${index + 1}`
}

function select(item: GlassStepItem, index: number) {
  if (!props.clickable || item.disabled) return
  emit('change', index)
}
</script>

<template>
  <div
    class="gu-steps"
    :class="[themeClass, sizeClass, `is-${direction}`]"
    :style="accentStyle"
    role="list"
  >
    <div
      v-for="(item, index) in items"
      :key="index"
      class="gu-step"
      :class="[
        `is-${stepState(index)}`,
        { 'is-clickable': clickable && !item.disabled, 'is-disabled': item.disabled },
      ]"
      role="listitem"
    >
      <button
        v-if="clickable"
        type="button"
        class="gu-step__marker"
        :disabled="item.disabled"
        :aria-label="stepAriaLabel(item, index)"
        :aria-current="index === active ? 'step' : undefined"
        @click="select(item, index)"
      >
        <GlassIcon v-if="item.icon" :icon="item.icon" />
        <GlassIcon v-else-if="stepState(index) === 'finish'" icon="ep:check" />
        <template v-else>{{ index + 1 }}</template>
      </button>
      <span v-else class="gu-step__marker" :aria-current="index === active ? 'step' : undefined">
        <GlassIcon v-if="item.icon" :icon="item.icon" />
        <GlassIcon v-else-if="stepState(index) === 'finish'" icon="ep:check" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      <div class="gu-step__body">
        <div class="gu-step__title">{{ item.title }}</div>
        <div v-if="item.description" class="gu-step__desc">{{ item.description }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-steps {
  display: flex;
  width: 100%;
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);

  &.is-vertical {
    flex-direction: column;
    gap: var(--glass-space-md);
  }
}

.gu-step {
  position: relative;
  display: flex;
  flex: 1;
  align-items: flex-start;
  gap: var(--glass-gap);
  min-width: 0;
  padding-right: var(--glass-space-xl);

  &.is-finish::after,
  &.is-process::after {
    border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));
  }

  &::after {
    content: '';
    position: absolute;
    top: calc(var(--glass-control-height) * var(--glass-step-marker-ratio) / 2);
    left: calc(var(--glass-control-height) * var(--glass-step-marker-ratio) + var(--glass-gap));
    right: 0;
    border-top: var(--glass-border-width) solid var(--glass-border-color);
  }

  &:last-child {
    padding-right: 0;

    &::after {
      display: none;
    }
  }
}

.gu-steps.is-vertical .gu-step {
  flex: none;
  padding-right: 0;
  padding-bottom: var(--glass-space-lg);

  &::after {
    top: calc(var(--glass-control-height) * var(--glass-step-marker-ratio));
    bottom: 0;
    left: calc(var(--glass-control-height) * var(--glass-step-marker-ratio) / 2);
    right: auto;
    border-top: none;
    border-left: var(--glass-border-width) solid var(--glass-border-color);
  }

  &:last-child {
    padding-bottom: 0;
  }
}

.gu-step__marker {
  position: relative;
  z-index: var(--glass-z-base);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: calc(var(--glass-control-height) * var(--glass-step-marker-ratio));
  height: calc(var(--glass-control-height) * var(--glass-step-marker-ratio));
  padding: 0;
  @include mix.glass-circle-surface(var(--glass-text-secondary));
  font: inherit;
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  font-weight: 600;
  line-height: var(--glass-leading-solid);

  .gu-icon {
    font-size: calc(var(--glass-font-size) * 0.85);
  }
}

.gu-step.is-clickable .gu-step__marker {
  cursor: pointer;

  &:hover {
    border-color: var(--glass-accent);
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-step.is-finish .gu-step__marker {
  border-color: var(--glass-accent);
  background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), transparent);
  color: var(--glass-accent);
}

.gu-step.is-process .gu-step__marker {
  @include mix.glass-focus-ring-box;

  background: var(--glass-accent);
  color: var(--glass-color-on-accent);
}

.gu-step.is-error .gu-step__marker {
  border-color: var(--glass-color-danger);
  background: var(--glass-color-danger);
  color: var(--glass-color-on-accent);
}

.gu-step.is-disabled {
  @include mix.glass-disabled;
}

.gu-step__body {
  min-width: 0;
  padding-top: var(--glass-space-xs);
}

.gu-step__title {
  font-weight: 500;
  line-height: var(--glass-leading-tight);
}

.gu-step.is-process .gu-step__title {
  font-weight: 600;
}

.gu-step.is-wait .gu-step__title {
  color: var(--glass-text-secondary);
}

.gu-step__desc {
  margin-top: var(--glass-space-xs);
  @include mix.glass-caption;
}
</style>
