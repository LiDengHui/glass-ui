import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ThemeCustomizer from '../apps/theme-customizer/src/ThemeCustomizer.vue'
import {
  buildThemeCss,
  DEFAULT_THEME_CONFIG,
  parseCssVariables,
  type ThemeConfig,
} from '../packages/glass-ui/src/theme/themeTokens'
import { mountGlass, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
})

function cloneConfig(): ThemeConfig {
  return {
    palette: { ...DEFAULT_THEME_CONFIG.palette },
    metrics: { ...DEFAULT_THEME_CONFIG.metrics },
  }
}

describe('主题定制：CSS 变量生成', () => {
  it('默认配置生成与两层 SCSS Token 一致的 CSS 变量', () => {
    const css = buildThemeCss(DEFAULT_THEME_CONFIG)
    expect(css).toContain(':root {')
    expect(css).toContain('.glass-theme-light {')
    expect(css).toContain('.glass-theme-dark {')
    expect(css).toContain('--glass-font-md: 14px;')
    expect(css).toContain('--glass-control-height: 35px;')
    expect(css).toContain('--glass-padding-x: 15.75px;')
    expect(css).toContain('--glass-color-primary: #409eff;')
    expect(css).toContain('--glass-bg-surface: rgba(255, 255, 255, 0.1);')
    expect(css).toContain('--glass-blur: 28px;')
    expect(css).toContain('--glass-blur-dropdown: 35px;')
    expect(css).toContain('--glass-bg-surface: rgba(12, 17, 30, 0.3);')
  })

  it('修改基础层字号与色板后派生变量按倍数联动', () => {
    const config = cloneConfig()
    config.metrics.fontBase = 16
    config.palette.primary = '#123456'
    const css = buildThemeCss(config)
    expect(css).toContain('--glass-font-md: 16px;')
    expect(css).toContain('--glass-control-height: 40px;')
    expect(css).toContain('--glass-padding-x: 18px;')
    expect(css).toContain('--glass-radius-lg: 11.2px;')
    expect(css).toContain('--glass-color-primary: #123456;')
    expect(css).toContain('.glass-size-small {')
    expect(css).toContain('.glass-size-large {')
  })

  it('支持写入自定义 CSS 变量、scoped 预览输出与解析', () => {
    const custom = '--glass-accent: #ff6b6b;\n--glass-blur: 36px;'
    expect(parseCssVariables(custom)).toEqual({
      '--glass-accent': '#ff6b6b',
      '--glass-blur': '36px',
    })
    const css = buildThemeCss(DEFAULT_THEME_CONFIG, { customCss: custom })
    expect(css).toContain('/* 自定义 CSS 变量覆盖 */')
    expect(css).toContain(':root, .glass-theme-light, .glass-theme-dark {')
    expect(css).toContain('--glass-accent: #ff6b6b;')
    expect(css).toContain('--glass-blur: 36px;')

    const scoped = buildThemeCss(DEFAULT_THEME_CONFIG, {
      scope: '#glass-theme-preview-scope',
      customCss: custom,
    })
    expect(scoped).toContain('#glass-theme-preview-scope {')
    expect(scoped).toContain('#glass-theme-preview-scope .glass-theme-dark {')
    expect(scoped).toContain('#glass-theme-preview-scope .glass-size-small {')
    expect(scoped).not.toContain(':root {')
  })

  it('定制器挂载后可实时修改颜色并更新预览样式与导出 CSS', async () => {
    const m = track(mountGlass(ThemeCustomizer))
    await m.tick()
    const scope = m.host.querySelector('#glass-theme-preview-scope')
    expect(scope).not.toBeNull()
    const style = document.head.querySelector<HTMLStyleElement>('style[data-glass-theme-customizer]')
    expect(style?.textContent).toContain('--glass-font-md: 14px;')

    const textarea = m.host.querySelector<HTMLTextAreaElement>('.tc-custom-input')!
    textarea.value = '--glass-accent: #ff6b6b;'
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(style?.textContent).toContain('--glass-accent: #ff6b6b;')

    const range = m.host.querySelector<HTMLInputElement>('input[type="range"]')!
    range.value = '16'
    range.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(style?.textContent).toContain('--glass-font-md: 16px;')
  })

  it('快速预设可应用专业风格的色板、指标、主题与清空自定义 CSS', async () => {
    const m = track(mountGlass(ThemeCustomizer))
    await m.tick()
    const buttons = Array.from(m.host.querySelectorAll<HTMLButtonElement>('.tc-preset'))
    expect(buttons.length).toBeGreaterThanOrEqual(12)
    const style = document.head.querySelector<HTMLStyleElement>('style[data-glass-theme-customizer]')
    const custom = m.host.querySelector<HTMLTextAreaElement>('.tc-custom-input')!

    custom.value = '--glass-accent: #ff6b6b;'
    custom.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()

    const vision = buttons.find((button) => button.textContent?.includes('液态玻璃'))!
    vision.click()
    await nextTick()
    expect(vision.getAttribute('aria-pressed')).toBe('true')
    expect(style?.textContent).toContain('--glass-color-primary: #0a84ff;')
    expect(style?.textContent).toContain('--glass-blur: 38.5px;')
    expect(custom.value).toBe('')

    m.host.querySelector<HTMLButtonElement>('.tc-config-trigger')!.click()
    await nextTick()
    const code = document.querySelector<HTMLTextAreaElement>('.tc-config-code')!
    const visionConfig = JSON.parse(code.value)
    expect(visionConfig.palette.primary).toBe('#0a84ff')
    expect(visionConfig.metrics.blurFactor).toBe(5)
    expect(visionConfig.customCss).toBe('')

    const linear = buttons.find((button) => button.textContent?.includes('极简墨'))!
    linear.click()
    await nextTick()
    expect(linear.getAttribute('aria-pressed')).toBe('true')
    expect(m.host.querySelector('#glass-theme-preview-scope .glass-theme-dark')).not.toBeNull()
    expect(style?.textContent).toContain('--glass-color-primary: #5e6ad2;')
    expect(style?.textContent).toContain('--glass-bg-surface: rgba(11, 12, 15, 0.36);')
    const linearConfig = JSON.parse(code.value)
    expect(linearConfig.metrics.radiusToSpace).toBe(0.8)
    expect(linearConfig.metrics.alphaDark).toBe(0.36)
  })

  it('抽屉内 JSON 属性配置与左侧控件双向同步并校验错误', async () => {
    const m = track(mountGlass(ThemeCustomizer))
    await m.tick()
    expect(document.querySelector('.tc-config-code')).toBeNull()
    m.host.querySelector<HTMLButtonElement>('.tc-config-trigger')!.click()
    await nextTick()
    const code = document.querySelector<HTMLTextAreaElement>('.tc-config-code')!
    const style = document.head.querySelector<HTMLStyleElement>('style[data-glass-theme-customizer]')
    const parsed = JSON.parse(code.value)
    expect(parsed.palette.primary).toBe('#409eff')
    expect(parsed.metrics.fontBase).toBe(14)

    parsed.palette.primary = '#ff0000'
    parsed.metrics.fontBase = 18
    parsed.customCss = '--glass-accent: #00ff00;'
    code.focus()
    code.value = JSON.stringify(parsed, null, 2)
    code.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(m.host.querySelectorAll<HTMLInputElement>('.tc-hex')[0].value).toBe('#ff0000')
    expect(m.host.querySelector<HTMLInputElement>('input[type="range"]')!.value).toBe('18')
    expect(m.host.querySelector<HTMLTextAreaElement>('.tc-custom-input')!.value).toBe('--glass-accent: #00ff00;')
    expect(style?.textContent).toContain('--glass-color-primary: #ff0000;')
    expect(style?.textContent).toContain('--glass-font-md: 18px;')
    expect(style?.textContent).toContain('--glass-accent: #00ff00;')

    code.dispatchEvent(new FocusEvent('blur'))
    await nextTick()
    const range = m.host.querySelector<HTMLInputElement>('input[type="range"]')!
    range.value = '16'
    range.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(JSON.parse(code.value).metrics.fontBase).toBe(16)

    code.focus()
    code.value = '{ bad json'
    code.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(document.querySelector('.tc-code-error')?.textContent).toContain('JSON 解析失败')
    const downloadButton = document.querySelectorAll<HTMLButtonElement>('.tc-action-buttons .gu-button')
    expect(downloadButton[downloadButton.length - 1].disabled).toBe(true)
  })
})
