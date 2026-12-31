<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useGlassPopper } from '../../composables/useGlassPopper'
import { useGlassTimer } from '../../composables/useGlassTimer'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassDropdownEmits, GlassDropdownItem, GlassDropdownProps } from './types'

const props = withDefaults(defineProps<GlassDropdownProps>(), {
  items: () => [],
  trigger: 'click',
  placement: 'bottom-start',
  disabled: false,
  visible: false,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassDropdownEmits>()
const {
  themeClass,
  sizeClass,
  localThemeClass,
  localSizeClass,
  accentStyle,
} = useGlassConfig(props)

const triggerRef = useTemplateRef<HTMLElement>('triggerRef')
const panelRef = useTemplateRef<HTMLElement>('panelRef')
const visible = useGlassModel<boolean>(props, emit, false, 'visible')
const position = ref({ top: 0, left: 0, transform: 'translate(0, 0)', minWidth: '0px' })
const { clearTimer, scheduleTimer } = useGlassTimer()

function updatePosition() {
  const el = triggerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const gap = 10
  const end = props.placement === 'bottom-end'
  position.value = {
    top: rect.bottom + gap,
    left: end ? rect.right : rect.left,
    transform: end ? 'translate(-100%, 0)' : 'translate(0, 0)',
    minWidth: `${rect.width}px`,
  }
}

function setVisible(next: boolean) {
  if (props.disabled && next) return
  clearTimer()
  if (visible.value === next) return
  if (next) updatePosition()
  visible.value = next
  emit('visible-change', next)
}

function onEnter() {
  if (props.trigger === 'hover') setVisible(true)
}

function onLeave() {
  if (props.trigger !== 'hover') return
  clearTimer()
  scheduleTimer(() => setVisible(false), 120)
}

function onTriggerClick() {
  if (props.trigger !== 'click') return
  setVisible(!visible.value)
}

function choose(item: GlassDropdownItem) {
  if (item.disabled) return
  emit('command', item.command ?? item.label)
  setVisible(false)
}

const panelStyle = computed(() => ({
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  transform: position.value.transform,
  minWidth: position.value.minWidth,
}))

useGlassPopper({
  triggerRef,
  panelRef,
  visible,
  updatePosition,
  onClose: () => setVisible(false),
})
</script>

<template>
  <span
    ref="triggerRef"
    class="gu-dropdown"
    :class="[localThemeClass, localSizeClass]"
    :style="accentStyle"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @click="onTriggerClick"
  >
    <slot />
  </span>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-dropdown-fade">
      <div
        v-if="visible && !disabled"
        ref="panelRef"
        class="gu-dropdown__panel"
        :class="[themeClass, sizeClass]"
        :style="[panelStyle, accentStyle]"
        role="menu"
      >
        <button
          v-for="(item, index) in items"
          :key="index"
          type="button"
          class="gu-dropdown__item"
          :class="{ 'is-disabled': item.disabled, 'is-divided': item.divided }"
          role="menuitem"
          :disabled="item.disabled"
          @click="choose(item)"
        >
          <GlassIcon v-if="item.icon" class="gu-dropdown__icon" :icon="item.icon" />
          <span>{{ item.label }}</span>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-dropdown {
  display: inline-flex;
}

.gu-dropdown__panel {
  @include mix.glass-dropdown-surface;

  position: fixed;
  z-index: var(--glass-z-popper);
  display: flex;
  flex-direction: column;
  @include mix.glass-compact-panel;
}

.gu-dropdown__item {
  display: flex;
  align-items: center;
  gap: var(--glass-gap);
  width: 100%;
  padding: var(--glass-space-sm) var(--glass-space-md);
  border: none;
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  background: transparent;
  color: var(--glass-text-color);
  font: inherit;
  line-height: var(--glass-leading-body);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--glass-motion-fast) var(--glass-ease-standard), color var(--glass-motion-fast) var(--glass-ease-standard);

  @include mix.glass-hover-tint(var(--glass-bg-surface-hover));

  &:disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }

  &.is-divided {
    margin-top: var(--glass-space-xs);
    border-top: var(--glass-border-width) solid var(--glass-border-color);
    border-radius: 0;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-dropdown__icon {
  color: var(--glass-text-secondary);
}

.gu-dropdown-fade-enter-active,
.gu-dropdown-fade-leave-active {
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-dropdown-fade-enter-from,
.gu-dropdown-fade-leave-to {
  opacity: 0;
}
</style>
