<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassPopper, useGlassPopperPosition } from '../../composables/useGlassPopper'
import { useGlassTimer } from '../../composables/useGlassTimer'
import type { GlassTooltipProps } from './types'

const props = withDefaults(defineProps<GlassTooltipProps>(), {
  content: '',
  placement: 'top',
  trigger: 'hover',
  disabled: false,
  showDelay: 0,
  hideDelay: 100,
  offset: 10,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const {
  themeClass,
  sizeClass,
  localThemeClass,
  localSizeClass,
  accentStyle,
} = useGlassConfig(props)

const triggerRef = useTemplateRef<HTMLElement>('triggerRef')
const tooltipId = useId()
const visible = ref(false)
const { position, updatePosition } = useGlassPopperPosition(
  triggerRef,
  () => props.placement,
  'translate(-50%, -100%)',
  () => props.offset,
)
const { clearTimer, scheduleTimer } = useGlassTimer()

function show() {
  if (props.disabled) return
  updatePosition()
  visible.value = true
}

function hide() {
  visible.value = false
}

function schedule(next: boolean) {
  clearTimer()
  if (props.disabled) return
  if (next) {
    if (props.showDelay > 0) scheduleTimer(show, props.showDelay)
    else show()
  } else if (props.hideDelay > 0) {
    scheduleTimer(hide, props.hideDelay)
  } else {
    hide()
  }
}

function onEnter() {
  if (props.trigger === 'hover') schedule(true)
}

function onLeave() {
  if (props.trigger === 'hover') schedule(false)
}

function onFocusIn() {
  if (props.trigger === 'focus' || props.trigger === 'hover') {
    clearTimer()
    show()
  }
}

function onFocusOut() {
  if (props.trigger === 'focus' || props.trigger === 'hover') schedule(false)
}

function onClick() {
  if (props.trigger !== 'click') return
  clearTimer()
  if (visible.value) hide()
  else show()
}

const tooltipStyle = computed(() => ({
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  transform: position.value.transform,
}))

useGlassPopper({
  triggerRef,
  visible,
  updatePosition,
  onClose: hide,
  outsideClick: props.trigger === 'click',
})
</script>

<template>
  <span
    ref="triggerRef"
    class="gu-tooltip__trigger"
    :class="[localThemeClass, localSizeClass]"
    :style="accentStyle"
    :aria-describedby="visible ? tooltipId : undefined"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @click="onClick"
  >
    <slot />
  </span>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-tooltip-fade">
      <div
        v-if="visible && !disabled"
        :id="tooltipId"
        class="gu-tooltip"
        :class="[themeClass, sizeClass, `is-${placement}`]"
        :style="[tooltipStyle, accentStyle]"
        role="tooltip"
      >
        <slot name="content">{{ content }}</slot>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tooltip__trigger {
  display: inline-flex;
}

.gu-tooltip {
  @include mix.glass-dropdown-surface;

  position: fixed;
  z-index: var(--glass-z-popper);
  max-width: var(--glass-tooltip-max-width);
  padding: var(--glass-space-xs) var(--glass-space-md);
  border-radius: var(--glass-radius);
  @include mix.glass-caption(var(--glass-text-color));
  pointer-events: none;
}

.gu-tooltip-fade-enter-active,
.gu-tooltip-fade-leave-active {
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-tooltip-fade-enter-from,
.gu-tooltip-fade-leave-to {
  opacity: 0;
}
</style>
