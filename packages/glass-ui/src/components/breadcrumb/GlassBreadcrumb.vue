<script setup lang="ts">
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import type { GlassBreadcrumbEmits, GlassBreadcrumbItem, GlassBreadcrumbProps } from './types'

const props = withDefaults(defineProps<GlassBreadcrumbProps>(), {
  items: () => [],
  separator: '/',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassBreadcrumbEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()

function onClick(item: GlassBreadcrumbItem, index: number, event: MouseEvent) {
  if (item.disabled) {
    event.preventDefault()
    return
  }
  emit('item-click', item, index, event)
}
</script>

<template>
  <nav
    class="gu-breadcrumb"
    :class="[themeClass, sizeClass]"
    :style="accentStyle"
    :aria-label="t('breadcrumb.label')"
  >
    <ol class="gu-breadcrumb__list">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="gu-breadcrumb__item-wrap">
        <a
          v-if="item.href"
          class="gu-breadcrumb__item"
          :class="{ 'is-disabled': item.disabled }"
          :href="item.disabled ? undefined : item.href"
          :aria-disabled="item.disabled || undefined"
          @click="onClick(item, index, $event)"
        >
          {{ item.label }}
        </a>
        <span
          v-else
          class="gu-breadcrumb__item"
          :class="{ 'is-current': index === items.length - 1, 'is-disabled': item.disabled }"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
          @click="onClick(item, index, $event)"
        >
          {{ item.label }}
        </span>
        <span v-if="index < items.length - 1" class="gu-breadcrumb__separator" aria-hidden="true">
          {{ separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-breadcrumb {
  font-size: var(--glass-font-size);
  color: var(--glass-text-secondary);
}

.gu-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--glass-space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.gu-breadcrumb__item-wrap {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  margin: 0;
}

.gu-breadcrumb__item {
  color: var(--glass-text-secondary);
  font-weight: inherit;
  line-height: var(--glass-leading-body);
  text-decoration: none;
  cursor: pointer;
  transition: color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover:not(.is-current):not(.is-disabled) {
    color: var(--glass-accent);
  }

  &.is-current {
    color: var(--glass-text-color);
    font-weight: 500;
    cursor: default;
  }

  &.is-disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-breadcrumb__separator {
  color: var(--glass-text-secondary);
  opacity: var(--glass-disabled-opacity);
}
</style>
