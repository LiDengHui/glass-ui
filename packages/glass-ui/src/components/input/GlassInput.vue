<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassInputEmits, GlassInputProps } from './types'

const props = withDefaults(defineProps<GlassInputProps>(), {
  modelValue: '',
  type: 'text',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  placeholder: undefined,
  clearable: false,
  disabled: false,
  validateEvent: true,
  maxlength: undefined,
  prefixIcon: undefined,
  suffixIcon: undefined,
})

const emit = defineEmits<GlassInputEmits>()

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const value = useGlassModel<string>(props, emit, '')
const showPassword = ref(false)
const { t } = useI18n()
const { formItem, isDisabled, validate } = useGlassFormControl(props)

const placeholderText = computed(() => props.placeholder ?? t('input.placeholder'))
const passwordToggleLabel = computed(() =>
  showPassword.value ? t('input.hidePassword') : t('input.showPassword'),
)
const passwordToggleIcon = computed(() => (showPassword.value ? 'ep:hide' : 'ep:view'))
const nativeType = computed(() => (props.type === 'password' ? (showPassword.value ? 'text' : 'password') : 'text'))
const canClear = computed(() => props.clearable && !isDisabled.value && value.value.length > 0)
const isPasswordToggleVisible = computed(() => props.type === 'password' && value.value.length > 0)

function onInput(event: Event) {
  const next = (event.target as HTMLInputElement).value
  value.value = next
  emit('input', next)
}

function onChange(event: Event) {
  const next = (event.target as HTMLInputElement).value
  emit('change', next)
  validate('change')
}

function onBlur(event: FocusEvent) {
  emit('blur', event)
  validate('blur')
}

function clearValue() {
  value.value = ''
  emit('clear')
}
</script>

<template>
  <div class="gu-input-group" :class="[themeClass, sizeClass]" :style="accentStyle">
    <div v-if="$slots.prepend" class="gu-input-group__prepend">
      <slot name="prepend" />
    </div>
    <div
      class="gu-input"
      :class="[
        {
          'is-disabled': isDisabled,
          'has-prepend': Boolean($slots.prepend),
          'has-append': Boolean($slots.append),
        },
      ]"
    >
      <span v-if="$slots.prefix || prefixIcon" class="gu-input__prefix">
        <GlassIcon v-if="prefixIcon" :icon="prefixIcon" />
        <slot name="prefix" />
      </span>

      <input
        class="gu-input__inner"
        :id="formItem?.inputId"
        :type="nativeType"
        :value="value"
        :placeholder="placeholderText"
        :disabled="isDisabled"
        :maxlength="maxlength"
        @input="onInput"
        @change="onChange"
        @focus="emit('focus', $event)"
        @blur="onBlur"
      />

      <button
        v-if="canClear"
        type="button"
        class="gu-input__icon-btn"
        :aria-label="t('input.clear')"
        :title="t('input.clear')"
        tabindex="-1"
        @mousedown.prevent
        @click="clearValue"
      >
        <GlassIcon icon="ep:circle-close" />
      </button>
      <button
        v-if="isPasswordToggleVisible"
        type="button"
        class="gu-input__icon-btn"
        :aria-label="passwordToggleLabel"
        :title="passwordToggleLabel"
        tabindex="-1"
        @mousedown.prevent
        @click="showPassword = !showPassword"
      >
        <GlassIcon :icon="passwordToggleIcon" />
      </button>

      <span v-if="$slots.suffix || suffixIcon" class="gu-input__suffix">
        <slot name="suffix" />
        <GlassIcon v-if="suffixIcon" :icon="suffixIcon" />
      </span>
    </div>
    <div v-if="$slots.append" class="gu-input-group__append">
      <slot name="append" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-input-group {
  display: inline-flex;
  align-items: stretch;
  width: var(--glass-input-width);
  max-width: 100%;
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.gu-input-group__prepend,
.gu-input-group__append {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  height: var(--glass-control-height);
  padding: 0 var(--glass-padding-x);
  color: var(--glass-text-secondary);
  font-size: var(--glass-font-size);
  white-space: nowrap;
}

.gu-input-group__prepend {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.gu-input-group__append {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.gu-input {
  @include mix.glass-surface;

  display: inline-flex;
  align-items: center;
  flex: 1;
  gap: var(--glass-gap);
  min-width: 0;
  width: 100%;
  max-width: 100%;
  @include mix.glass-control-box;
  transition: border-color var(--glass-motion-normal) var(--glass-ease-standard), box-shadow var(--glass-motion-normal) var(--glass-ease-standard);

  &.has-prepend {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  &.has-append {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  @include mix.glass-field-focus-state;
}

.gu-input__inner {
  @include mix.glass-native-input;
}

.gu-input__prefix,
.gu-input__suffix {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-input__icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: var(--glass-icon-btn-size);
  height: var(--glass-icon-btn-size);
  padding: 0;
  border: none;
  border-radius: 50%;
  background: color-mix(in srgb, currentColor var(--glass-tint-xs), transparent);
  color: var(--glass-text-secondary);
  font-size: var(--glass-font-size);
  cursor: pointer;

  &:hover {
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
