import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { GlassRadioValue } from './types'

export interface GlassRadioGroupContext {
  model: Ref<GlassRadioValue>
  disabled: ComputedRef<boolean>
  name: ComputedRef<string>
  update: (value: GlassRadioValue) => void
}

export const GlassRadioGroupKey: InjectionKey<GlassRadioGroupContext> = Symbol('glass-radio-group')
