<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useGlassPopper, useGlassPopperPosition } from '../../composables/useGlassPopper'
import { useGlassTimer } from '../../composables/useGlassTimer'
import type { GlassPopoverEmits, GlassPopoverProps } from './types'

const props = withDefaults(defineProps<GlassPopoverProps>(), {
  title: '',
  content: '',
  trigger: 'click',
  placement: 'bottom',
  width: undefined,
  offset: 10,
  disabled: false,
  visible: false,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassPopoverEmits>()
const {
  themeClass,
  sizeClass,
  localThemeClass,
  localSizeClass,
  accentStyle,
} = useGlassConfig(props)

const triggerRef = useTemplateRef<HTMLElement>('triggerRef')
const popperRef = useTemplateRef<HTMLElement>('popperRef')
const visible = useGlassModel<boolean>(props, emit, false, 'visible')
const { position, updatePosition } = useGlassPopperPosition(triggerRef, () => props.placement, 'translate(-50%, 0)', () => props.offset)
const { clearTimer, scheduleTimer } = useGlassTimer()

function setVisible(next: boolean) {
  if (props.disabled && next) return
  clearTimer()
  if (visible.value === next) return
  if (next) updatePosition()
  visible.value = next
  if (next) emit('open')
  else emit('close')
}

function schedule(next: boolean) {
  clearTimer()
  if (props.disabled) return
  if (next) setVisible(true)
  else scheduleTimer(() => setVisible(false), 120)
}

function onEnter() {
  if (props.trigger === 'hover') schedule(true)
}

function onLeave() {
  if (props.trigger === 'hover') schedule(false)
}

function onFocusIn() {
  if (props.trigger === 'focus') setVisible(true)
}

function onFocusOut() {
  if (props.trigger === 'focus') schedule(false)
}

function onClick() {
  if (props.trigger !== 'click') return
  setVisible(!visible.value)
}

const popperStyle = computed(() => {
  const width = typeof props.width === 'number' ? `${props.width}px` : props.width
  return {
    top: `${position.value.top}px`,
    left: `${position.value.left}px`,
    transform: position.value.transform,
    ...(width ? { width } : {}),
  }
})

useGlassPopper({
  triggerRef,
  panelRef: popperRef,
  visible,
  updatePosition,
  onClose: () => setVisible(false),
  outsideClick: props.trigger !== 'hover',
})
</script>

<template>
  <span
    ref="triggerRef"
    class="gu-popover__trigger"
    :class="[localThemeClass, localSizeClass]"
    :style="accentStyle"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @click="onClick"
  >
    <slot />
  </span>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-popover-fade">
      <div
        v-if="visible && !disabled"
        ref="popperRef"
        class="gu-popover"
        :class="[themeClass, sizeClass, `is-${placement}`]"
        :style="[popperStyle, accentStyle]"
        role="dialog"
      >
        <div v-if="title || $slots.title" class="gu-popover__title">
          <slot name="title">{{ title }}</slot>
        </div>
        <div class="gu-popover__content">
          <slot name="content">{{ content }}</slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-popover__trigger {
  display: inline-flex;
}

.gu-popover {
  @include mix.glass-dropdown-surface;

  position: fixed;
  z-index: var(--glass-z-popper);
  min-width: calc(var(--glass-control-height) * 5);
  max-width: var(--glass-tooltip-max-width);
  padding: var(--glass-space-md);
  border-radius: var(--glass-radius);
  @include mix.glass-caption(var(--glass-text-color));
}

.gu-popover__title {
  margin-bottom: var(--glass-space-xs);
  font-size: var(--glass-font-size);
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-popover__content {
  color: var(--glass-text-color);
}

.gu-popover-fade-enter-active,
.gu-popover-fade-leave-active {
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-popover-fade-enter-from,
.gu-popover-fade-leave-to {
  opacity: 0;
}
</style>
