<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useEventListener, useScrollLock } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useOverlayStack } from '../../composables/useOverlayStack'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassImageEmits, GlassImageProps } from './types'

const props = withDefaults(defineProps<GlassImageProps>(), {
  src: '',
  alt: '',
  fit: 'fill',
  width: undefined,
  height: undefined,
  lazy: false,
  preview: true,
  previewSrcList: () => [],
  initialIndex: 0,
  hideOnClickModal: true,
  previewTeleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassImageEmits>()
const {
  localThemeClass,
  localSizeClass,
  accentStyle,
  themeClass: resolvedThemeClass,
  sizeClass: resolvedSizeClass,
} = useGlassConfig(props)
const { t } = useI18n()
const failed = ref(false)
const previewVisible = ref(false)
const previewIndex = ref(0)
const previewId = Symbol('glass-image-preview')
const { isTopmost } = useOverlayStack(previewId, previewVisible)
const bodyTarget = computed<HTMLElement | undefined>(() =>
  typeof document !== 'undefined' ? document.body : undefined,
)
const scrollLocked = useScrollLock(bodyTarget)

const previewList = computed(() => {
  const list = props.previewSrcList.filter(Boolean)
  return list.length ? list : props.src ? [props.src] : []
})

const previewSrc = computed(() => previewList.value[previewIndex.value] ?? '')

function toCssSize(value: string | number | undefined) {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

const imageStyle = computed(() => ({
  ...(toCssSize(props.width) ? { width: toCssSize(props.width) } : {}),
  ...(toCssSize(props.height) ? { height: toCssSize(props.height) } : {}),
}))

const imgStyle = computed(() => ({ objectFit: props.fit }))

function onLoad(event: Event) {
  failed.value = false
  emit('load', event)
}

function onError(event: Event) {
  failed.value = true
  emit('error', event)
}

function openPreview() {
  if (!props.preview || !previewList.value.length) return
  previewIndex.value = Math.min(
    Math.max(0, props.initialIndex),
    Math.max(0, previewList.value.length - 1),
  )
  previewVisible.value = true
  emit('previewOpen', previewIndex.value)
}

function closePreview() {
  if (!previewVisible.value) return
  previewVisible.value = false
  emit('previewClose')
}

function stepPreview(offset: number) {
  const count = previewList.value.length
  if (count < 2) return
  previewIndex.value = ((previewIndex.value + offset) % count + count) % count
}

watch(previewVisible, (visible) => {
  scrollLocked.value = visible
})

useEventListener(
  () => (typeof document !== 'undefined' ? document : undefined),
  'keydown',
  (event: KeyboardEvent) => {
    if (!previewVisible.value || !isTopmost() || event.isComposing) return
    if (event.key === 'Escape') closePreview()
    else if (event.key === 'ArrowLeft') stepPreview(-1)
    else if (event.key === 'ArrowRight') stepPreview(1)
  },
)
</script>

<template>
  <div
    class="gu-image"
    :class="[localThemeClass, localSizeClass, { 'is-previewable': preview, 'is-error': failed }]"
    :style="[imageStyle, accentStyle]"
    :role="preview ? 'button' : undefined"
    :tabindex="preview ? 0 : undefined"
    :aria-label="preview ? t('image.preview') : undefined"
    @click="openPreview"
    @keydown.enter.prevent="openPreview"
    @keydown.space.prevent="openPreview"
  >
    <img
      v-if="!failed"
      class="gu-image__img"
      :src="src"
      :alt="alt"
      :loading="lazy ? 'lazy' : 'eager'"
      decoding="async"
      :style="imgStyle"
      @load="onLoad"
      @error="onError"
    />
    <div v-else class="gu-image__error">
      <slot name="error">
        <GlassIcon icon="ep:picture" />
        <span>{{ t('image.loadError') }}</span>
      </slot>
    </div>
    <div v-if="preview && previewList.length" class="gu-image__mask" aria-hidden="true">
      <GlassIcon icon="ep:zoom-in" />
    </div>
  </div>

  <Teleport :to="previewTeleportTo ?? 'body'" defer>
    <Transition name="gu-image-preview">
      <div
        v-if="previewVisible"
        class="gu-image-preview"
        :class="[resolvedThemeClass, resolvedSizeClass]"
        :style="accentStyle"
        role="dialog"
        aria-modal="true"
        :aria-label="t('image.preview')"
        @click.self="hideOnClickModal && closePreview()"
      >
        <div class="gu-image-preview__toolbar">
          <button
            type="button"
            class="gu-image-preview__action"
            :aria-label="t('image.close')"
            @click="closePreview"
          >
            <GlassIcon icon="ep:close" />
          </button>
        </div>
        <button
          v-if="previewList.length > 1"
          type="button"
          class="gu-image-preview__arrow is-prev"
          :aria-label="t('image.prev')"
          @click="stepPreview(-1)"
        >
          <GlassIcon icon="ep:arrow-left" />
        </button>
        <img class="gu-image-preview__img" :src="previewSrc" :alt="alt" />
        <button
          v-if="previewList.length > 1"
          type="button"
          class="gu-image-preview__arrow is-next"
          :aria-label="t('image.next')"
          @click="stepPreview(1)"
        >
          <GlassIcon icon="ep:arrow-right" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-image {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  overflow: hidden;
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius);
  background: var(--glass-bg-surface);
  color: var(--glass-text-secondary);
  font-size: var(--glass-font-size);
  vertical-align: middle;

  &.is-previewable {
    cursor: zoom-in;

    &:hover .gu-image__mask,
    &:focus-visible .gu-image__mask {
      opacity: 1;
    }

    &:focus-visible {
      @include mix.glass-focus-ring;
    }
  }
}

.gu-image__img {
  display: block;
  width: 100%;
  height: 100%;
}

.gu-image__error {
  @include mix.glass-caption;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--glass-space-xs);
  padding: var(--glass-space-md);
  text-align: center;
}

.gu-image__mask {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--glass-bg-surface-strong) 70%, transparent);
  color: var(--glass-accent);
  font-size: var(--glass-font-xl);
  opacity: 0;
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-image-preview {
  @include mix.glass-modal-overlay;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--glass-space-md);
  padding: var(--glass-space-xl);
}

.gu-image-preview__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-lg);
  box-shadow: var(--glass-shadow-elevation);
}

.gu-image-preview__toolbar {
  position: absolute;
  top: var(--glass-space-lg);
  right: var(--glass-space-lg);
  display: flex;
  gap: var(--glass-gap);
}

.gu-image-preview__action,
.gu-image-preview__arrow {
  @include mix.glass-circle-surface;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--glass-control-height);
  height: var(--glass-control-height);
  padding: 0;
  cursor: pointer;

  &:hover {
    color: var(--glass-accent);
    background: var(--glass-bg-surface-strong);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-image-preview__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);

  &.is-prev {
    left: var(--glass-space-lg);
  }

  &.is-next {
    right: var(--glass-space-lg);
  }
}

.gu-image-preview-enter-active,
.gu-image-preview-leave-active {
  transition: opacity var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-image-preview-enter-from,
.gu-image-preview-leave-to {
  opacity: 0;
}
</style>
