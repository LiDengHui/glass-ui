<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassPopper, useGlassPopperPosition } from '../../composables/useGlassPopper'
import type { ComponentSize, GlassTheme } from '../../types'
import GlassIcon from '../icon/GlassIcon.vue'

const props = withDefaults(
  defineProps<{
    value: string
    placeholder: string
    panelLabel: string
    icon: string
    open?: boolean
    clearable?: boolean
    disabled?: boolean
    inputId?: string
    labelledBy?: string
    clearLabel?: string
    size?: ComponentSize
    glassTheme?: GlassTheme
    color?: string
  }>(),
  {
    open: false,
    clearable: false,
    disabled: false,
    inputId: undefined,
    labelledBy: undefined,
    clearLabel: undefined,
    size: undefined,
    glassTheme: undefined,
    color: undefined,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  clear: []
}>()

const { themeClass, sizeClass, accentStyle } = useGlassConfig(props)
const rootRef = useTemplateRef<HTMLElement>('rootRef')
const panelRef = useTemplateRef<HTMLElement>('panelRef')
const { position, updatePosition } = useGlassPopperPosition(
  rootRef,
  () => 'bottom',
  'translate(-50%, 0)',
  () => 6,
)

const showClear = computed(() => props.clearable && !props.disabled && props.value.length > 0)
const panelStyle = computed(() => ({
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  transform: position.value.transform,
}))

function setOpen(next: boolean) {
  if (props.disabled && next) return
  if (props.open === next) return
  if (next) updatePosition()
  emit('update:open', next)
}

function toggle() {
  setOpen(!props.open)
}

function onClear() {
  emit('update:open', false)
  emit('clear')
}

useGlassPopper({
  triggerRef: rootRef,
  panelRef,
  visible: computed(() => props.open),
  updatePosition,
  onClose: () => setOpen(false),
})
</script>

<template>
  <div ref="rootRef" class="gu-picker" :class="{ 'is-open': open, 'is-disabled': disabled }">
    <div
      class="gu-picker__control"
      :id="inputId"
      role="combobox"
      aria-haspopup="dialog"
      :aria-expanded="open"
      :aria-label="placeholder"
      :aria-labelledby="labelledBy"
      :aria-disabled="disabled || undefined"
      :tabindex="disabled ? -1 : 0"
      @click="toggle"
      @keydown.enter.prevent="setOpen(!open)"
      @keydown.space.prevent="toggle"
    >
      <input
        class="gu-picker__input"
        type="text"
        readonly
        :value="value"
        :placeholder="placeholder"
        :disabled="disabled"
        tabindex="-1"
        aria-hidden="true"
      />
      <button
        v-if="showClear"
        type="button"
        class="gu-picker__clear"
        :aria-label="clearLabel"
        :title="clearLabel"
        tabindex="-1"
        @mousedown.prevent
        @click.stop="onClear"
      >
        <GlassIcon icon="ep:circle-close" />
      </button>
      <span class="gu-picker__affix" aria-hidden="true">
        <GlassIcon :icon="icon" />
      </span>
    </div>
    <Teleport to="body" defer>
      <Transition name="gu-picker-fade">
        <div
          v-if="open && !disabled"
          ref="panelRef"
          class="gu-picker__panel"
          :class="[themeClass, sizeClass]"
          :style="[panelStyle, accentStyle]"
          role="dialog"
          :aria-label="panelLabel"
        >
          <slot />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-picker {
  position: relative;
  display: inline-block;
  width: var(--glass-input-width);
  max-width: 100%;
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);

  &.is-disabled {
    @include mix.glass-disabled;
  }

  @include mix.glass-select-open-state('.gu-picker__control');
}

.gu-picker__control {
  @include mix.glass-surface;
  @include mix.glass-control-box;

  display: flex;
  align-items: center;
  gap: var(--glass-gap);
  width: 100%;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-picker__input {
  @include mix.glass-native-input;

  cursor: pointer;
}

.gu-picker__clear {
  @include mix.glass-select-clear;
}

.gu-picker__affix {
  @include mix.glass-select-affix;
}

.gu-picker__panel {
  position: fixed;
  z-index: var(--glass-z-popper);
  width: max-content;
  max-width: 100vw;
}

.gu-picker-fade-enter-active,
.gu-picker-fade-leave-active {
  @include mix.glass-fade-slide-transition(var(--glass-motion-fast));
}

.gu-picker-fade-enter-from,
.gu-picker-fade-leave-to {
  opacity: 0;
  transform: translateY(calc(-1 * var(--glass-space-xs)));
}
</style>
