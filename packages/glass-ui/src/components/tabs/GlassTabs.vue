<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassTabItem, GlassTabsEmits, GlassTabsProps } from './types'

const props = withDefaults(defineProps<GlassTabsProps>(), {
  modelValue: '',
  items: () => [],
  type: 'pill',
  closable: false,
  addable: false,
  createTab: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTabsEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()

const model = useGlassModel<string>(props, emit, '')
const items = useGlassModel<GlassTabItem[]>(props, emit, [], 'items')
const activeName = computed(() => model.value || items.value[0]?.name || '')

function selectTab(item: GlassTabItem) {
  if (item.disabled || item.name === activeName.value) return
  model.value = item.name
  emit('tabChange', item.name)
}

function isClosable(item: GlassTabItem) {
  return item.closable ?? props.closable
}

function onTabClick(item: GlassTabItem, event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (isClosable(item) && target?.closest('.gu-tabs__close')) {
    removeTab(item)
    return
  }
  selectTab(item)
}

function uniqueName(base: string) {
  if (!items.value.some((item) => item.name === base)) return base
  let suffix = 2
  while (items.value.some((item) => item.name === `${base}-${suffix}`)) suffix += 1
  return `${base}-${suffix}`
}

function addTab() {
  const index = items.value.length + 1
  let generated: GlassTabItem
  if (props.createTab) {
    generated = props.createTab(index)
  } else {
    let serial = index
    while (items.value.some((item) => item.name === `tab-${serial}`)) serial += 1
    generated = { name: `tab-${serial}`, label: t('tabs.newTab', { index: serial }) }
  }
  const item: GlassTabItem = { ...generated, name: uniqueName(generated.name) }
  items.value = [...items.value, item]
  model.value = item.name
  emit('tabAdd', item)
  emit('tabChange', item.name)
}

function removeTab(item: GlassTabItem) {
  if (item.disabled) return
  const index = items.value.findIndex((entry) => entry.name === item.name)
  if (index < 0) return
  const next = items.value.filter((entry) => entry.name !== item.name)
  items.value = next
  emit('tabRemove', item)
  if (item.name !== activeName.value) return
  const fallback = next[index] ?? next[index - 1] ?? next[0]
  const name = fallback?.name ?? ''
  model.value = name
  if (name) emit('tabChange', name)
}
</script>

<template>
  <div class="gu-tabs" :class="[themeClass, sizeClass, `gu-tabs--${type}`]" :style="accentStyle">
    <div class="gu-tabs__list">
      <div class="gu-tabs__track" role="tablist">
        <button
          v-for="item in items"
          :key="item.name"
          type="button"
          role="tab"
          class="gu-tabs__item"
          :class="{
            'is-active': item.name === activeName,
            'is-disabled': item.disabled,
          }"
          :aria-selected="item.name === activeName"
          :disabled="item.disabled"
          @click="onTabClick(item, $event)"
          @keydown.delete.prevent="removeTab(item)"
        >
          <span class="gu-tabs__label">{{ item.label }}</span>
          <span v-if="isClosable(item)" class="gu-tabs__close" aria-hidden="true">
            <GlassIcon icon="ep:close" />
          </span>
        </button>
      </div>
      <slot v-if="addable" name="add" :add="addTab" :items="items">
        <button
          type="button"
          class="gu-tabs__add"
          :aria-label="t('tabs.add')"
          @click="addTab"
        >
          <GlassIcon icon="ep:plus" />
        </button>
      </slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tabs {
  display: inline-block;
  max-width: 100%;
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);
}

.gu-tabs__list {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  max-width: 100%;
  padding: var(--glass-space-xs);
  border-radius: var(--glass-radius);
}

.gu-tabs__track {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.gu-tabs--pill .gu-tabs__list {
  @include mix.glass-surface(color-mix(in srgb, var(--glass-bg-surface) 65%, transparent));
}

.gu-tabs--line .gu-tabs__list {
  gap: var(--glass-space-md);
  padding: 0;
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);
  border-radius: 0;
}

.gu-tabs--line .gu-tabs__track {
  gap: var(--glass-space-md);
}

.gu-tabs--card .gu-tabs__list {
  align-items: flex-end;
  gap: var(--glass-space-xs);
  padding: 0;
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);
  border-radius: 0;
}

.gu-tabs__item {
  @include mix.glass-tab-item;

  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: var(--glass-space-xs);
  border: var(--glass-border-width) solid transparent;
  @include mix.glass-item-radius;

  &:hover:not(.is-disabled) {
    color: var(--glass-text-color);
  }

  &.is-active {
    @include mix.glass-tab-active;

    @include mix.glass-accent-fill(transparent);

    background-color: color-mix(in srgb, var(--glass-bg-surface-hover) 70%, transparent);
  }
}

.gu-tabs--line .gu-tabs__item {
  height: calc(var(--glass-control-height) * 0.9);
  padding: 0 var(--glass-space-xs);
  border: none;
  border-bottom: calc(var(--glass-border-width) * 2) solid transparent;
  border-radius: 0;
  margin-bottom: calc(-1 * var(--glass-border-width));
  background: transparent;

  &.is-active {
    @include mix.glass-tab-active;

    background: transparent;
    border-bottom-color: var(--glass-accent);
    box-shadow: none;
  }
}

.gu-tabs--card .gu-tabs__item {
  height: calc(var(--glass-control-height) - var(--glass-space-xs));
  padding: 0 var(--glass-space-md);
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-bottom-color: transparent;
  border-radius: var(--glass-radius) var(--glass-radius) 0 0;
  margin-bottom: calc(-1 * var(--glass-border-width));
  background-color: color-mix(in srgb, var(--glass-bg-surface) 45%, transparent);

  &:hover:not(.is-disabled):not(.is-active) {
    background-color: color-mix(in srgb, var(--glass-bg-surface-hover) 55%, transparent);
  }

  &.is-active {
    @include mix.glass-surface(color-mix(in srgb, var(--glass-bg-surface) 65%, transparent));

    color: var(--glass-text-color);
    font-weight: 600;
    border-bottom-color: transparent;
  }
}

.gu-tabs__label {
  white-space: nowrap;
}

.gu-tabs__close,
.gu-tabs__add {
  @include mix.glass-icon-button(var(--glass-font-xs), false);

  flex-shrink: 0;
  transition:
    background-color var(--glass-motion-fast) var(--glass-ease-standard),
    color var(--glass-motion-fast) var(--glass-ease-standard);
  @include mix.glass-hover-tint(transparent);

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &:disabled {
    @include mix.glass-disabled;
  }
}

.gu-tabs__close {
  width: calc(var(--glass-control-height) * 0.45);
  height: calc(var(--glass-control-height) * 0.45);
  border-radius: 50%;
  font-size: var(--glass-font-xs);
}

.gu-tabs__add {
  width: calc(var(--glass-control-height) - var(--glass-space-sm));
  height: calc(var(--glass-control-height) - var(--glass-space-sm));
  @include mix.glass-item-radius;
  font-size: var(--glass-font-sm);
}
</style>
