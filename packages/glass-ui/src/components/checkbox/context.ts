import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { GlassCheckboxValue } from './types'

export interface GlassCheckboxGroupContext {
  model: Ref<GlassCheckboxValue[]>
  disabled: ComputedRef<boolean>
  toggle: (value: GlassCheckboxValue, checked: boolean) => void
}

export const GlassCheckboxGroupKey: InjectionKey<GlassCheckboxGroupContext> = Symbol('glass-checkbox-group')
