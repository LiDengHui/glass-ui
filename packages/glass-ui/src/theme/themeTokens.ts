export interface ThemePalette {
  primary: string
  success: string
  warning: string
  danger: string
  info: string
  surfaceLight: string
  surfaceDark: string
  textLight: string
  textDark: string
  overlay: string
  white: string
}

export interface ThemeMetrics {
  fontBase: number
  fontRatio: number
  leadingBase: number
  leadingRatio: number
  spaceToFont: number
  spaceRatio: number
  controlToFont: number
  controlRatio: number
  radiusToSpace: number
  radiusRatio: number
  borderBase: number
  borderRatio: number
  blurFactor: number
  panelBlurRatio: number
  alphaLight: number
  alphaDark: number
}

export interface ThemeConfig {
  palette: ThemePalette
  metrics: ThemeMetrics
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  palette: {
    primary: '#409eff',
    success: '#67c23a',
    warning: '#e6a23c',
    danger: '#f56c6c',
    info: '#909399',
    surfaceLight: '#ffffff',
    surfaceDark: '#0c111e',
    textLight: '#18213d',
    textDark: '#f3f6ff',
    overlay: '#0a0f1e',
    white: '#ffffff',
  },
  metrics: {
    fontBase: 14,
    fontRatio: 1.2,
    leadingBase: 1.4,
    leadingRatio: 1.1,
    spaceToFont: 0.5,
    spaceRatio: 1.5,
    controlToFont: 2.5,
    controlRatio: 1.25,
    radiusToSpace: 1,
    radiusRatio: 1.4,
    borderBase: 1,
    borderRatio: 3,
    blurFactor: 4,
    panelBlurRatio: 1.25,
    alphaLight: 0.1,
    alphaDark: 0.3,
  },
}

function round(value: number, digits = 4): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function px(value: number): string {
  return `${round(value, 3)}px`
}

function hexToRgb(hex: string): [number, number, number] {
  let value = hex.trim().replace(/^#/, '')
  if (value.length === 3) value = value.split('').map((char) => char + char).join('')
  if (!/^[0-9a-fA-F]{6}$/.test(value)) return [0, 0, 0]
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ]
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${round(alpha, 4)})`
}

interface DerivedMetrics {
  spaceBase: number
  spaceXs: number
  spaceSm: number
  spaceMd: number
  spaceLg: number
  spaceXl: number
  controlSm: number
  controlMd: number
  controlLg: number
  fontSm: number
  fontMd: number
  fontLg: number
  radiusMd: number
  radiusLg: number
  radiusXl: number
}

function deriveMetrics(metrics: ThemeMetrics): DerivedMetrics {
  const spaceBase = metrics.fontBase * metrics.spaceToFont
  const controlBase = metrics.fontBase * metrics.controlToFont
  const radiusBase = spaceBase * metrics.radiusToSpace
  return {
    spaceBase,
    spaceXs: spaceBase / metrics.spaceRatio,
    spaceSm: spaceBase,
    spaceMd: spaceBase * metrics.spaceRatio,
    spaceLg: spaceBase * Math.pow(metrics.spaceRatio, 2),
    spaceXl: spaceBase * Math.pow(metrics.spaceRatio, 3),
    controlSm: controlBase / metrics.controlRatio,
    controlMd: controlBase,
    controlLg: controlBase * metrics.controlRatio,
    fontSm: metrics.fontBase / metrics.fontRatio,
    fontMd: metrics.fontBase,
    fontLg: metrics.fontBase * metrics.fontRatio,
    radiusMd: radiusBase,
    radiusLg: radiusBase * metrics.radiusRatio,
    radiusXl: radiusBase * Math.pow(metrics.radiusRatio, 2),
  }
}

function buildBaseVars(config: ThemeConfig, derived: DerivedMetrics): Record<string, string> {
  const p = config.palette
  const m = config.metrics
  const spaceBase = m.fontBase * m.spaceToFont
  const controlBase = m.fontBase * m.controlToFont
  const radiusBase = spaceBase * m.radiusToSpace
  const spaceSm = spaceBase
  const fontRatio = m.fontRatio
  const tintBase = 16
  const tintRatio = 1.4

  return {
    '--glass-base-font': px(m.fontBase),
    '--glass-font-ratio': String(round(fontRatio, 4)),
    '--glass-base-leading': String(round(m.leadingBase, 4)),
    '--glass-leading-ratio': String(round(m.leadingRatio, 4)),
    '--glass-base-space': px(spaceBase),
    '--glass-space-ratio': String(round(m.spaceRatio, 4)),
    '--glass-base-control': px(controlBase),
    '--glass-control-ratio': String(round(m.controlRatio, 4)),
    '--glass-radius-ratio': String(round(m.radiusRatio, 4)),
    '--glass-base-border': px(m.borderBase),
    '--glass-border-ratio': String(round(m.borderRatio, 4)),
    '--glass-alpha-ratio': '1.6',
    '--glass-tint-base': `${tintBase}%`,
    '--glass-tint-ratio': String(tintRatio),
    '--glass-c-blue': p.primary,
    '--glass-c-green': p.success,
    '--glass-c-amber': p.warning,
    '--glass-c-red': p.danger,
    '--glass-c-gray': p.info,
    '--glass-c-white': p.white,
    '--glass-c-paper-light': p.surfaceLight,
    '--glass-c-paper-dark': p.surfaceDark,
    '--glass-c-ink-light': p.textLight,
    '--glass-c-ink-dark': p.textDark,
    '--glass-c-overlay': p.overlay,
    '--glass-font-xs': px(m.fontBase / Math.pow(fontRatio, 2)),
    '--glass-font-sm': px(m.fontBase / fontRatio),
    '--glass-font-md': px(m.fontBase),
    '--glass-font-lg': px(m.fontBase * fontRatio),
    '--glass-font-xl': px(m.fontBase * Math.pow(fontRatio, 2)),
    '--glass-font-xxl': px(m.fontBase * Math.pow(fontRatio, 3)),
    '--glass-leading-tight': String(round(m.leadingBase / m.leadingRatio, 4)),
    '--glass-leading-body': String(round(m.leadingBase, 4)),
    '--glass-leading-relaxed': String(round(m.leadingBase * m.leadingRatio, 4)),
    '--glass-leading-solid': '1',
    '--glass-space-xs': px(derived.spaceXs),
    '--glass-space-sm': px(derived.spaceSm),
    '--glass-space-md': px(derived.spaceMd),
    '--glass-space-lg': px(derived.spaceLg),
    '--glass-space-xl': px(derived.spaceXl),
    '--glass-radius-sm': px(radiusBase / m.radiusRatio),
    '--glass-radius-md': px(radiusBase),
    '--glass-radius-lg': px(derived.radiusLg),
    '--glass-radius-xl': px(derived.radiusXl),
    '--glass-radius-pill': '999px',
    '--glass-border-width': px(m.borderBase),
    '--glass-focus-ring-width': px(m.borderBase * m.borderRatio),
    '--glass-tint-xs': `${round(tintBase / tintRatio, 3)}%`,
    '--glass-tint-sm': `${tintBase}%`,
    '--glass-tint-md': `${round(tintBase * tintRatio, 3)}%`,
    '--glass-tint-lg': `${round(tintBase * Math.pow(tintRatio, 2), 3)}%`,
    '--glass-color-primary': p.primary,
    '--glass-color-success': p.success,
    '--glass-color-warning': p.warning,
    '--glass-color-danger': p.danger,
    '--glass-color-info': p.info,
    '--glass-color-on-accent': p.white,
    '--glass-accent': 'var(--glass-color-primary)',
    '--glass-icon-btn-size': px(derived.spaceLg * m.radiusRatio),
    '--glass-switch-pad': px(derived.spaceXs),
    '--glass-noise-tile': px(spaceSm * 24),
    '--glass-scrollbar-size': px(derived.spaceMd),
  }
}

function buildThemeVars(
  theme: 'light' | 'dark',
  config: ThemeConfig,
  derived: DerivedMetrics,
): Record<string, string> {
  const p = config.palette
  const m = config.metrics
  const surface = theme === 'light' ? p.surfaceLight : p.surfaceDark
  const text = theme === 'light' ? p.textLight : p.textDark
  const borderTint = p.white
  const white = p.white
  const overlay = p.overlay
  const alphaBase = theme === 'light' ? m.alphaLight : m.alphaDark
  const alphaXs = alphaBase / 1.6
  const alphaMd = alphaBase * 1.6
  const alphaLg = alphaBase * Math.pow(1.6, 2)

  const themeExtras =
    theme === 'light'
      ? {
          saturation: 200,
          borderAlpha: 0.5,
          highlightAlpha: 0.9,
          highlightBottomAlpha: 0.16,
          dividerAlpha: 0.24,
          sheenTopAlpha: 0.32,
          sheenBottomAlpha: 0.05,
          noiseAlpha: 0.055,
          textSecondaryAlpha: 0.64,
          shadowAlpha: 0.14,
          dropdownAlpha: 0.55,
          noticeAlpha: 0.32,
          overlayAlpha: 0.28,
        }
      : {
          saturation: 180,
          borderAlpha: 0.26,
          highlightAlpha: 0.48,
          highlightBottomAlpha: 0.08,
          dividerAlpha: 0.12,
          sheenTopAlpha: 0.18,
          sheenBottomAlpha: 0.02,
          noiseAlpha: 0.075,
          textSecondaryAlpha: 0.66,
          shadowAlpha: 0.38,
          dropdownAlpha: 0.76,
          noticeAlpha: 0.56,
          overlayAlpha: 0.32,
        }

  const shadowOffsetY = derived.spaceSm
  const shadowBlur = derived.spaceBase * 4

  return {
    '--glass-saturation': `${themeExtras.saturation}%`,
    '--glass-disabled-opacity': '0.48',
    '--glass-blur': px(derived.spaceBase * m.blurFactor),
    '--glass-blur-dropdown': px(derived.spaceBase * m.blurFactor * m.panelBlurRatio),
    '--glass-noise-opacity': String(themeExtras.noiseAlpha),
    '--glass-bg-surface': rgba(surface, alphaBase),
    '--glass-bg-surface-hover': rgba(surface, alphaMd),
    '--glass-bg-surface-strong': rgba(surface, alphaLg),
    '--glass-bg-surface-faint': rgba(surface, alphaXs),
    '--glass-bg-dropdown': rgba(surface, themeExtras.dropdownAlpha),
    '--glass-bg-notice': rgba(surface, themeExtras.noticeAlpha),
    '--glass-bg-panel': rgba(surface, themeExtras.dropdownAlpha),
    '--glass-bg-track': rgba(surface, alphaMd),
    '--glass-text-color': rgba(text, 1),
    '--glass-text-secondary': rgba(text, themeExtras.textSecondaryAlpha),
    '--glass-border-color': rgba(borderTint, themeExtras.borderAlpha),
    '--glass-divider-color': rgba(borderTint, themeExtras.dividerAlpha),
    '--glass-inset-top': rgba(white, themeExtras.highlightAlpha),
    '--glass-inset-bottom': rgba(white, themeExtras.highlightBottomAlpha),
    '--glass-sheen-gradient': `linear-gradient(155deg, ${rgba(white, themeExtras.sheenTopAlpha)} 0%, ${rgba(white, themeExtras.sheenBottomAlpha)} 42%, transparent 100%)`,
    '--glass-shadow-elevation': `0 ${px(shadowOffsetY)} ${px(shadowBlur)} ${rgba(overlay, themeExtras.shadowAlpha)}`,
    '--glass-shadow-hover': `0 ${px(shadowOffsetY * 1.25)} ${px(shadowBlur * 1.25)} ${rgba(overlay, themeExtras.shadowAlpha * 1.25)}`,
    '--glass-dropdown-shadow': `0 ${px(derived.spaceMd)} ${px(derived.spaceBase * 4 * 1.6)} ${rgba(overlay, themeExtras.shadowAlpha * 1.25)}`,
    '--glass-overlay-bg': rgba(overlay, themeExtras.overlayAlpha),
    '--glass-overlay-blur': px(derived.spaceSm * 1.5),
    '--glass-slider-thumb-bg': rgba(white, 0.94),
    '--glass-switch-thumb-bg': rgba(white, 0.92),
    '--glass-thumb-shadow': `0 ${px(derived.spaceXs)} ${px(m.fontBase)} ${rgba(overlay, 0.22)}`,
    '--glass-scrollbar-thumb': rgba(text, 0.3),
    '--glass-scrollbar-thumb-hover': rgba(text, 0.46),
    '--glass-scrollbar-thumb-active': rgba(text, 0.6),
  }
}

function buildSizeTier(derived: DerivedMetrics, tier: 'small' | 'default' | 'large'): Record<string, string> {
  const table = {
    small: {
      height: derived.controlSm,
      font: derived.fontSm,
      padX: derived.spaceMd,
      gap: derived.spaceXs,
      radius: derived.radiusMd,
    },
    default: {
      height: derived.controlMd,
      font: derived.fontMd,
      padX: derived.spaceLg,
      gap: derived.spaceSm,
      radius: derived.radiusLg,
    },
    large: {
      height: derived.controlLg,
      font: derived.fontLg,
      padX: derived.spaceXl,
      gap: derived.spaceSm,
      radius: derived.radiusXl,
    },
  }[tier]

  return {
    '--glass-control-height': px(table.height),
    '--glass-font-size': px(table.font),
    '--glass-padding-x': px(table.padX),
    '--glass-gap': px(table.gap),
    '--glass-radius': px(table.radius),
  }
}

function formatDeclarations(vars: Record<string, string>, indent = '  '): string {
  return Object.entries(vars)
    .map(([name, value]) => `${indent}${name}: ${value};`)
    .join('\n')
}

function block(selector: string, vars: Record<string, string>): string {
  return `${selector} {\n${formatDeclarations(vars)}\n}`
}

export function parseCssVariables(input: string): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const match of input.matchAll(/(--[A-Za-z0-9_-]+)\s*:\s*([^;}\n]+);?/g)) {
    const value = match[2].trim()
    if (value) vars[match[1]] = value
  }
  return vars
}

export function buildThemeCss(
  config: ThemeConfig,
  options: { scope?: string; customCss?: string } = {},
): string {
  const derived = deriveMetrics(config.metrics)
  const baseVars = buildBaseVars(config, derived)
  const lightVars = buildThemeVars('light', config, derived)
  const darkVars = buildThemeVars('dark', config, derived)
  const defaultTier = buildSizeTier(derived, 'default')
  const smallTier = buildSizeTier(derived, 'small')
  const largeTier = buildSizeTier(derived, 'large')
  const customVars = parseCssVariables(options.customCss ?? '')
  const sections: string[] = []

  if (options.scope) {
    const scope = options.scope
    sections.push(block(scope, { ...baseVars, ...defaultTier, ...lightVars, ...customVars }))
    sections.push(block(`${scope} .glass-theme-light`, { ...lightVars, ...customVars }))
    sections.push(block(`${scope} .glass-theme-dark`, { ...darkVars, ...customVars }))
    sections.push(block(`${scope} .glass-size-small`, smallTier))
    sections.push(block(`${scope} .glass-size-large`, largeTier))
    return `${sections.join('\n\n')}\n`
  }

  sections.push(
    [
      '/* Glass UI 主题定制导出文件（glass-theme.css）',
      ' * 使用方法：在引入 @dhlx/glass-ui/style.css 之后引入本文件；',
      ' * 例如：import "glass-theme.css" 或 <link rel="stylesheet" href="glass-theme.css">',
      ' */',
    ].join('\n'),
  )
  sections.push(block(':root', { ...baseVars, ...defaultTier, ...lightVars }))
  sections.push(block('.glass-theme-light', lightVars))
  sections.push(block('.glass-theme-dark', darkVars))
  sections.push(block('.glass-size-small', smallTier))
  sections.push(block('.glass-size-large', largeTier))
  if (Object.keys(customVars).length > 0) {
    sections.push(`/* 自定义 CSS 变量覆盖 */\n${block(':root, .glass-theme-light, .glass-theme-dark', customVars)}`)
  }
  return `${sections.join('\n\n')}\n`
}
