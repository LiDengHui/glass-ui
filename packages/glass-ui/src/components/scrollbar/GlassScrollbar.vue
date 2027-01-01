<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { useResizeObserver } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import type {
  GlassScrollbarAxis,
  GlassScrollbarEmits,
  GlassScrollbarExpose,
  GlassScrollbarProps,
  GlassScrollbarScrollPayload,
} from './types'

interface ThumbState {
  visible: boolean
  size: number
  offset: number
  track: number
}

interface DragState {
  axis: GlassScrollbarAxis
  start: number
  scrollStart: number
  maxOffset: number
  maxScroll: number
}

const SCROLL_HIDE_DELAY = 800

const props = withDefaults(defineProps<GlassScrollbarProps>(), {
  height: undefined,
  maxHeight: undefined,
  visibility: 'always',
  minThumbSize: 28,
  focusable: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassScrollbarEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)

const wrapRef = useTemplateRef<HTMLDivElement>('wrapRef')
const contentRef = useTemplateRef<HTMLDivElement>('contentRef')

const vertical = ref<ThumbState>({ visible: false, size: 0, offset: 0, track: 0 })
const horizontal = ref<ThumbState>({ visible: false, size: 0, offset: 0, track: 0 })
const hovered = ref(false)
const scrolling = ref(false)
const dragging = ref<GlassScrollbarAxis | null>(null)
let dragState: DragState | null = null
let scrollTimer: ReturnType<typeof setTimeout> | undefined

function toCssSize(value: number | string | undefined) {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

const containerStyle = computed(() => {
  const style: Record<string, string> = {}
  const height = toCssSize(props.height)
  const maxHeight = toCssSize(props.maxHeight)
  if (height) style.height = height
  if (maxHeight) style.maxHeight = maxHeight
  return style
})

const barsActive = computed(() => {
  if (props.visibility === 'always') return true
  if (dragging.value) return true
  if (props.visibility === 'hover') return hovered.value
  return scrolling.value
})

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function measureAxis(client: number, scroll: number, position: number): ThumbState {
  if (client <= 0 || scroll <= client + 1) {
    return { visible: false, size: 0, offset: 0, track: 0 }
  }
  const size = Math.min(client, Math.max(props.minThumbSize, Math.round((client * client) / scroll)))
  const maxOffset = client - size
  const maxScroll = scroll - client
  const offset = maxScroll > 0 ? clamp((position / maxScroll) * maxOffset, 0, maxOffset) : 0
  return { visible: true, size, offset, track: client }
}

function update() {
  const wrap = wrapRef.value
  if (!wrap) return
  vertical.value = measureAxis(wrap.clientHeight, wrap.scrollHeight, wrap.scrollTop)
  horizontal.value = measureAxis(wrap.clientWidth, wrap.scrollWidth, wrap.scrollLeft)
}

function scrollPayload(wrap: HTMLElement): GlassScrollbarScrollPayload {
  return {
    scrollTop: wrap.scrollTop,
    scrollLeft: wrap.scrollLeft,
    scrollHeight: wrap.scrollHeight,
    scrollWidth: wrap.scrollWidth,
    clientHeight: wrap.clientHeight,
    clientWidth: wrap.clientWidth,
  }
}

function scheduleScrollHide() {
  if (scrollTimer !== undefined) clearTimeout(scrollTimer)
  scrolling.value = true
  scrollTimer = setTimeout(() => {
    scrollTimer = undefined
    scrolling.value = false
  }, SCROLL_HIDE_DELAY)
}

function onScroll(event: Event) {
  const wrap = wrapRef.value ?? (event.currentTarget as HTMLElement | null)
  if (!wrap) return
  update()
  emit('scroll', scrollPayload(wrap))
  if (props.visibility === 'scroll') scheduleScrollHide()
}

function scrollTo(options: ScrollToOptions | number, y?: number) {
  const wrap = wrapRef.value
  if (!wrap) return
  const target: ScrollToOptions =
    typeof options === 'number' ? { left: options, top: y ?? wrap.scrollTop } : options
  if (typeof wrap.scrollTo === 'function') {
    wrap.scrollTo(target)
  } else {
    if (typeof target.left === 'number') wrap.scrollLeft = target.left
    if (typeof target.top === 'number') wrap.scrollTop = target.top
  }
  update()
}

function setScrollTop(value: number) {
  const wrap = wrapRef.value
  if (!wrap) return
  wrap.scrollTop = value
  update()
}

function setScrollLeft(value: number) {
  const wrap = wrapRef.value
  if (!wrap) return
  wrap.scrollLeft = value
  update()
}

function scrollToTop() {
  const wrap = wrapRef.value
  if (!wrap) return
  wrap.scrollTop = 0
  update()
}

function scrollToBottom() {
  const wrap = wrapRef.value
  if (!wrap) return
  wrap.scrollTop = wrap.scrollHeight
  update()
}

function axisMetrics(axis: GlassScrollbarAxis) {
  const wrap = wrapRef.value
  if (!wrap) return null
  const state = axis === 'vertical' ? vertical.value : horizontal.value
  return {
    wrap,
    maxOffset: state.track - state.size,
    maxScroll: axis === 'vertical' ? wrap.scrollHeight - wrap.clientHeight : wrap.scrollWidth - wrap.clientWidth,
  }
}

function onTrackPointerDown(axis: GlassScrollbarAxis, event: PointerEvent) {
  if (event.target !== event.currentTarget) return
  const metrics = axisMetrics(axis)
  if (!metrics || metrics.maxOffset <= 0 || metrics.maxScroll <= 0) return
  event.preventDefault()
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const state = axis === 'vertical' ? vertical.value : horizontal.value
  const pointer = axis === 'vertical' ? event.clientY - rect.top : event.clientX - rect.left
  const offset = clamp(pointer - state.size / 2, 0, metrics.maxOffset)
  const target = (offset / metrics.maxOffset) * metrics.maxScroll
  if (axis === 'vertical') metrics.wrap.scrollTop = target
  else metrics.wrap.scrollLeft = target
  update()
  emit('scroll', scrollPayload(metrics.wrap))
}

function startDrag(axis: GlassScrollbarAxis, event: PointerEvent) {
  const metrics = axisMetrics(axis)
  if (!metrics || metrics.maxOffset <= 0) return
  event.preventDefault()
  event.stopPropagation()
  dragState = {
    axis,
    start: axis === 'vertical' ? event.clientY : event.clientX,
    scrollStart: axis === 'vertical' ? metrics.wrap.scrollTop : metrics.wrap.scrollLeft,
    maxOffset: metrics.maxOffset,
    maxScroll: metrics.maxScroll,
  }
  dragging.value = axis
  const thumb = event.currentTarget as HTMLElement | null
  if (thumb && event.pointerId !== undefined) thumb.setPointerCapture?.(event.pointerId)
}

function onDragMove(event: PointerEvent) {
  const wrap = wrapRef.value
  const state = dragState
  if (!wrap || !state || state.maxOffset <= 0) return
  const current = state.axis === 'vertical' ? event.clientY : event.clientX
  const next = clamp(
    state.scrollStart + ((current - state.start) / state.maxOffset) * state.maxScroll,
    0,
    state.maxScroll,
  )
  if (state.axis === 'vertical') wrap.scrollTop = next
  else wrap.scrollLeft = next
  update()
  emit('scroll', scrollPayload(wrap))
}

function endDrag(event?: PointerEvent) {
  const thumb = event?.currentTarget as HTMLElement | null
  if (thumb && event && event.pointerId !== undefined && thumb.hasPointerCapture?.(event.pointerId)) {
    thumb.releasePointerCapture(event.pointerId)
  }
  dragState = null
  dragging.value = null
}

const verticalStyle = computed(() => ({
  height: `${vertical.value.size}px`,
  transform: `translateY(${vertical.value.offset}px)`,
}))

const horizontalStyle = computed(() => ({
  width: `${horizontal.value.size}px`,
  transform: `translateX(${horizontal.value.offset}px)`,
}))

onMounted(() => {
  update()
  void nextTick(update)
})

useResizeObserver(wrapRef, update)
useResizeObserver(contentRef, update)

onBeforeUnmount(() => {
  if (scrollTimer !== undefined) clearTimeout(scrollTimer)
})

defineExpose<GlassScrollbarExpose>({
  getWrap: () => wrapRef.value,
  scrollTo,
  scrollToTop,
  scrollToBottom,
  setScrollTop,
  setScrollLeft,
  update,
})
</script>

<template>
  <div
    class="gu-scrollbar"
    :class="[themeClass, sizeClass]"
    :style="[containerStyle, accentStyle]"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
  >
    <div
      ref="wrapRef"
      class="gu-scrollbar__wrap"
      :tabindex="focusable ? 0 : undefined"
      @scroll="onScroll"
    >
      <div ref="contentRef" class="gu-scrollbar__content">
        <slot />
      </div>
    </div>
    <div
      v-if="vertical.visible"
      class="gu-scrollbar__bar is-vertical"
      :class="{ 'is-active': barsActive }"
      aria-hidden="true"
      @pointerdown="onTrackPointerDown('vertical', $event)"
    >
      <div
        class="gu-scrollbar__thumb"
        :class="{ 'is-dragging': dragging === 'vertical' }"
        :style="verticalStyle"
        @pointerdown="startDrag('vertical', $event)"
        @pointermove="onDragMove"
        @pointerup="endDrag"
        @pointercancel="endDrag"
      />
    </div>
    <div
      v-if="horizontal.visible"
      class="gu-scrollbar__bar is-horizontal"
      :class="{ 'is-active': barsActive }"
      aria-hidden="true"
      @pointerdown="onTrackPointerDown('horizontal', $event)"
    >
      <div
        class="gu-scrollbar__thumb"
        :class="{ 'is-dragging': dragging === 'horizontal' }"
        :style="horizontalStyle"
        @pointerdown="startDrag('horizontal', $event)"
        @pointermove="onDragMove"
        @pointerup="endDrag"
        @pointercancel="endDrag"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-scrollbar {
  position: relative;
  width: 100%;
  max-width: 100%;
  height: 100%;
  min-height: 0;
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.gu-scrollbar__wrap {
  width: 100%;
  height: 100%;
  overflow: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-scrollbar__content {
  min-width: 0;
}

.gu-scrollbar__bar {
  position: absolute;
  z-index: var(--glass-z-base);
  border-radius: var(--glass-radius-pill);
  opacity: 0;
  touch-action: none;
  transition: opacity var(--glass-motion-normal) var(--glass-ease-standard);

  &.is-active {
    opacity: 1;
  }

  &.is-vertical {
    top: 0;
    right: 0;
    bottom: 0;
    width: var(--glass-scrollbar-size);
  }

  &.is-horizontal {
    right: 0;
    bottom: 0;
    left: 0;
    height: var(--glass-scrollbar-size);
  }
}

.gu-scrollbar__thumb {
  @include mix.glass-scrollbar-thumb;
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  cursor: default;
  transition: background-color var(--glass-motion-fast) var(--glass-ease-standard);

  .is-vertical & {
    width: 100%;
  }

  .is-horizontal & {
    height: 100%;
  }

  &.is-dragging {
    background-color: var(--glass-scrollbar-thumb-active);
  }
}
</style>
