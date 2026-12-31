<script setup lang="ts">
import { computed, inject } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useGlassFormItem } from '../../composables/useFormItem'
import { GlassRadioGroupKey } from './context'
import type { GlassRadioEmits, GlassRadioProps, GlassRadioValue } from './types'

const props = withDefaults(defineProps<GlassRadioProps>(), {
  modelValue: '',
  value: true,
  label: '',
  name: undefined,
  disabled: false,
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassRadioEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const group = inject(GlassRadioGroupKey, null)
const formItem = useGlassFormItem()
const model = useGlassModel<GlassRadioValue>(props, emit, '')

const isDisabled = computed(
  () => props.disabled || (group?.disabled.value ?? false) || (formItem?.disabled.value ?? false),
)
const radioValue = computed<GlassRadioValue>(() => props.value)
const isChecked = computed(() =>
  group ? group.model.value === radioValue.value : model.value === radioValue.value,
)
const inputName = computed(() => group?.name.value ?? props.name)

function onChange() {
  if (isChecked.value) return
  if (group) group.update(radioValue.value)
  else model.value = radioValue.value
  emit('change', radioValue.value)
  if (props.validateEvent) void formItem?.validate('change')
}
</script>

<template>
  <label
    class="gu-radio"
    :class="[themeClass, sizeClass, { 'is-checked': isChecked, 'is-disabled': isDisabled }]"
    :style="accentStyle"
  >
    <input
      class="gu-radio__input"
      type="radio"
      :name="inputName"
      :checked="isChecked"
      :disabled="isDisabled"
      @change="onChange"
    />
    <span class="gu-radio__box" aria-hidden="true"></span>
    <span v-if="label || $slots.default" class="gu-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-radio {
  @include mix.glass-choice-root;

  &:focus-within .gu-radio__box {
    @include mix.glass-focus-ring;
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-radio__input {
  @include mix.glass-choice-input;
}

.gu-radio__box {
  @include mix.glass-choice-box(50%);

  &::after {
    content: '';
    position: absolute;
    inset: 24%;
    border-radius: 50%;
    background: var(--glass-color-on-accent);
    transform: scale(0);
    transition: transform var(--glass-motion-fast) var(--glass-ease-standard);
  }
}

.gu-radio.is-checked .gu-radio__box {
  border-color: var(--glass-accent);
  background: var(--glass-accent);

  &::after {
    transform: scale(1);
  }
}

.gu-radio__label {
  line-height: var(--glass-leading-body);
}
</style>
