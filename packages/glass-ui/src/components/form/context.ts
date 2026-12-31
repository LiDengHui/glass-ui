import type { ComputedRef, InjectionKey } from 'vue'
import type { GlassFormRule, GlassFormRuleTrigger } from './types'

export interface GlassFormField {
  prop: string
  validate: (trigger?: GlassFormRuleTrigger) => Promise<boolean>
  resetField: () => void
  clearValidate: () => void
}

export interface GlassFormContext {
  model: ComputedRef<Record<string, unknown>>
  rules: ComputedRef<Record<string, GlassFormRule[]>>
  disabled: ComputedRef<boolean>
  showMessage: ComputedRef<boolean>
  labelPosition: ComputedRef<'left' | 'right' | 'top'>
  labelWidth: ComputedRef<string | undefined>
  register: (field: GlassFormField) => void
  unregister: (prop: string) => void
}

export const GlassFormKey: InjectionKey<GlassFormContext> = Symbol('glass-form')
