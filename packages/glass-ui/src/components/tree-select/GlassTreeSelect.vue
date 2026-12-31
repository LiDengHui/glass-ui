<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useTemplateRef } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useGlassPopper } from '../../composables/useGlassPopper'
import { useI18n } from '../../i18n'
import { findNodeLabel } from '../../utils/tree'
import GlassIcon from '../icon/GlassIcon.vue'
import GlassTree from '../tree/GlassTree.vue'
import type { GlassTreeSelectEmits, GlassTreeSelectProps, GlassTreeSelectValue } from './types'

const props = withDefaults(defineProps<GlassTreeSelectProps>(), {
  modelValue: '',
  data: () => [],
  multiple: false,
  placeholder: undefined,
  clearable: false,
  disabled: false,
  validateEvent: true,
  defaultExpandAll: false,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTreeSelectEmits>()
const { themeClass, sizeClass, localThemeClass, localSizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { isDisabled, labelledBy, validate } = useGlassFormControl(props)

const triggerRef = useTemplateRef<HTMLElement>('triggerRef')
const panelRef = useTemplateRef<HTMLElement>('panelRef')
const visible = ref(false)
const position = ref({ top: 0, left: 0, minWidth: '0px' })

const model = useGlassModel<GlassTreeSelectValue>(props, emit, props.multiple ? [] : '')

const placeholderText = computed(() => props.placeholder ?? t('select.placeholder'))
const selectedValues = computed<Array<string | number>>(() => {
  if (Array.isArray(model.value)) return model.value
  return model.value === '' ? [] : [model.value]
})
const selectedLabels = computed(() =>
  selectedValues.value.map((value) => findNodeLabel(props.data, value) ?? String(value)),
)
const showClear = computed(() => props.clearable && !isDisabled.value && selectedValues.value.length > 0)

function updatePosition() {
  const el = triggerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  position.value = { top: rect.bottom + 10, left: rect.left, minWidth: `${rect.width}px` }
}

function setOpen(next: boolean) {
  if (isDisabled.value && next) return
  if (visible.value === next) return
  if (next) updatePosition()
  visible.value = next
  emit('visible-change', next)
}

function onTreeUpdate(next: GlassTreeSelectValue) {
  model.value = next
  emit('change', next)
  validate()
  if (!props.multiple) setOpen(false)
}

function removeValue(value: string | number) {
  const next = selectedValues.value.filter((item) => item !== value)
  model.value = next
  emit('change', next)
  validate()
}

function clearValue(event: MouseEvent) {
  event.stopPropagation()
  const next: GlassTreeSelectValue = props.multiple ? [] : ''
  model.value = next
  emit('clear')
  emit('change', next)
  validate()
}

const panelStyle = computed(() => ({
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  minWidth: position.value.minWidth,
}))

useGlassPopper({
  triggerRef,
  panelRef,
  visible,
  updatePosition,
  onClose: () => setOpen(false),
})

onBeforeUnmount(() => {
  visible.value = false
})
</script>

<template>
  <div
    class="gu-tree-select"
    :class="[
      localThemeClass,
      localSizeClass,
      { 'is-open': visible, 'is-disabled': isDisabled, 'is-multiple': multiple },
    ]"
    :style="accentStyle"
  >
    <div
      ref="triggerRef"
      class="gu-tree-select__trigger"
      :tabindex="isDisabled ? -1 : 0"
      role="combobox"
      aria-haspopup="tree"
      :aria-disabled="isDisabled || undefined"
      :aria-label="selectedValues.length > 0 ? selectedLabels.join(', ') : placeholderText"
      :aria-labelledby="labelledBy"
      :aria-expanded="visible"
      @click="setOpen(!visible)"
      @keydown.enter.prevent="setOpen(!visible)"
    >
      <div v-if="multiple && selectedValues.length > 0" class="gu-tree-select__tags">
        <span
          v-for="(value, index) in selectedValues"
          :key="value"
          class="gu-tree-select__chip"
        >
          {{ selectedLabels[index] }}
          <button
            type="button"
            class="gu-tree-select__chip-close"
            :aria-label="t('select.clear')"
            tabindex="-1"
            @mousedown.prevent
            @click.stop="removeValue(value)"
          >
            <GlassIcon icon="ep:close" />
          </button>
        </span>
      </div>
      <span v-else class="gu-tree-select__label" :class="{ 'is-placeholder': selectedValues.length === 0 }">
        {{ selectedValues.length > 0 ? selectedLabels.join(', ') : placeholderText }}
      </span>

      <button
        v-if="showClear"
        type="button"
        class="gu-tree-select__clear"
        :aria-label="t('select.clear')"
        @click="clearValue"
      >
        <GlassIcon icon="ep:circle-close" />
      </button>
      <span v-else class="gu-tree-select__arrow" aria-hidden="true">
        <GlassIcon class="gu-tree-select__arrow-icon" icon="ep:arrow-down" />
      </span>
    </div>
  </div>
  <Teleport :to="teleportTo ?? 'body'" defer>
    <Transition name="gu-tree-select-fade">
      <div
        v-if="visible && !isDisabled"
        ref="panelRef"
        class="gu-tree-select__panel"
        :class="[themeClass, sizeClass]"
        :style="[panelStyle, accentStyle]"
      >
        <GlassTree
          :data="data"
          :model-value="model"
          :show-checkbox="multiple"
          :default-expand-all="defaultExpandAll"
          :bordered="false"
          :disabled="isDisabled"
          :size="size"
          :glass-theme="glassTheme"
          :color="color"
          @update:modelValue="onTreeUpdate"
        />
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tree-select {
  @include mix.glass-select-root;

  &.is-disabled {
    @include mix.glass-disabled;
  }

  @include mix.glass-select-open-state('.gu-tree-select__trigger');
}

.gu-tree-select__trigger {
  @include mix.glass-select-trigger;
}

.gu-tree-select.is-multiple .gu-tree-select__trigger {
  @include mix.glass-select-multiple;
}

.gu-tree-select__tags {
  @include mix.glass-select-tags;
}

.gu-tree-select__chip {
  @include mix.glass-select-chip;
}

.gu-tree-select__chip-close {
  @include mix.glass-select-chip-close;
}

.gu-tree-select__label {
  @include mix.glass-select-label;
}

.gu-tree-select__arrow,
.gu-tree-select__clear {
  @include mix.glass-select-affix;
}

.gu-tree-select__arrow-icon {
  transition: transform var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-tree-select.is-open .gu-tree-select__arrow-icon {
  transform: rotate(180deg);
}

.gu-tree-select__clear {
  @include mix.glass-select-clear;
}

.gu-tree-select__panel {
  @include mix.glass-dropdown-surface;
  @include mix.glass-scrollbar;

  position: fixed;
  z-index: var(--glass-z-popper);
  max-height: calc(var(--glass-control-height) * 9);
  padding: var(--glass-space-xs);
  border-radius: var(--glass-radius);
  overflow-y: auto;
}

.gu-tree-select-fade-enter-active,
.gu-tree-select-fade-leave-active {
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-tree-select-fade-enter-from,
.gu-tree-select-fade-leave-to {
  opacity: 0;
}
</style>
