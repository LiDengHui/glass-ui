import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useClipboard } from '@vueuse/core'
import { buildThemeCss, DEFAULT_THEME_CONFIG, type ComponentSize } from '@dhlx/glass-ui'
import type { ThemeCustomizerContext } from './context'
import {
  applyConfigFromCode,
  createDefaultConfig,
  formatConfigCode,
  metricFields,
  PREVIEW_SCOPE,
  presets,
  type CustomizerConfig,
  type MetricField,
  type MetricKey,
  type PaletteKey,
  type ThemePreset,
} from './fields'

export function useThemeCustomizerState(): ThemeCustomizerContext {
  const config = reactive<CustomizerConfig>(createDefaultConfig())
  const previewTheme = ref<'light' | 'dark'>('light')
  const previewSize = ref<ComponentSize>('default')
  const activePresetId = ref(presets[0].id)
  const configDrawerOpen = ref(false)
  const customPlaceholder = '--glass-accent: #ff6b6b;\n--glass-blur: 36px;'
  const themeOptions = [
    { label: '浅色', value: 'light' },
    { label: '深色', value: 'dark' },
  ]
  const sizeOptions = [
    { label: '小', value: 'small' },
    { label: '默认', value: 'default' },
    { label: '大', value: 'large' },
  ]

  const previewCss = computed(() =>
    buildThemeCss(config, { scope: PREVIEW_SCOPE, customCss: config.customCss }),
  )
  const exportCss = computed(() => buildThemeCss(config, { customCss: config.customCss }))

  const configCode = ref(formatConfigCode(config))
  const codeError = ref('')
  const isEditingCode = ref(false)

  watch(
    config,
    () => {
      if (!isEditingCode.value) {
        configCode.value = formatConfigCode(config)
        codeError.value = ''
      }
    },
    { deep: true },
  )

  function onCodeFocus() {
    isEditingCode.value = true
  }

  function onCodeBlur() {
    isEditingCode.value = false
    if (!codeError.value) configCode.value = formatConfigCode(config)
  }

  function applyCurrentCode() {
    codeError.value = applyConfigFromCode(configCode.value, config)
  }

  function onCodeInput(event: Event) {
    configCode.value = (event.target as HTMLTextAreaElement).value
    applyCurrentCode()
  }

  let styleElement: HTMLStyleElement | null = null
  onMounted(() => {
    styleElement = document.createElement('style')
    styleElement.dataset.glassThemeCustomizer = ''
    styleElement.textContent = previewCss.value
    document.head.appendChild(styleElement)
  })
  watch(previewCss, (css) => {
    if (styleElement) styleElement.textContent = css
  })

  const { copy, copied } = useClipboard({ source: exportCss, copiedDuring: 1600 })

  function copyCss() {
    if (codeError.value) return
    void copy(exportCss.value)
  }

  const downloaded = ref(false)
  let downloadTimer: ReturnType<typeof setTimeout> | undefined

  function downloadCss() {
    if (codeError.value) return
    const blob = new Blob([exportCss.value], { type: 'text/css;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'glass-theme.css'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    downloaded.value = true
    if (downloadTimer) clearTimeout(downloadTimer)
    downloadTimer = setTimeout(() => {
      downloaded.value = false
    }, 10000)
  }

  onBeforeUnmount(() => {
    styleElement?.remove()
    if (downloadTimer) clearTimeout(downloadTimer)
  })

  function setPalette(key: PaletteKey, value: string) {
    config.palette[key] = value
  }

  function onColorInput(key: PaletteKey, event: Event) {
    setPalette(key, (event.target as HTMLInputElement).value)
  }

  function onHexChange(key: PaletteKey, event: Event) {
    const input = event.target as HTMLInputElement
    const value = input.value.trim()
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) setPalette(key, value)
    else input.value = config.palette[key]
  }

  function applyPreset(preset: ThemePreset) {
    isEditingCode.value = false
    Object.assign(config.palette, DEFAULT_THEME_CONFIG.palette, preset.palette)
    Object.assign(config.metrics, DEFAULT_THEME_CONFIG.metrics, preset.metrics)
    config.customCss = ''
    previewTheme.value = preset.theme
    activePresetId.value = preset.id
    codeError.value = ''
    configCode.value = formatConfigCode(config)
  }

  function resetConfig() {
    isEditingCode.value = false
    Object.assign(config.palette, DEFAULT_THEME_CONFIG.palette)
    Object.assign(config.metrics, DEFAULT_THEME_CONFIG.metrics)
    config.customCss = ''
    codeError.value = ''
    configCode.value = formatConfigCode(config)
    previewTheme.value = 'light'
    previewSize.value = 'default'
    activePresetId.value = presets[0].id
  }

  function setMetric(key: MetricKey, raw: string) {
    const value = Number(raw)
    if (!Number.isFinite(value)) return
    const field = metricFields.find((item) => item.key === key)
    if (!field) return
    config.metrics[key] = Math.min(field.max, Math.max(field.min, value))
  }

  function onMetricInput(key: MetricKey, event: Event) {
    setMetric(key, (event.target as HTMLInputElement).value)
  }

  function formatMetric(field: MetricField) {
    const value = Number(config.metrics[field.key].toFixed(3))
    return `${value}${field.unit ?? ''}`
  }

  function onThemeChange(value: string | number) {
    previewTheme.value = value === 'dark' ? 'dark' : 'light'
  }

  function onSizeChange(value: string | number) {
    if (value === 'small' || value === 'default' || value === 'large') previewSize.value = value
  }

  function openConfigDrawer() {
    configDrawerOpen.value = true
  }

  return {
    config,
    previewTheme,
    previewSize,
    previewCss,
    exportCss,
    configCode,
    codeError,
    copied,
    downloaded,
    activePresetId,
    configDrawerOpen,
    openConfigDrawer,
    customPlaceholder,
    themeOptions,
    sizeOptions,
    setPalette,
    onColorInput,
    onHexChange,
    applyPreset,
    resetConfig,
    onMetricInput,
    formatMetric,
    onThemeChange,
    onSizeChange,
    onCodeFocus,
    onCodeBlur,
    onCodeInput,
    copyCss,
    downloadCss,
  }
}
