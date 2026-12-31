<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassInfiniteScrollEmits, GlassInfiniteScrollProps } from './types'

const props = withDefaults(defineProps<GlassInfiniteScrollProps>(), {
  height: undefined,
  distance: 60,
  disabled: false,
  loading: false,
  finished: false,
  immediate: false,
  loadingText: undefined,
  finishedText: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassInfiniteScrollEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const rootRef = ref<HTMLElement | null>(null)
const triggered = ref(false)

const containerStyle = computed(() => {
  if (props.height === undefined) return undefined
  const height = typeof props.height === 'number' ? `${props.height}px` : props.height
  return { height }
})

function nearBottom(el: HTMLElement) {
  return el.scrollHeight - el.scrollTop - el.clientHeight <= props.distance
}

function tryLoad() {
  if (props.disabled || props.loading || props.finished) return
  if (triggered.value) return
  triggered.value = true
  emit('load')
}

function onScroll(event: Event) {
  const el = event.currentTarget as HTMLElement
  if (!nearBottom(el)) {
    triggered.value = false
    return
  }
  tryLoad()
}

watch(
  () => props.loading,
  (loading) => {
    if (!loading) triggered.value = false
  },
)

onMounted(() => {
  if (!props.immediate || !rootRef.value) return
  if (rootRef.value.scrollHeight <= rootRef.value.clientHeight) tryLoad()
})
</script>

<template>
  <div
    ref="rootRef"
    class="gu-infinite-scroll"
    :class="[themeClass, sizeClass]"
    :style="[containerStyle, accentStyle]"
    role="region"
    tabindex="0"
    :aria-busy="loading"
    @scroll="onScroll"
  >
    <div class="gu-infinite-scroll__content">
      <slot />
    </div>
    <div v-if="loading || finished" class="gu-infinite-scroll__status" aria-live="polite">
      <template v-if="loading">
        <GlassIcon class="gu-infinite-scroll__spinner" icon="ep:loading" spin />
        <span>{{ loadingText ?? t('infiniteScroll.loading') }}</span>
      </template>
      <template v-else>
        <span>{{ finishedText ?? t('infiniteScroll.finished') }}</span>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-infinite-scroll {
  @include mix.glass-surface;
  @include mix.glass-scrollbar;

  width: 100%;
  max-width: 100%;
  height: calc(var(--glass-control-height) * 8);
  overflow-y: auto;
  border-radius: var(--glass-radius);
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-infinite-scroll__content {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
  padding: var(--glass-space-sm);
}

.gu-infinite-scroll__status {
  @include mix.glass-caption;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--glass-space-xs);
  padding: var(--glass-space-sm);
  text-align: center;
}

.gu-infinite-scroll__spinner {
  color: var(--glass-accent);
}
</style>
