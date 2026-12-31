<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import type { GlassTabItem, GlassTabsEmits, GlassTabsProps } from './types'

const props = withDefaults(defineProps<GlassTabsProps>(), {
  modelValue: '',
  items: () => [],
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTabsEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)

const model = useGlassModel<string>(props, emit, '')
const activeName = computed(() => model.value || props.items[0]?.name || '')

function selectTab(item: GlassTabItem) {
  if (item.disabled || item.name === activeName.value) return
  model.value = item.name
  emit('tabChange', item.name)
}
</script>

<template>
  <div class="gu-tabs" :class="[themeClass, sizeClass]" :style="accentStyle">
    <div class="gu-tabs__list" role="tablist">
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
        @click="selectTab(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tabs {
  display: inline-block;
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);
}

.gu-tabs__list {
  @include mix.glass-tab-list;
}

.gu-tabs__item {
  @include mix.glass-tab-item;

  border: var(--glass-border-width) solid transparent;
  border-radius: calc(var(--glass-radius) * var(--glass-tab-radius-ratio));
  background: transparent;

  &.is-active {
    @include mix.glass-tab-active;

    @include mix.glass-accent-fill(transparent);

    background-color: var(--glass-bg-surface-hover);
  }
}
</style>
