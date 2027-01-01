import { computed, ref } from 'vue'
import { useI18n } from '../i18n'
import type { ComponentSize, GlassTheme } from '../types'
import { useGlassConfig } from './useGlassConfig'
import { useGlassFormControl } from './useFormItem'
import { useGlassModel } from './useGlassModel'

export interface GlassPickerStateProps {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  validateEvent?: boolean
  size?: ComponentSize
  glassTheme?: GlassTheme
  color?: string
}

/** 日期/时间选择器共享状态：主题类、表单上下文、v-model、开关与占位文案 */
export function useGlassPickerState<P extends GlassPickerStateProps>(
  props: P,
  emit: (event: any, ...args: any[]) => void,
  placeholderKey: string,
) {
  const { localThemeClass, localSizeClass, accentStyle } = useGlassConfig(props)
  const { t } = useI18n()
  const { formItem, isDisabled, labelledBy, validate } = useGlassFormControl(props)
  const value = useGlassModel<string>(props, emit, '')
  const open = ref(false)
  const placeholderText = computed(() => props.placeholder ?? t(placeholderKey))

  return {
    localThemeClass,
    localSizeClass,
    accentStyle,
    t,
    formItem,
    isDisabled,
    labelledBy,
    validate,
    value,
    open,
    placeholderText,
  }
}
