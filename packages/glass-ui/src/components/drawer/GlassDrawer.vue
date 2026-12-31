<script setup lang="ts">
import { computed, useId } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassOverlay } from '../../composables/useGlassOverlay'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassDrawerEmits, GlassDrawerProps } from './types'

const props = withDefaults(defineProps<GlassDrawerProps>(), {
  modelValue: false,
  title: undefined,
  side: 'right',
  drawerSize: undefined,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  showClose: true,
  fullscreen: false,
  lockScroll: true,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassDrawerEmits>()
const { themeClass, sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const drawerTitle = computed(() => props.title ?? t('drawer.title'))
const titleId = useId()

const overlay = useGlassOverlay({
  props,
  emit,
  onOpen: () => emit('open'),
  onClose: () => emit('close'),
})
const drawerVisible = overlay.visible
const closeDrawer = overlay.close
const onOverlayClick = overlay.onOverlayClick

const isHorizontal = computed(() => props.side === 'left' || props.side === 'right')
const drawerStyle = computed(() => {
  if (props.drawerSize === undefined) return {}
  const value = typeof props.drawerSize === 'number' ? `${props.drawerSize}px` : props.drawerSize
  return isHorizontal.value ? { width: value } : { height: value }
})

const isFullscreen = computed(() => {
  if (props.fullscreen) return true
  if (props.drawerSize === undefined) return false
  const size = String(props.drawerSize).trim()
  if (size === '100%') return true
  return size === (isHorizontal.value ? '100vw' : '100vh')
})
</script>

<template>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-drawer" @after-leave="emit('closed')">
      <div
        v-if="drawerVisible"
        class="gu-drawer__overlay"
        :class="[themeClass, sizeClass, `is-${side}`, { 'is-fullscreen': isFullscreen }]"
        :style="accentStyle"
        @click.self="onOverlayClick"
      >
        <div
          class="gu-drawer"
          :class="[`is-${side}`, { 'is-fullscreen': isFullscreen }]"
          :style="[drawerStyle, accentStyle]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
        >
          <div class="gu-drawer__header">
            <slot name="header">
              <h3 class="gu-drawer__title" :id="titleId">{{ drawerTitle }}</h3>
            </slot>
            <button
              v-if="showClose"
              type="button"
              class="gu-drawer__close"
              :aria-label="t('drawer.close')"
              @click="closeDrawer"
            >
              <GlassIcon icon="ep:close" />
            </button>
          </div>
          <div class="gu-drawer__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="gu-drawer__footer">
            <slot name="footer" :close="closeDrawer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-drawer__overlay {
  @include mix.glass-modal-overlay;

  display: flex;
  padding: var(--glass-space-lg);

  &.is-right {
    justify-content: flex-end;
  }

  &.is-left {
    justify-content: flex-start;
  }

  &.is-top {
    align-items: flex-start;
  }

  &.is-bottom {
    align-items: flex-end;
  }

  &.is-fullscreen {
    padding: 0;
  }
}

.gu-drawer {
  @include mix.glass-modal-panel;

  &.is-left,
  &.is-right {
    width: var(--glass-drawer-width);
    height: 100%;
  }

  &.is-top,
  &.is-bottom {
    width: 100%;
    height: var(--glass-drawer-height);
  }

  &.is-fullscreen {
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    border-radius: 0;
  }
}

.gu-drawer__header {
  @include mix.glass-modal-header;
}

.gu-drawer__title {
  @include mix.glass-modal-title;
}

.gu-drawer__close {
  @include mix.glass-modal-close;
}

.gu-drawer__body {
  @include mix.glass-modal-body;

  flex: 1;
}

.gu-drawer__footer {
  @include mix.glass-modal-footer;
}

.gu-drawer-enter-active,
.gu-drawer-leave-active {
  @include mix.glass-modal-transition('.gu-drawer');
}

.gu-drawer-enter-from,
.gu-drawer-leave-to {
  opacity: 0;

  &.is-right .gu-drawer {
    transform: translateX(100%);
  }

  &.is-left .gu-drawer {
    transform: translateX(-100%);
  }

  &.is-top .gu-drawer {
    transform: translateY(-100%);
  }

  &.is-bottom .gu-drawer {
    transform: translateY(100%);
  }
}
</style>
