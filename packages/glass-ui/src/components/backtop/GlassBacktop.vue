<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassBacktopProps } from './types'

const props = withDefaults(defineProps<GlassBacktopProps>(), {
  visibilityHeight: 200,
  right: undefined,
  bottom: undefined,
  target: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const visible = ref(false)
const targetEl = ref<HTMLElement | null>(null)

function toCssSize(value: number | string | undefined) {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

const backtopStyle = computed(() => {
  const base = accentStyle.value as Record<string, string>
  const right = toCssSize(props.right)
  const bottom = toCssSize(props.bottom)
  return {
    ...base,
    ...(right ? { right } : {}),
    ...(bottom ? { bottom } : {}),
  }
})

function resolveTarget() {
  if (typeof document === 'undefined' || !props.target) return null
  return document.querySelector<HTMLElement>(props.target)
}

function onScroll() {
  if (typeof window === 'undefined') return
  visible.value = (targetEl.value?.scrollTop ?? window.scrollY) >= props.visibilityHeight
}

function backToTop() {
  if (typeof window === 'undefined') return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const behavior = reduce ? 'auto' : 'smooth'
  if (targetEl.value) targetEl.value.scrollTo({ top: 0, behavior })
  else window.scrollTo({ top: 0, behavior })
}

onMounted(() => {
  targetEl.value = resolveTarget()
  onScroll()
})

useEventListener(
  () => targetEl.value ?? (typeof window !== 'undefined' ? window : undefined),
  'scroll',
  onScroll,
  { passive: true },
)
</script>

<template>
  <Transition name="gu-backtop-fade">
    <button
      v-if="visible"
      type="button"
      class="gu-backtop"
      :class="[themeClass, sizeClass]"
      :style="backtopStyle"
      :aria-label="t('backtop.label')"
      :title="t('backtop.label')"
      @click="backToTop"
    >
      <GlassIcon icon="ep:top" />
    </button>
  </Transition>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-backtop {
  @include mix.glass-surface;

  @include mix.glass-icon-button;

  position: fixed;
  right: var(--glass-space-lg);
  bottom: var(--glass-space-xl);
  z-index: var(--glass-z-backtop);
  width: var(--glass-control-height);
  height: var(--glass-control-height);
  border-radius: 50%;

  &:hover {
    border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-backtop-fade-enter-active,
.gu-backtop-fade-leave-active {
  @include mix.glass-fade-slide-transition;
}

.gu-backtop-fade-enter-from,
.gu-backtop-fade-leave-to {
  opacity: 0;
  transform: translateY(var(--glass-space-md));
}
</style>
