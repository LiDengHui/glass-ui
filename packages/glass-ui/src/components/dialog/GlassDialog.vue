<script setup lang="ts">
import { computed, useId } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassOverlay } from '../../composables/useGlassOverlay'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassDialogEmits, GlassDialogProps } from './types'

const props = withDefaults(defineProps<GlassDialogProps>(), {
  modelValue: false,
  title: undefined,
  width: 520,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  showClose: true,
  fullscreen: false,
  lockScroll: true,
  teleportTo: undefined,
})

const emit = defineEmits<GlassDialogEmits>()
const { themeClass, sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const dialogTitle = computed(() => props.title ?? t('dialog.title'))
const titleId = useId()

const visible = useGlassOverlay({
  props,
  emit,
  onOpen: () => emit('open'),
  onClose: () => emit('close'),
})
const closeDialog = visible.close
const onOverlayClick = visible.onOverlayClick
const dialogVisible = visible.visible

const widthValue = computed(() => (typeof props.width === 'number' ? `${props.width}px` : props.width))
</script>

<template>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-dialog" @after-leave="emit('closed')">
      <div
        v-if="dialogVisible"
        class="gu-dialog__overlay"
        :class="[themeClass, sizeClass, { 'is-fullscreen': fullscreen }]"
        :style="accentStyle"
        @click.self="onOverlayClick"
      >
        <div
          class="gu-dialog"
          :class="{ 'is-fullscreen': fullscreen }"
          :style="[{ width: fullscreen ? undefined : widthValue }, accentStyle]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
        >
          <div class="gu-dialog__header">
            <slot name="header">
              <h3 class="gu-dialog__title" :id="titleId">{{ dialogTitle }}</h3>
            </slot>
            <button
              v-if="showClose"
              type="button"
              class="gu-dialog__close"
              :aria-label="t('dialog.close')"
              @click="closeDialog"
            >
              <GlassIcon icon="ep:close" />
            </button>
          </div>
          <div class="gu-dialog__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="gu-dialog__footer">
            <slot name="footer" :close="closeDialog" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-dialog__overlay {
  @include mix.glass-modal-overlay;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--glass-space-xl);

  &.is-fullscreen {
    padding: 0;
  }
}

.gu-dialog {
  @include mix.glass-modal-panel;

  &.is-fullscreen {
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    border-radius: 0;

    .gu-dialog__body {
      flex: 1;
      min-height: 0;
    }
  }
}

.gu-dialog__header {
  @include mix.glass-modal-header;
}

.gu-dialog__title {
  @include mix.glass-modal-title;
}

.gu-dialog__close {
  @include mix.glass-modal-close;
}

.gu-dialog__body {
  @include mix.glass-modal-body;
}

.gu-dialog__footer {
  @include mix.glass-modal-footer;
}

.gu-dialog-enter-active,
.gu-dialog-leave-active {
  @include mix.glass-modal-transition('.gu-dialog');
}

.gu-dialog-enter-from,
.gu-dialog-leave-to {
  @include mix.glass-modal-enter-from('.gu-dialog', translateY(var(--glass-space-md)) scale(var(--glass-motion-scale)));
}
</style>
