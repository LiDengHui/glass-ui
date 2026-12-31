import * as sass from 'sass'
import { describe, expect, it } from 'vitest'
import { buildThemeCss, DEFAULT_THEME_CONFIG } from '../packages/glass-ui/src/theme/themeTokens'

function parseVars(css: string, selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const blockRe = new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, 'g')
  const vars: Record<string, string> = {}
  let block: RegExpExecArray | null
  while ((block = blockRe.exec(css)) !== null) {
    for (const match of block[1].matchAll(/(--[A-Za-z0-9_-]+)\s*:\s*([^;]+);/g)) {
      vars[match[1]] = match[2].trim()
    }
  }
  return vars
}

function normalize(value: string): string {
  const hexToRgba = (hex: string) => {
    let raw = hex.slice(1)
    if (raw.length === 3) raw = raw.split('').map((char) => char + char).join('')
    const r = Number.parseInt(raw.slice(0, 2), 16)
    const g = Number.parseInt(raw.slice(2, 4), 16)
    const b = Number.parseInt(raw.slice(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, 1)`
  }
  let normalized = value
    .replace(/#[0-9a-fA-F]{3,8}/g, hexToRgba)
    .replace(/\brgb\(([^)]+)\)/g, 'rgba($1, 1)')
  normalized = normalized
    .replace(/-?\d+(?:\.\d+)?/g, (number) => String(Math.round(Number(number) * 1000) / 1000))
    .replace(/\s+/g, ' ')
    .trim()
  return normalized
}

const scssCss = sass.compileString('@use "packages/glass-ui/src/styles/index.scss";', {
  loadPaths: [process.cwd()],
}).css
const generatedCss = buildThemeCss(DEFAULT_THEME_CONFIG)

describe('主题 Token 契约：themeTokens.ts 与 SCSS 默认值保持一致', () => {
  const selectors = [
    ':root',
    '.glass-theme-light',
    '.glass-theme-dark',
    '.glass-size-small',
    '.glass-size-large',
  ]

  for (const selector of selectors) {
    it(`${selector} 的共享 CSS 变量与 SCSS 编译结果一致`, () => {
      const scssVars = parseVars(scssCss, selector)
      const generatedVars = parseVars(generatedCss, selector)
      const shared = Object.keys(generatedVars).filter((name) => name in scssVars)
      expect(shared.length).toBeGreaterThan(0)
      for (const name of shared) {
        expect(normalize(generatedVars[name]), `${selector} ${name}`).toBe(normalize(scssVars[name]))
      }
    })
  }
})
