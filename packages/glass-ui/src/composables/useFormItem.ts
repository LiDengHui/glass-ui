import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'

export interface GlassFormItemContext {
  inputId: string
  labelId: ComputedRef<string | undefined>
  disabled: ComputedRef<boolean>
  validate: (trigger?: 'blur' | 'change') => Promise<boolean>
  resetField: () => void
}

export const GlassFormItemKey: InjectionKey<GlassFormItemContext> = Symbol('glass-form-item')

export function provideGlassFormItem(ctx: GlassFormItemContext) {
  provide(GlassFormItemKey, ctx)
}

export function useGlassFormItem() {
  return inject(GlassFormItemKey, null)
}

export function useGlassFormControl(props: { disabled?: boolean; validateEvent?: boolean }) {
  const formItem = useGlassFormItem()
  const isDisabled = computed(() => Boolean(props.disabled) || (formItem?.disabled.value ?? false))
  const labelledBy = computed(() => formItem?.labelId.value)

  function validate(trigger: 'blur' | 'change' = 'change') {
    if (props.validateEvent !== false) void formItem?.validate(trigger)
  }

  return { formItem, isDisabled, labelledBy, validate }
}
