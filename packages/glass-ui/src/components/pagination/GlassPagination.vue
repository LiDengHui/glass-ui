<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassPaginationEmits, GlassPaginationProps } from './types'

const props = withDefaults(defineProps<GlassPaginationProps>(), {
  total: 0,
  currentPage: 1,
  pageSize: 10,
  pagerCount: 7,
  disabled: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassPaginationEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const page = useGlassModel<number>(props, emit, 1, 'currentPage')
const size = useGlassModel<number>(props, emit, 10, 'pageSize')

const pagerCountValue = computed(() => {
  const count = Math.max(5, Math.floor(props.pagerCount))
  return count % 2 === 0 ? count + 1 : count
})

const pageCount = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, size.value))))
const current = computed(() => Math.min(pageCount.value, Math.max(1, page.value)))
const jumpStep = computed(() => Math.max(1, Math.floor(pagerCountValue.value / 2)))

function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index)
}

const pages = computed<Array<number | 'left' | 'right'>>(() => {
  const count = pageCount.value
  const pager = pagerCountValue.value
  if (count <= pager) return range(1, count)
  const edge = Math.floor(pager / 2)
  if (current.value <= edge) return [...range(1, pager - 2), 'right', count]
  if (current.value >= count - edge + 1) return [1, 'left', ...range(count - pager + 3, count)]
  const side = Math.floor((pager - 5) / 2)
  return [1, 'left', ...range(current.value - side, current.value + side), 'right', count]
})

function goTo(target: number) {
  if (props.disabled) return
  const next = Math.min(pageCount.value, Math.max(1, target))
  if (next === current.value) return
  page.value = next
  emit('current-change', next)
}
</script>

<template>
  <nav
    class="gu-pagination"
    :class="[themeClass, sizeClass, { 'is-disabled': disabled }]"
    :style="accentStyle"
    :aria-label="t('pagination.label')"
  >
    <span class="gu-pagination__total">{{ t('pagination.total', { total }) }}</span>
    <button
      type="button"
      class="gu-pagination__btn"
      :disabled="disabled || current <= 1"
      :aria-label="t('pagination.prev')"
      @click="goTo(current - 1)"
    >
      <GlassIcon icon="ep:arrow-left" />
    </button>
    <template v-for="item in pages" :key="item">
      <button
        v-if="typeof item === 'number'"
        type="button"
        class="gu-pagination__btn"
        :class="{ 'is-active': item === current }"
        :aria-current="item === current ? 'page' : undefined"
        :disabled="disabled"
        @click="goTo(item)"
      >
        {{ item }}
      </button>
      <button
        v-else
        type="button"
        class="gu-pagination__btn is-more"
        :disabled="disabled"
        :aria-label="t('pagination.more')"
        @click="goTo(item === 'left' ? current - jumpStep : current + jumpStep)"
      >
        <GlassIcon icon="ep:more-filled" />
      </button>
    </template>
    <button
      type="button"
      class="gu-pagination__btn"
      :disabled="disabled || current >= pageCount"
      :aria-label="t('pagination.next')"
      @click="goTo(current + 1)"
    >
      <GlassIcon icon="ep:arrow-right" />
    </button>
  </nav>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-pagination {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  @include mix.glass-compact-panel;
  color: var(--glass-text-color);

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-pagination__total {
  padding: 0 var(--glass-space-sm);
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  white-space: nowrap;
}

.gu-pagination__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: calc(var(--glass-control-height) * 0.9);
  height: calc(var(--glass-control-height) * 0.85);
  padding: 0 var(--glass-space-xs);
  border: none;
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  background: transparent;
  color: var(--glass-text-secondary);
  font: inherit;
  line-height: var(--glass-leading-solid);
  cursor: pointer;
  transition: color var(--glass-motion-fast) var(--glass-ease-standard), background-color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover:not(:disabled):not(.is-active) {
    color: var(--glass-text-color);
    background: var(--glass-bg-surface-hover);
  }

  &.is-active {
    color: var(--glass-accent);
    font-weight: 600;
    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
  }

  &:disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
