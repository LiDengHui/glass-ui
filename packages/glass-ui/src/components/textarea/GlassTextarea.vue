<script setup lang="ts">
import { computed, nextTick, onMounted, useTemplateRef, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassTextareaEmits, GlassTextareaProps } from './types'

const props = withDefaults(defineProps<GlassTextareaProps>(), {
  modelValue: '',
  rows: 3,
  autosize: false,
  maxlength: undefined,
  showWordLimit: false,
  placeholder: undefined,
  clearable: false,
  disabled: false,
  resize: 'vertical',
  validateEvent: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTextareaEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { formItem, isDisabled, validate } = useGlassFormControl(props)
const value = useGlassModel<string>(props, emit, '')

const textareaRef = useTemplateRef<HTMLTextAreaElement>('textareaRef')

const placeholderText = computed(() => props.placeholder ?? t('textarea.placeholder'))
const canClear = computed(() => props.clearable && !isDisabled.value && value.value.length > 0)
const countText = computed(() => {
  const total = props.maxlength
  return total === undefined ? String(value.value.length) : `${value.value.length} / ${total}`
})
const showFooter = computed(() => props.showWordLimit || props.clearable)
const resizeStyle = computed(() => ({ resize: props.autosize ? 'none' : props.resize }))

function resizeToContent() {
  const el = textareaRef.value
  if (!el || !props.autosize) return
  el.style.height = 'auto'
  el.style.height = `${el.scrollHeight}px`
}

function onInput(event: Event) {
  const next = (event.target as HTMLTextAreaElement).value
  value.value = next
  emit('input', next)
  resizeToContent()
  validate('change')
}

function onChange(event: Event) {
  emit('change', (event.target as HTMLTextAreaElement).value)
}

function onBlur(event: FocusEvent) {
  emit('blur', event)
  validate('blur')
}

function clearValue() {
  value.value = ''
  emit('clear')
  validate('change')
  nextTick(resizeToContent)
}

watch(
  value,
  () => {
    nextTick(resizeToContent)
  },
)

onMounted(resizeToContent)
</script>

<template>
  <div
    class="gu-textarea"
    :class="[themeClass, sizeClass, { 'is-disabled': isDisabled, 'is-autosize': autosize }]"
    :style="accentStyle"
  >
    <textarea
      ref="textareaRef"
      class="gu-textarea__inner"
      :id="formItem?.inputId"
      :value="value"
      :rows="rows"
      :maxlength="maxlength"
      :placeholder="placeholderText"
      :disabled="isDisabled"
      :style="resizeStyle"
      @input="onInput"
      @change="onChange"
      @focus="emit('focus', $event)"
      @blur="onBlur"
    />
    <div v-if="showFooter" class="gu-textarea__footer">
      <span v-if="showWordLimit" class="gu-textarea__count">{{ countText }}</span>
      <button
        v-if="canClear"
        type="button"
        class="gu-textarea__clear"
        :aria-label="t('textarea.clear')"
        :title="t('textarea.clear')"
        tabindex="-1"
        @mousedown.prevent
        @click="clearValue"
      >
        <GlassIcon icon="ep:circle-close" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-textarea {
  @include mix.glass-surface;
  @include mix.glass-field-shell;

  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
  padding: var(--glass-space-sm) var(--glass-padding-x);
}

.gu-textarea__inner {
  width: 100%;
  min-height: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: var(--glass-leading-body);
  resize: vertical;

  &::placeholder {
    color: var(--glass-text-secondary);
  }
}

.gu-textarea.is-autosize .gu-textarea__inner {
  overflow: hidden;
}

.gu-textarea__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--glass-gap);
}

.gu-textarea__count {
  @include mix.glass-numeric-caption;
}

.gu-textarea__clear {
  @include mix.glass-icon-button(var(--glass-font-size), true);

  flex-shrink: 0;
  width: var(--glass-icon-btn-size);
  height: var(--glass-icon-btn-size);
  border-radius: 50%;

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
