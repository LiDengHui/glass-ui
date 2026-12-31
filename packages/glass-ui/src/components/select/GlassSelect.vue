<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'
import { onClickOutside, useEventListener } from '@vueuse/core'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type {
  GlassSelectEmits,
  GlassSelectModelValue,
  GlassSelectOption,
  GlassSelectProps,
} from './types'

const props = withDefaults(defineProps<GlassSelectProps>(), {
  modelValue: '',
  options: () => [],
  multiple: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  placeholder: undefined,
  clearable: false,
  disabled: false,
  validateEvent: true,
})

const emit = defineEmits<GlassSelectEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const placeholderText = computed(() => props.placeholder ?? t('select.placeholder'))
const { formItem, isDisabled, labelledBy, validate } = useGlassFormControl(props)

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const listboxId = useId()
function optionDomId(index: number) {
  return listboxId + '-option-' + index
}
const open = ref(false)
const highlightIndex = ref(0)
const value = useGlassModel<GlassSelectModelValue>(props, emit, '')

const selectedValues = computed<Array<string | number>>(() => {
  if (Array.isArray(value.value)) return value.value
  return value.value === '' ? [] : [value.value]
})

const selectedOptions = computed<GlassSelectOption[]>(() =>
  selectedValues.value
    .map((item) => props.options.find((option) => option.value === item))
    .filter((option): option is GlassSelectOption => Boolean(option)),
)

const selectedLabel = computed(() => selectedOptions.value.map((option) => option.label).join(', '))
const showClear = computed(() => props.clearable && !isDisabled.value && selectedValues.value.length > 0)

function isOptionSelected(optionValue: string | number) {
  return selectedValues.value.includes(optionValue)
}

function setOpen(next: boolean) {
  if (isDisabled.value || open.value === next) return
  open.value = next
  emit('visible-change', next)
  if (next) {
    const index = props.options.findIndex((item) => selectedValues.value.includes(item.value) && !item.disabled)
    highlightIndex.value = index >= 0 ? index : 0
  }
}

function choose(option: GlassSelectOption) {
  if (option.disabled) return
  if (props.multiple) {
    const next = isOptionSelected(option.value)
      ? selectedValues.value.filter((item) => item !== option.value)
      : [...selectedValues.value, option.value]
    value.value = next
    emit('change', next)
    validate()
    return
  }
  value.value = option.value
  emit('change', option.value)
  validate()
  setOpen(false)
}

function clearValue(event: MouseEvent) {
  event.stopPropagation()
  const next: GlassSelectModelValue = props.multiple ? [] : ''
  value.value = next
  emit('clear')
  emit('change', next)
  validate()
}

function removeValue(optionValue: string | number) {
  const next = selectedValues.value.filter((item) => item !== optionValue)
  value.value = next
  emit('change', next)
  validate()
}

function moveHighlight(delta: number) {
  const total = props.options.length
  if (total === 0) return
  let next = highlightIndex.value
  for (let i = 0; i < total; i++) {
    next = (next + delta + total) % total
    if (!props.options[next].disabled) break
  }
  highlightIndex.value = next
}

useEventListener(rootRef, 'keydown', (event: KeyboardEvent) => {
  if (isDisabled.value) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (!open.value) setOpen(true)
    else moveHighlight(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (open.value) moveHighlight(-1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    if (!open.value) setOpen(true)
    else {
      const target = props.options[highlightIndex.value]
      if (target) choose(target)
    }
  } else if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    setOpen(false)
  }
})

onClickOutside(rootRef, () => {
  if (open.value) setOpen(false)
})
</script>

<template>
  <div
    ref="rootRef"
    class="gu-select"
    :class="[themeClass, sizeClass, { 'is-open': open, 'is-disabled': isDisabled, 'is-multiple': multiple }]"
    :style="accentStyle"
  >
    <div
      class="gu-select__trigger"
      :id="formItem?.inputId"
      :tabindex="isDisabled ? -1 : 0"
      role="combobox"
      aria-haspopup="listbox"
      :aria-disabled="isDisabled || undefined"
      :aria-label="selectedOptions.length > 0 ? selectedLabel : placeholderText"
      :aria-labelledby="labelledBy"
      :aria-expanded="open"
      :aria-controls="listboxId"
      :aria-activedescendant="open && options.length > 0 ? optionDomId(highlightIndex) : undefined"
      @click="setOpen(!open)"
    >
      <div v-if="multiple && selectedOptions.length > 0" class="gu-select__tags">
        <span
          v-for="option in selectedOptions"
          :key="option.value"
          class="gu-select__tag"
        >
          {{ option.label }}
          <button
            type="button"
            class="gu-select__tag-close"
            :aria-label="t('select.clear')"
            tabindex="-1"
            @mousedown.prevent
            @click.stop="removeValue(option.value)"
          >
            <GlassIcon icon="ep:close" />
          </button>
        </span>
      </div>
      <span v-else class="gu-select__label" :class="{ 'is-placeholder': selectedOptions.length === 0 }">
        {{ selectedOptions.length > 0 ? selectedLabel : placeholderText }}
      </span>

      <button
        v-if="showClear"
        type="button"
        class="gu-select__clear"
        :aria-label="t('select.clear')"
        @click="clearValue"
      >
        <GlassIcon icon="ep:circle-close" />
      </button>
      <span v-else class="gu-select__arrow" aria-hidden="true">
        <GlassIcon class="gu-select__arrow-icon" icon="ep:arrow-down" />
      </span>
    </div>

    <Transition name="gu-select-fade">
      <div
        v-if="open"
        class="gu-select__dropdown"
        :id="listboxId"
        role="listbox"
        :aria-label="placeholderText"
        :aria-multiselectable="multiple || undefined"
      >
        <div
          v-for="(item, index) in options"
          :key="item.value"
          class="gu-select__option"
          :class="{
            'is-selected': isOptionSelected(item.value),
            'is-disabled': item.disabled,
            'is-highlighted': index === highlightIndex,
          }"
          :id="optionDomId(index)"
          role="option"
          :aria-selected="isOptionSelected(item.value)"
          @click="choose(item)"
          @mouseenter="highlightIndex = index"
        >
          <span>{{ item.label }}</span>
          <GlassIcon
            v-if="isOptionSelected(item.value)"
            class="gu-select__option-check"
            icon="ep:check"
          />
        </div>
        <div v-if="options.length === 0" class="gu-select__empty">{{ t('select.noData') }}</div>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-select {
  @include mix.glass-select-root;

  &.is-disabled {
    @include mix.glass-disabled;
  }

  @include mix.glass-select-open-state('.gu-select__trigger');
}

.gu-select__trigger {
  @include mix.glass-select-trigger;
}

.gu-select.is-multiple .gu-select__trigger {
  @include mix.glass-select-multiple;
}

.gu-select__tags {
  @include mix.glass-select-tags;
}

.gu-select__tag {
  @include mix.glass-select-chip;
}

.gu-select__tag-close {
  @include mix.glass-select-chip-close;
}

.gu-select__label {
  @include mix.glass-select-label;
}

.gu-select__arrow,
.gu-select__clear {
  @include mix.glass-select-affix;
}

.gu-select__arrow-icon {
  transition: transform var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-select.is-open .gu-select__arrow-icon {
  transform: rotate(180deg);
}

.gu-select__clear {
  @include mix.glass-select-clear;
}

.gu-select__dropdown {
  @include mix.glass-dropdown-surface;

  position: absolute;
  top: calc(100% + var(--glass-space-xs));
  left: 0;
  right: 0;
  z-index: var(--glass-z-dropdown);
  padding: var(--glass-space-xs);
  border-radius: var(--glass-radius);
  max-height: var(--glass-select-max-height);
  overflow-y: auto;
}

.gu-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--glass-gap);
  padding: var(--glass-space-sm) var(--glass-space-md);
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  cursor: pointer;
  color: var(--glass-text-color);

  &.is-highlighted {
    background-color: var(--glass-bg-surface-hover);
  }

  &.is-selected {
    color: var(--glass-accent);
    font-weight: 600;
    background-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), transparent);
  }

  &.is-disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }
}

.gu-select__option-check {
  flex-shrink: 0;
  color: var(--glass-accent);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-select__empty {
  padding: var(--glass-space-md);
  text-align: center;
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-select-fade-enter-active,
.gu-select-fade-leave-active {
  transition: opacity var(--glass-motion-fast) var(--glass-ease-standard), transform var(--glass-motion-fast) var(--glass-ease-standard);
}

.gu-select-fade-enter-from,
.gu-select-fade-leave-to {
  opacity: 0;
  transform: translateY(calc(-1 * var(--glass-space-xs)));
}
</style>
