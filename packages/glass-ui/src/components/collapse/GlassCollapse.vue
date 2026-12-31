<script setup lang="ts">
import { useId } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassCollapseEmits, GlassCollapseItem, GlassCollapseProps } from './types'

const props = withDefaults(defineProps<GlassCollapseProps>(), {
  modelValue: () => [],
  items: () => [],
  accordion: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassCollapseEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const model = useGlassModel<Array<string | number>>(props, emit, [])
const uid = useId()

function isActive(name: string | number) {
  return model.value.includes(name)
}

function panelId(index: number) {
  return `${uid}-panel-${index}`
}

function headerId(index: number) {
  return `${uid}-header-${index}`
}

function toggle(item: GlassCollapseItem) {
  if (item.disabled) return
  let next: Array<string | number>
  if (isActive(item.name)) {
    next = model.value.filter((name) => name !== item.name)
  } else {
    next = props.accordion ? [item.name] : [...model.value, item.name]
  }
  model.value = next
  emit('change', next)
}
</script>

<template>
  <div class="gu-collapse" :class="[themeClass, sizeClass]" :style="accentStyle">
    <div
      v-for="(item, index) in items"
      :key="item.name"
      class="gu-collapse__item"
      :class="{ 'is-active': isActive(item.name), 'is-disabled': item.disabled }"
    >
      <button
        type="button"
        class="gu-collapse__header"
        :id="headerId(index)"
        :aria-expanded="isActive(item.name)"
        :aria-controls="panelId(index)"
        :disabled="item.disabled"
        @click="toggle(item)"
      >
        <span class="gu-collapse__title">{{ item.title }}</span>
        <GlassIcon class="gu-collapse__arrow" icon="ep:arrow-down" />
      </button>
      <div
        v-show="isActive(item.name)"
        class="gu-collapse__content"
        :id="panelId(index)"
        role="region"
        :aria-labelledby="headerId(index)"
      >
        <slot :name="`item-${item.name}`" :item="item">{{ item.content }}</slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-collapse {
  @include mix.glass-surface;

  width: var(--glass-card-width);
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--glass-radius);
  font-size: var(--glass-font-size);
}

.gu-collapse__item {
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);

  &:last-child {
    border-bottom: none;
  }

  &.is-disabled {
    opacity: var(--glass-disabled-opacity);
  }
}

.gu-collapse__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--glass-gap);
  width: 100%;
  padding: var(--glass-space-sm) var(--glass-padding-x);
  border: none;
  background: transparent;
  color: var(--glass-text-color);
  font: inherit;
  font-weight: 500;
  line-height: var(--glass-leading-body);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover:not(:disabled) {
    background: var(--glass-bg-surface-hover);
  }

  &:disabled {
    cursor: not-allowed;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-collapse__arrow {
  flex-shrink: 0;
  color: var(--glass-text-secondary);
  font-size: var(--glass-font-sm);
  transition: transform var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-collapse__item.is-active .gu-collapse__arrow {
  color: var(--glass-accent);
  transform: rotate(180deg);
}

.gu-collapse__content {
  padding: 0 var(--glass-padding-x) var(--glass-space-md);
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  line-height: var(--glass-leading-relaxed);
}
</style>
