import {
  DEFAULT_THEME_CONFIG,
  type ThemeConfig,
  type ThemeMetrics,
  type ThemePalette,
} from '@dhlx/glass-ui'

export type PaletteKey = keyof ThemePalette
export type MetricKey = keyof ThemeMetrics

export interface PaletteField {
  key: PaletteKey
  label: string
}

export interface MetricField {
  key: MetricKey
  label: string
  min: number
  max: number
  step: number
  unit?: string
}

export interface ThemePreset {
  id: string
  name: string
  source: string
  description: string
  theme: 'light' | 'dark'
  palette: Partial<ThemePalette>
  metrics: Partial<ThemeMetrics>
}

export interface CustomizerConfig extends ThemeConfig {
  customCss: string
}

export const PREVIEW_SCOPE = '#glass-theme-preview-scope'

export const semanticFields: PaletteField[] = [
  { key: 'primary', label: '主色 primary' },
  { key: 'success', label: '成功 success' },
  { key: 'warning', label: '警告 warning' },
  { key: 'danger', label: '危险 danger' },
  { key: 'info', label: '信息 info' },
]

export const surfaceFields: PaletteField[] = [
  { key: 'surfaceLight', label: '浅色毛玻璃底色' },
  { key: 'surfaceDark', label: '深色毛玻璃底色' },
  { key: 'textLight', label: '浅色文字色' },
  { key: 'textDark', label: '深色文字色' },
  { key: 'overlay', label: '阴影 / 遮罩底色' },
  { key: 'white', label: '高光 / 反色' },
]

export const metricFields: MetricField[] = [
  { key: 'fontBase', label: '基准字号 $font-base', min: 12, max: 20, step: 1, unit: 'px' },
  { key: 'fontRatio', label: '字号倍数 $font-ratio', min: 1.05, max: 1.5, step: 0.01 },
  { key: 'leadingBase', label: '基准行高 $leading-base', min: 1.2, max: 1.8, step: 0.05 },
  { key: 'leadingRatio', label: '行高倍数 $leading-ratio', min: 1.05, max: 1.25, step: 0.01 },
  { key: 'spaceToFont', label: '空间基数 $space-to-font', min: 0.3, max: 0.8, step: 0.05 },
  { key: 'spaceRatio', label: '间距倍数 $space-ratio', min: 1.2, max: 1.8, step: 0.05 },
  { key: 'controlToFont', label: '控件基数 $control-to-font', min: 2, max: 3.5, step: 0.1 },
  { key: 'controlRatio', label: '控件倍数 $control-ratio', min: 1.1, max: 1.5, step: 0.05 },
  { key: 'radiusToSpace', label: '圆角基数 $radius-to-space', min: 0.5, max: 2, step: 0.1 },
  { key: 'radiusRatio', label: '圆角倍数 $radius-ratio', min: 1.1, max: 1.8, step: 0.05 },
  { key: 'borderBase', label: '描边宽度 $border-base', min: 1, max: 3, step: 1, unit: 'px' },
  { key: 'borderRatio', label: '焦点环倍数 $border-ratio', min: 1.5, max: 5, step: 0.5 },
  { key: 'blurFactor', label: '模糊因子 $blur-factor', min: 2, max: 8, step: 0.5 },
  { key: 'panelBlurRatio', label: '浮层模糊倍数 $panel-blur-ratio', min: 1, max: 2, step: 0.05 },
  { key: 'alphaLight', label: '浅色玻璃不透明度 $alpha-base', min: 0.02, max: 0.35, step: 0.01 },
  { key: 'alphaDark', label: '深色玻璃不透明度 $alpha-base', min: 0.1, max: 0.6, step: 0.01 },
]

export const presets: ThemePreset[] = [
  {
    id: 'classic',
    name: '经典蓝',
    source: 'Element Plus',
    description: 'Glass UI 默认基线，均衡的蓝色语义色与中等圆角',
    theme: 'light',
    palette: {},
    metrics: {},
  },
  {
    id: 'visionos',
    name: '液态玻璃',
    source: 'Apple visionOS',
    description: '清透高光、宽圆角与更强的背景模糊，接近液态玻璃质感',
    theme: 'light',
    palette: {
      primary: '#0a84ff',
      info: '#64d2ff',
      success: '#30d158',
      warning: '#ff9f0a',
      danger: '#ff453a',
      surfaceLight: '#f7fbff',
      textLight: '#0b1220',
      overlay: '#08101f',
    },
    metrics: {
      leadingBase: 1.45,
      spaceToFont: 0.55,
      radiusToSpace: 1.35,
      radiusRatio: 1.55,
      blurFactor: 5,
      panelBlurRatio: 1.5,
      alphaLight: 0.16,
      alphaDark: 0.34,
    },
  },
  {
    id: 'ios-dark',
    name: '曜夜玻璃',
    source: 'Apple iOS Dark',
    description: '深色半透明表面与冷蓝强调色，适合深色模式下的玻璃面板',
    theme: 'dark',
    palette: {
      primary: '#0a84ff',
      info: '#64d2ff',
      success: '#30d158',
      warning: '#ffd60a',
      danger: '#ff453a',
      surfaceDark: '#0a0d16',
      textDark: '#f5f7ff',
      overlay: '#000000',
    },
    metrics: {
      leadingBase: 1.45,
      spaceToFont: 0.55,
      radiusToSpace: 1.35,
      radiusRatio: 1.55,
      blurFactor: 6,
      panelBlurRatio: 1.6,
      alphaDark: 0.38,
    },
  },
  {
    id: 'mica',
    name: '云母',
    source: 'Microsoft Fluent 2',
    description: '低饱和底色与克制圆角，模拟 Windows 11 Mica 材质',
    theme: 'light',
    palette: {
      primary: '#0067c0',
      info: '#616161',
      success: '#0f7b0f',
      warning: '#9d5d00',
      danger: '#c42b1c',
      surfaceLight: '#f3f3f3',
      textLight: '#1b1b1b',
      overlay: '#000000',
    },
    metrics: {
      leadingBase: 1.5,
      controlToFont: 2.6,
      radiusToSpace: 0.8,
      radiusRatio: 1.35,
      blurFactor: 7,
      panelBlurRatio: 1.6,
      alphaLight: 0.2,
    },
  },
  {
    id: 'material-you',
    name: 'Material You',
    source: 'Google Material 3',
    description: '紫调主色、宽松圆角与舒展行高，偏移动端的柔和表达',
    theme: 'light',
    palette: {
      primary: '#6750a4',
      info: '#625b71',
      success: '#146c2e',
      warning: '#7d5700',
      danger: '#b3261e',
      surfaceLight: '#fef7ff',
      textLight: '#1d1b20',
      overlay: '#141218',
    },
    metrics: {
      leadingBase: 1.5,
      spaceToFont: 0.55,
      controlToFont: 2.75,
      controlRatio: 1.3,
      radiusToSpace: 1.4,
      radiusRatio: 1.5,
      blurFactor: 4.5,
      alphaLight: 0.16,
    },
  },
  {
    id: 'linear',
    name: '极简墨',
    source: 'Linear',
    description: '近黑底色与克制的靛蓝强调色，强调信息密度和锐利边缘',
    theme: 'dark',
    palette: {
      primary: '#5e6ad2',
      info: '#8a8f98',
      success: '#4cb782',
      warning: '#f2c94c',
      danger: '#eb5757',
      surfaceDark: '#0b0c0f',
      textDark: '#f7f8f8',
      overlay: '#000000',
    },
    metrics: {
      leadingBase: 1.45,
      spaceToFont: 0.45,
      spaceRatio: 1.4,
      controlToFont: 2.4,
      radiusToSpace: 0.8,
      radiusRatio: 1.25,
      blurFactor: 5,
      panelBlurRatio: 1.35,
      alphaDark: 0.36,
    },
  },
  {
    id: 'stripe',
    name: '流光',
    source: 'Stripe',
    description: '靛紫主色配深海蓝文字，通透干净的支付产品视觉',
    theme: 'light',
    palette: {
      primary: '#635bff',
      info: '#425466',
      success: '#00d924',
      warning: '#ffbb00',
      danger: '#df1b41',
      surfaceLight: '#ffffff',
      textLight: '#0a2540',
      overlay: '#0a2540',
    },
    metrics: {
      leadingBase: 1.5,
      spaceToFont: 0.55,
      controlToFont: 2.6,
      radiusToSpace: 1.15,
      radiusRatio: 1.45,
      blurFactor: 4,
      alphaLight: 0.14,
    },
  },
  {
    id: 'primer',
    name: '工坊',
    source: 'GitHub Primer',
    description: '高对比蓝色链接色与紧凑圆角，适合工具型和信息密集型界面',
    theme: 'light',
    palette: {
      primary: '#0969da',
      info: '#57606a',
      success: '#1a7f37',
      warning: '#9a6700',
      danger: '#cf222e',
      surfaceLight: '#ffffff',
      textLight: '#1f2328',
      overlay: '#1f2328',
    },
    metrics: {
      spaceToFont: 0.5,
      spaceRatio: 1.45,
      controlToFont: 2.4,
      radiusToSpace: 0.75,
      radiusRatio: 1.3,
      blurFactor: 3,
      panelBlurRatio: 1.2,
      alphaLight: 0.18,
    },
  },
  {
    id: 'carbon',
    name: '碳素',
    source: 'IBM Carbon',
    description: '近直角、低模糊的工业风深色方案，强调数据与结构感',
    theme: 'dark',
    palette: {
      primary: '#0f62fe',
      info: '#8d8d8d',
      success: '#24a148',
      warning: '#f1c21b',
      danger: '#da1e28',
      surfaceDark: '#161616',
      textDark: '#f4f4f4',
      overlay: '#000000',
    },
    metrics: {
      leadingBase: 1.45,
      spaceToFont: 0.5,
      controlToFont: 2.5,
      radiusToSpace: 0.5,
      radiusRatio: 1.2,
      blurFactor: 3,
      panelBlurRatio: 1.15,
      alphaDark: 0.32,
    },
  },
  {
    id: 'nord',
    name: '极夜',
    source: 'Nord',
    description: '低饱和蓝灰与冷调极光色，安静克制的北欧夜景色板',
    theme: 'dark',
    palette: {
      primary: '#88c0d0',
      info: '#81a1c1',
      success: '#a3be8c',
      warning: '#ebcb8b',
      danger: '#bf616a',
      surfaceDark: '#2e3440',
      textDark: '#eceff4',
      overlay: '#1b2028',
    },
    metrics: {
      leadingBase: 1.55,
      spaceToFont: 0.55,
      radiusToSpace: 1,
      radiusRatio: 1.35,
      blurFactor: 5,
      panelBlurRatio: 1.4,
      alphaDark: 0.34,
    },
  },
  {
    id: 'dracula',
    name: '暗夜',
    source: 'Dracula',
    description: '高饱和紫、青、绿点缀的经典暗色主题，适合开发者工具',
    theme: 'dark',
    palette: {
      primary: '#bd93f9',
      info: '#8be9fd',
      success: '#50fa7b',
      warning: '#f1fa8c',
      danger: '#ff5555',
      surfaceDark: '#282a36',
      textDark: '#f8f8f2',
      overlay: '#191a21',
    },
    metrics: {
      leadingBase: 1.5,
      spaceToFont: 0.55,
      radiusToSpace: 1.15,
      radiusRatio: 1.4,
      blurFactor: 5,
      panelBlurRatio: 1.35,
      alphaDark: 0.36,
    },
  },
  {
    id: 'catppuccin',
    name: '拿铁',
    source: 'Catppuccin Mocha',
    description: '柔和粉彩暗色与圆润表面，降低长时间使用的视觉刺激',
    theme: 'dark',
    palette: {
      primary: '#cba6f7',
      info: '#89b4fa',
      success: '#a6e3a1',
      warning: '#f9e2af',
      danger: '#f38ba8',
      surfaceDark: '#1e1e2e',
      textDark: '#cdd6f4',
      overlay: '#11111b',
    },
    metrics: {
      leadingBase: 1.5,
      spaceToFont: 0.55,
      radiusToSpace: 1.25,
      radiusRatio: 1.45,
      blurFactor: 5.5,
      panelBlurRatio: 1.45,
      alphaDark: 0.34,
    },
  },
  {
    id: 'solarized',
    name: '暖纸',
    source: 'Solarized Light',
    description: '暖米色纸面与深青文字，低对比、护眼的阅读型浅色方案',
    theme: 'light',
    palette: {
      primary: '#268bd2',
      info: '#657b83',
      success: '#859900',
      warning: '#b58900',
      danger: '#dc322f',
      surfaceLight: '#fdf6e3',
      textLight: '#073642',
      overlay: '#002b36',
    },
    metrics: {
      leadingBase: 1.55,
      spaceToFont: 0.55,
      spaceRatio: 1.55,
      radiusToSpace: 0.85,
      radiusRatio: 1.3,
      blurFactor: 3.5,
      panelBlurRatio: 1.2,
      alphaLight: 0.22,
    },
  },
]

export function presetSwatches(preset: ThemePreset): string[] {
  const palette = { ...DEFAULT_THEME_CONFIG.palette, ...preset.palette }
  const surface = preset.theme === 'light' ? palette.surfaceLight : palette.surfaceDark
  return [palette.primary, palette.success, palette.warning, surface]
}

export function createDefaultConfig(): CustomizerConfig {
  return {
    palette: { ...DEFAULT_THEME_CONFIG.palette },
    metrics: { ...DEFAULT_THEME_CONFIG.metrics },
    customCss: '',
  }
}

export function formatConfigCode(config: CustomizerConfig): string {
  return JSON.stringify(
    { palette: config.palette, metrics: config.metrics, customCss: config.customCss },
    null,
    2,
  )
}

export function applyConfigFromCode(input: string, config: CustomizerConfig): string {
  let parsed: unknown
  try {
    parsed = JSON.parse(input)
  } catch (error) {
    return `JSON 解析失败：${error instanceof Error ? error.message : String(error)}`
  }
  if (!parsed || typeof parsed !== 'object') return '配置必须是 JSON 对象'
  const data = parsed as {
    palette?: Record<string, unknown>
    metrics?: Record<string, unknown>
    customCss?: unknown
  }
  if (!data.palette || typeof data.palette !== 'object' || !data.metrics || typeof data.metrics !== 'object') {
    return '配置需包含 palette 与 metrics 字段'
  }
  const nextPalette: ThemePalette = { ...DEFAULT_THEME_CONFIG.palette }
  for (const key of Object.keys(nextPalette) as PaletteKey[]) {
    const value = data.palette[key]
    if (typeof value !== 'string' || !/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) {
      return `palette.${key} 需为十六进制颜色（#rgb 或 #rrggbb）`
    }
    nextPalette[key] = value
  }
  const nextMetrics: ThemeMetrics = { ...DEFAULT_THEME_CONFIG.metrics }
  for (const field of metricFields) {
    const value = data.metrics[field.key]
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      return `metrics.${field.key} 需为数字`
    }
    if (value < field.min || value > field.max) {
      return `metrics.${field.key} 需在 ${field.min} - ${field.max} 之间`
    }
    nextMetrics[field.key] = value
  }
  Object.assign(config.palette, nextPalette)
  Object.assign(config.metrics, nextMetrics)
  config.customCss = typeof data.customCss === 'string' ? data.customCss : ''
  return ''
}
