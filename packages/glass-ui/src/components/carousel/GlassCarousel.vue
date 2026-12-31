<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { useIntervalFn } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import { GlassCarouselKey, type GlassCarouselItemContext } from './context'
import type { GlassCarouselEmits, GlassCarouselProps } from './types'

const props = withDefaults(defineProps<GlassCarouselProps>(), {
  modelValue: 0,
  height: undefined,
  autoplay: true,
  interval: 3000,
  loop: true,
  arrow: 'hover',
  indicatorPosition: 'inside',
  pauseOnHover: true,
  trigger: 'click',
  direction: 'horizontal',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassCarouselEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const model = useGlassModel<number>(props, emit, 0)
const items = ref<GlassCarouselItemContext[]>([])
const hovering = ref(false)

function normalize(value: number, count: number) {
  if (!count) return 0
  if (props.loop) return ((value % count) + count) % count
  return Math.min(count - 1, Math.max(0, value))
}

const activeIndex = computed(() => normalize(model.value, items.value.length))
const itemCount = computed(() => items.value.length)

function register(item: GlassCarouselItemContext) {
  if (items.value.some((current) => current.id === item.id)) return
  items.value = [...items.value, item]
}

function unregister(id: string) {
  items.value = items.value.filter((item) => item.id !== id)
}

provide(GlassCarouselKey, { activeIndex, itemCount, register, unregister })

watch(
  () => items.value.length,
  (count) => {
    if (count) model.value = normalize(model.value, count)
  },
)

function goTo(index: number) {
  const count = items.value.length
  if (!count) return
  const next = normalize(index, count)
  const prev = activeIndex.value
  if (next === prev) return
  model.value = next
  emit('change', next, prev)
}

function prev() {
  if (activeIndex.value === 0 && !props.loop) return
  goTo(activeIndex.value - 1)
}

function next() {
  if (activeIndex.value === items.value.length - 1 && !props.loop) return
  goTo(activeIndex.value + 1)
}

const { pause, resume } = useIntervalFn(
  () => {
    if (items.value.length > 1) next()
  },
  () => props.interval,
  { immediate: false },
)

watch(
  [() => props.autoplay, () => props.interval, () => items.value.length, hovering, () => props.pauseOnHover],
  () => {
    if (props.autoplay && items.value.length > 1 && !(props.pauseOnHover && hovering.value)) resume()
    else pause()
  },
  { immediate: true },
)

function onEnter() {
  if (props.pauseOnHover) hovering.value = true
}

function onLeave() {
  if (props.pauseOnHover) hovering.value = false
}

function onIndicatorEnter(index: number) {
  if (props.trigger === 'hover') goTo(index)
}

const viewportStyle = computed(() => (props.height ? { height: props.height } : undefined))
const trackStyle = computed(() => ({
  transform:
    props.direction === 'vertical'
      ? `translateY(-${activeIndex.value * 100}%)`
      : `translateX(-${activeIndex.value * 100}%)`,
}))
const prevDisabled = computed(() => !props.loop && activeIndex.value === 0)
const nextDisabled = computed(() => !props.loop && activeIndex.value >= items.value.length - 1)
</script>

<template>
  <div
    class="gu-carousel"
    :class="[
      themeClass,
      sizeClass,
      `is-${direction}`,
      `is-arrow-${arrow}`,
      `is-indicators-${indicatorPosition}`,
    ]"
    :style="accentStyle"
    role="region"
    :aria-label="t('carousel.label')"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <div class="gu-carousel__viewport" :style="viewportStyle">
      <div class="gu-carousel__track" :style="trackStyle">
        <slot />
      </div>
    </div>

    <template v-if="arrow !== 'never'">
      <button
        type="button"
        class="gu-carousel__arrow is-prev"
        :disabled="prevDisabled"
        :aria-label="t('carousel.prev')"
        @click="prev"
      >
        <GlassIcon :icon="direction === 'vertical' ? 'ep:arrow-up' : 'ep:arrow-left'" />
      </button>
      <button
        type="button"
        class="gu-carousel__arrow is-next"
        :disabled="nextDisabled"
        :aria-label="t('carousel.next')"
        @click="next"
      >
        <GlassIcon :icon="direction === 'vertical' ? 'ep:arrow-down' : 'ep:arrow-right'" />
      </button>
    </template>

    <div
      v-if="indicatorPosition !== 'none' && items.length > 1"
      class="gu-carousel__indicators"
      role="tablist"
      :aria-label="t('carousel.label')"
    >
      <button
        v-for="(item, index) in items"
        :key="item.id"
        type="button"
        class="gu-carousel__indicator"
        :class="{ 'is-active': index === activeIndex }"
        role="tab"
        :aria-selected="index === activeIndex"
        :aria-label="t('carousel.goTo', { index: index + 1 })"
        :title="item.label"
        @click="goTo(index)"
        @mouseenter="onIndicatorEnter(index)"
      ></button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-carousel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.gu-carousel__viewport {
  position: relative;
  width: 100%;
  height: calc(var(--glass-control-height) * 8);
  overflow: hidden;
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-lg);
  background: var(--glass-bg-surface);
}

.gu-carousel__track {
  display: flex;
  height: 100%;
  transition: transform var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-carousel.is-vertical .gu-carousel__track {
  flex-direction: column;
}

.gu-carousel__arrow {
  @include mix.glass-circle-surface;

  position: absolute;
  top: 50%;
  z-index: var(--glass-z-base);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--glass-control-height) * 0.85);
  height: calc(var(--glass-control-height) * 0.85);
  padding: 0;
  transform: translateY(-50%);
  cursor: pointer;
  opacity: 0;
  transition:
    opacity var(--glass-motion-fast) var(--glass-ease-standard),
    background-color var(--glass-motion-fast) var(--glass-ease-standard),
    color var(--glass-motion-fast) var(--glass-ease-standard);

  &.is-prev {
    left: var(--glass-space-sm);
  }

  &.is-next {
    right: var(--glass-space-sm);
  }

  &:hover:not(:disabled) {
    color: var(--glass-accent);
    background: var(--glass-bg-surface-strong);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &:disabled {
    @include mix.glass-disabled;
  }
}

.gu-carousel.is-arrow-always .gu-carousel__arrow,
.gu-carousel:hover .gu-carousel__arrow {
  opacity: 1;
}

.gu-carousel.is-vertical .gu-carousel__arrow {
  top: auto;
  left: 50%;
  transform: translateX(-50%);

  &.is-prev {
    top: var(--glass-space-sm);
  }

  &.is-next {
    top: auto;
    right: auto;
    bottom: var(--glass-space-sm);
  }
}

.gu-carousel__indicators {
  display: flex;
  justify-content: center;
  gap: var(--glass-space-xs);
  margin-top: var(--glass-space-sm);
}

.gu-carousel.is-indicators-inside .gu-carousel__indicators {
  position: absolute;
  right: 0;
  bottom: var(--glass-space-sm);
  left: 0;
  z-index: var(--glass-z-base);
  margin-top: 0;
}

.gu-carousel__indicator {
  width: calc(var(--glass-space-sm) * 1.6);
  height: calc(var(--glass-space-xs) * 0.9);
  padding: 0;
  border: none;
  border-radius: var(--glass-radius-pill);
  background: color-mix(in srgb, var(--glass-text-color) 35%, transparent);
  cursor: pointer;
  transition:
    width var(--glass-motion-fast) var(--glass-ease-standard),
    background-color var(--glass-motion-fast) var(--glass-ease-standard);

  &.is-active {
    width: calc(var(--glass-space-sm) * 2.8);
    background: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
