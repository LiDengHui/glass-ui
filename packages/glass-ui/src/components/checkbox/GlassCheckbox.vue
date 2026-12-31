<script setup lang="ts">
import { computed, inject } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useGlassFormItem } from '../../composables/useFormItem'
import { GlassCheckboxGroupKey } from './context'
import type { GlassCheckboxEmits, GlassCheckboxProps, GlassCheckboxValue } from './types'

const props = withDefaults(defineProps<GlassCheckboxProps>(), {
  modelValue: false,
  value: undefined,
  label: '',
  indeterminate: false,
  disabled: false,
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassCheckboxEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const group = inject(GlassCheckboxGroupKey, null)
const formItem = useGlassFormItem()
const model = useGlassModel<boolean>(props, emit, false)

const isDisabled = computed(
  () => props.disabled || (group?.disabled.value ?? false) || (formItem?.disabled.value ?? false),
)
const checkboxValue = computed<GlassCheckboxValue>(() => props.value ?? true)
const isChecked = computed(() => (group ? group.model.value.includes(checkboxValue.value) : model.value))
const isIndeterminate = computed(() => props.indeterminate && !isChecked.value)

function onChange(event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  if (group) {
    group.toggle(checkboxValue.value, checked)
  } else {
    model.value = checked
  }
  emit('change', checked)
  if (props.validateEvent) void formItem?.validate('change')
}
</script>

<template>
  <label
    class="gu-checkbox"
    :class="[themeClass, sizeClass, { 'is-checked': isChecked, 'is-indeterminate': isIndeterminate, 'is-disabled': isDisabled }]"
    :style="accentStyle"
  >
    <input
      class="gu-checkbox__input"
      type="checkbox"
      :checked="isChecked"
      :disabled="isDisabled"
      @change="onChange"
    />
    <span class="gu-checkbox__box" aria-hidden="true"></span>
    <span v-if="label || $slots.default" class="gu-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-checkbox {
  @include mix.glass-choice-root;

  &:focus-within .gu-checkbox__box {
    @include mix.glass-focus-ring;
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-checkbox__input {
  @include mix.glass-choice-input;
}

.gu-checkbox__box {
  @include mix.glass-choice-box;

  &::after {
    content: '';
    position: absolute;
    left: 32%;
    top: 14%;
    width: 26%;
    height: 52%;
    border: solid var(--glass-color-on-accent);
    border-width: 0 calc(var(--glass-border-width) * 2) calc(var(--glass-border-width) * 2) 0;
    transform: rotate(45deg) scale(0);
    transition: transform var(--glass-motion-fast) var(--glass-ease-standard);
  }
}

.gu-checkbox.is-checked .gu-checkbox__box {
  border-color: var(--glass-accent);
  background: var(--glass-accent);

  &::after {
    transform: rotate(45deg) scale(1);
  }
}

.gu-checkbox.is-indeterminate .gu-checkbox__box {
  border-color: var(--glass-accent);
  background: var(--glass-accent);

  &::after {
    left: 22%;
    top: 42%;
    width: 56%;
    height: 0;
    border-width: 0 0 calc(var(--glass-border-width) * 2) 0;
    transform: none;
  }
}

.gu-checkbox__label {
  line-height: var(--glass-leading-body);
}
</style>
