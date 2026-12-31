<script setup lang="ts">
import { computed, provide } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { GlassFormKey, type GlassFormField } from './context'
import type { GlassFormExpose, GlassFormProps } from './types'

const props = withDefaults(defineProps<GlassFormProps>(), {
  model: () => ({}),
  rules: () => ({}),
  labelWidth: undefined,
  labelPosition: 'right',
  disabled: false,
  showMessage: true,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const fields = new Map<string, GlassFormField>()

function selectedFields(target?: string | string[]): GlassFormField[] {
  if (!target) return Array.from(fields.values())
  const list = Array.isArray(target) ? target : [target]
  return list.map((prop) => fields.get(prop)).filter((field): field is GlassFormField => Boolean(field))
}

async function validateField(target: string | string[]): Promise<boolean> {
  const results = await Promise.all(selectedFields(target).map((field) => field.validate()))
  return results.every(Boolean)
}

async function validate(): Promise<boolean> {
  const results = await Promise.all(selectedFields().map((field) => field.validate()))
  return results.every(Boolean)
}

function resetFields(target?: string | string[]) {
  selectedFields(target).forEach((field) => field.resetField())
}

function clearValidate(target?: string | string[]) {
  selectedFields(target).forEach((field) => field.clearValidate())
}

function scrollToField(prop: string) {
  if (typeof document === 'undefined') return
  const items = document.querySelectorAll<HTMLElement>('.gu-form-item')
  for (const item of items) {
    if (item.dataset.formProp === prop) {
      item.scrollIntoView({ block: 'center', behavior: 'smooth' })
      break
    }
  }
}

provide(GlassFormKey, {
  model: computed(() => props.model),
  rules: computed(() => props.rules),
  disabled: computed(() => props.disabled),
  showMessage: computed(() => props.showMessage),
  labelPosition: computed(() => props.labelPosition),
  labelWidth: computed(() => props.labelWidth),
  register(field) {
    fields.set(field.prop, field)
  },
  unregister(prop) {
    fields.delete(prop)
  },
})

defineExpose<GlassFormExpose>({ validate, validateField, resetFields, clearValidate, scrollToField })
</script>

<template>
  <form
    class="gu-form"
    :class="[themeClass, sizeClass, `is-label-${labelPosition}`]"
    :style="accentStyle"
    @submit.prevent
  >
    <slot />
  </form>
</template>

<style lang="scss" scoped>
.gu-form {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-md);
  width: 100%;
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);
}
</style>
