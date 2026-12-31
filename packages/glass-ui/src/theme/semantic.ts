import type { GlassType } from '../types'

export type GlassSemanticStatus = 'info' | 'success' | 'warning' | 'error'

export const GLASS_TYPE_COLORS: Record<GlassType, string> = {
  primary: 'var(--glass-color-primary)',
  success: 'var(--glass-color-success)',
  warning: 'var(--glass-color-warning)',
  danger: 'var(--glass-color-danger)',
  info: 'var(--glass-color-info)',
}

export const SEMANTIC_STATUS_COLORS: Record<GlassSemanticStatus, string> = {
  info: 'var(--glass-color-primary)',
  success: 'var(--glass-color-success)',
  warning: 'var(--glass-color-warning)',
  error: 'var(--glass-color-danger)',
}

export const SEMANTIC_STATUS_ICONS: Record<GlassSemanticStatus, string> = {
  info: 'ep:info-filled',
  success: 'ep:circle-check',
  warning: 'ep:warning',
  error: 'ep:circle-close',
}

export function resolveTypeAccentStyle(
  accent: string | undefined,
  accentStyle: Record<string, string>,
  type: GlassType,
): Record<string, string> {
  if (!accent && type !== 'primary') {
    return { ...accentStyle, '--glass-accent': GLASS_TYPE_COLORS[type] }
  }
  return accentStyle
}
