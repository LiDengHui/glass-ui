import { inject, provide, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import type { ComponentSize } from '@dhlx/glass-ui'
import type { CustomizerConfig, MetricField, ThemePreset } from './fields'

export interface ThemeCustomizerContext {
  config: CustomizerConfig
  previewTheme: Ref<'light' | 'dark'>
  previewSize: Ref<ComponentSize>
  previewCss: ComputedRef<string>
  exportCss: ComputedRef<string>
  configCode: Ref<string>
  codeError: Ref<string>
  copied: Ref<boolean>
  downloaded: Ref<boolean>
  activePresetId: Ref<string>
  configDrawerOpen: Ref<boolean>
  openConfigDrawer: () => void
  customPlaceholder: string
  themeOptions: Array<{ label: string; value: string }>
  sizeOptions: Array<{ label: string; value: string }>
  setPalette: (key: keyof CustomizerConfig['palette'], value: string) => void
  onColorInput: (key: keyof CustomizerConfig['palette'], event: Event) => void
  onHexChange: (key: keyof CustomizerConfig['palette'], event: Event) => void
  applyPreset: (preset: ThemePreset) => void
  resetConfig: () => void
  onMetricInput: (key: keyof CustomizerConfig['metrics'], event: Event) => void
  formatMetric: (field: MetricField) => string
  onThemeChange: (value: string | number) => void
  onSizeChange: (value: string | number) => void
  onCodeFocus: () => void
  onCodeBlur: () => void
  onCodeInput: (event: Event) => void
  copyCss: () => void
  downloadCss: () => void
}

export const ThemeCustomizerKey: InjectionKey<ThemeCustomizerContext> = Symbol('theme-customizer')

export function provideThemeCustomizer(context: ThemeCustomizerContext) {
  provide(ThemeCustomizerKey, context)
}

export function useThemeCustomizerContext(): ThemeCustomizerContext {
  const context = inject(ThemeCustomizerKey, null)
  if (!context) throw new Error('ThemeCustomizerContext 未提供')
  return context
}
