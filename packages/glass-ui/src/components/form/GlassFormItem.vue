<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref, useId, useSlots } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { provideGlassFormItem } from '../../composables/useFormItem'
import { useI18n } from '../../i18n'
import { getPathValue, setPathValue } from '../../utils/path'
import GlassIcon from '../icon/GlassIcon.vue'
import { GlassFormKey, type GlassFormField } from './context'
import type {
  GlassFormItemEmits,
  GlassFormItemProps,
  GlassFormRule,
  GlassFormRuleTrigger,
} from './types'

const props = withDefaults(defineProps<GlassFormItemProps>(), {
  prop: '',
  label: '',
  labelWidth: undefined,
  required: undefined,
  rules: () => [],
  error: undefined,
  showMessage: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassFormItemEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const form = inject(GlassFormKey, null)
const slots = useSlots()
const inputId = useId()
const labelIdValue = useId()
const labelId = computed(() => (props.label || slots.label ? labelIdValue : undefined))
const errorMessage = ref('')

const formModel = computed(() => form?.model.value ?? {})
const initialValue = getPathValue(formModel.value, props.prop)

const fieldRules = computed<GlassFormRule[]>(() => {
  const formRules = props.prop ? form?.rules.value[props.prop] ?? [] : []
  return [...formRules, ...props.rules]
})

const isRequired = computed(() => props.required ?? fieldRules.value.some((rule) => rule.required))
const labelPosition = computed(() => form?.labelPosition.value ?? 'right')
const showMessageEnabled = computed(() => props.showMessage ?? form?.showMessage.value ?? true)
const displayError = computed(() => props.error ?? errorMessage.value)
const labelWidthValue = computed(() => props.labelWidth ?? form?.labelWidth.value)
const labelStyle = computed(() =>
  labelWidthValue.value && labelPosition.value !== 'top' ? { width: labelWidthValue.value } : undefined,
)

function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null || value === '') return true
  if (Array.isArray(value)) return value.length === 0
  return false
}

function matchesTrigger(rule: GlassFormRule, trigger?: GlassFormRuleTrigger): boolean {
  if (!trigger || !rule.trigger) return true
  return Array.isArray(rule.trigger) ? rule.trigger.includes(trigger) : rule.trigger === trigger
}

function measure(value: unknown): number {
  if (typeof value === 'number') return value
  if (Array.isArray(value)) return value.length
  return String(value ?? '').length
}

function runValidator(rule: GlassFormRule, current: unknown): Promise<string> {
  const validator = rule.validator
  if (!validator) return Promise.resolve('')
  const callbackStyle = validator.length >= 4
  return new Promise<unknown>((resolve, reject) => {
    let settled = false
    const finish = (value: unknown) => {
      if (!settled) {
        settled = true
        resolve(value)
      }
    }
    const fail = (error: unknown) => {
      if (!settled) {
        settled = true
        reject(error)
      }
    }
    const ret = validator(current, rule, formModel.value, (error?: string | Error) => {
      if (error) fail(error)
      else finish(undefined)
    })
    if (ret && typeof (ret as Promise<unknown>).then === 'function') {
      ;(ret as Promise<unknown>).then(finish, fail)
    } else if (!callbackStyle) {
      finish(ret)
    }
  }).then(
    (result) => {
      if (typeof result === 'string' && result) return result
      if (result === false) return rule.message ?? t('form.invalid')
      return ''
    },
    (error) => (error instanceof Error ? error.message : String(error)),
  )
}

async function validateRule(rule: GlassFormRule, current: unknown): Promise<string> {
  if (rule.required && isEmpty(current)) return rule.message ?? t('form.required')
  if (isEmpty(current) && !rule.validator) return ''
  if (rule.len !== undefined && measure(current) !== rule.len) return rule.message ?? t('form.invalid')
  if (rule.min !== undefined && measure(current) < rule.min) return rule.message ?? t('form.invalid')
  if (rule.max !== undefined && measure(current) > rule.max) return rule.message ?? t('form.invalid')
  if (rule.pattern && !rule.pattern.test(String(current ?? ''))) return rule.message ?? t('form.invalid')
  return runValidator(rule, current)
}

async function validate(trigger?: GlassFormRuleTrigger): Promise<boolean> {
  const value = props.prop ? getPathValue(formModel.value, props.prop) : undefined
  const rules = fieldRules.value.filter((rule) => matchesTrigger(rule, trigger))
  for (const rule of rules) {
    const message = await validateRule(rule, value)
    if (message) {
      errorMessage.value = message
      emit('validate', props.prop, false, message)
      return false
    }
  }
  errorMessage.value = ''
  emit('validate', props.prop, true, '')
  return true
}

function clearValidate() {
  errorMessage.value = ''
}

function resetField() {
  if (props.prop) setPathValue(formModel.value, props.prop, initialValue)
  clearValidate()
}

const field: GlassFormField = { prop: props.prop, validate, resetField, clearValidate }
if (props.prop && form) form.register(field)
onBeforeUnmount(() => {
  if (props.prop && form) form.unregister(props.prop)
})

provideGlassFormItem({
  inputId,
  labelId,
  disabled: computed(() => form?.disabled.value ?? false),
  validate,
  resetField,
})
</script>

<template>
  <div
    class="gu-form-item"
    :class="[
      themeClass,
      sizeClass,
      `is-label-${labelPosition}`,
      { 'is-error': Boolean(displayError), 'is-required': isRequired },
    ]"
    :style="accentStyle"
    :data-form-prop="prop || undefined"
  >
    <label v-if="label || $slots.label" :id="labelId" class="gu-form-item__label" :for="inputId" :style="labelStyle">
      <span v-if="isRequired" class="gu-form-item__asterisk" aria-hidden="true">*</span>
      <slot name="label">{{ label }}</slot>
    </label>
    <div class="gu-form-item__content">
      <slot />
      <div v-if="displayError && showMessageEnabled" class="gu-form-item__error" role="alert">
        <GlassIcon icon="ep:warning-filled" />
        <span>{{ displayError }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.gu-form-item {
  display: flex;
  align-items: flex-start;
  gap: var(--glass-gap);
  font-size: var(--glass-font-size);

  &.is-label-top {
    flex-direction: column;
    align-items: stretch;
    gap: var(--glass-space-xs);
  }
}

.gu-form-item__label {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: var(--glass-space-xs);
  color: var(--glass-text-color);
  line-height: var(--glass-control-height);
  white-space: nowrap;
}

.gu-form-item.is-label-right .gu-form-item__label {
  justify-content: flex-end;
  text-align: right;
}

.gu-form-item.is-label-left .gu-form-item__label {
  justify-content: flex-start;
  text-align: left;
}

.gu-form-item.is-label-top .gu-form-item__label {
  line-height: var(--glass-leading-body);
}

.gu-form-item__asterisk {
  color: var(--glass-color-danger);
}

.gu-form-item__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--glass-space-xs);
  min-width: 0;
}

.gu-form-item__error {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  color: var(--glass-color-danger);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  line-height: var(--glass-leading-tight);
}
</style>
