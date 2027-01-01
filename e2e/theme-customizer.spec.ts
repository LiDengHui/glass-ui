import fs from 'node:fs'
import type { Page } from '@playwright/test'
import { expect, openThemeApp, test } from './helpers'

async function openConfigDrawer(page: Page) {
  await page.getByRole('button', { name: '属性配置与导出' }).click()
  await expect(page.locator('.gu-drawer .tc-code-panel')).toBeVisible()
}

async function closeConfigDrawer(page: Page) {
  await page.locator('.gu-drawer__close').click()
  await expect(page.locator('.gu-drawer .tc-code-panel')).toHaveCount(0)
}

test.describe('独立主题定制器行为', () => {
  test('字号滑块、十六进制颜色、自定义 CSS 变量与主题/尺寸实时预览', async ({ page }) => {
    await openThemeApp(page)
    const scope = page.locator('#glass-theme-preview-scope')
    await expect(scope).toBeVisible()

    const scopeVar = (name: string) =>
      scope.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop).trim(), name)
    expect(await scopeVar('--glass-blur')).toBe('28px')
    expect(await scopeVar('--glass-font-md')).toBe('14px')

    const fontRange = page.locator('.tc-metric-row input[type="range"]').first()
    await fontRange.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => scopeVar('--glass-font-md')).toBe('16px')
    await expect(page.locator('#glass-theme-preview-scope .gu-button').first()).toHaveCSS('height', '40px')

    const primaryHex = page.locator('.tc-color-row .tc-hex').first()
    await primaryHex.fill('#8b5cf6')
    await primaryHex.press('Enter')
    await primaryHex.blur()
    await expect.poll(() => scopeVar('--glass-color-primary')).toBe('#8b5cf6')
    await openConfigDrawer(page)
    await expect(page.locator('.tc-code')).toContainText('--glass-color-primary: #8b5cf6;')
    await closeConfigDrawer(page)

    await page.locator('.tc-custom-input').fill('--glass-accent: #ff6b6b;\n--glass-blur: 36px;')
    await expect.poll(() => scopeVar('--glass-accent')).toBe('#ff6b6b')
    await expect.poll(() => scopeVar('--glass-blur')).toBe('36px')

    await openConfigDrawer(page)
    await page.locator('.tc-actions .gu-segmented__item').filter({ hasText: '深色' }).click()
    const darkProvider = page.locator('#glass-theme-preview-scope .glass-theme-dark').first()
    await expect(darkProvider).toBeVisible()
    const darkSurface = await darkProvider.evaluate((el) =>
      getComputedStyle(el).getPropertyValue('--glass-bg-surface').trim(),
    )
    expect(darkSurface).toBe('rgba(12, 17, 30, 0.3)')

    await page.locator('.tc-actions .gu-segmented__item').filter({ hasText: '大' }).click()
    await expect(page.locator('#glass-theme-preview-scope .gu-button').first()).toHaveCSS('height', '50px')
    await expect(page.locator('.tc-code')).toContainText('--glass-font-md: 16px;')
  })

  test('左侧参数常驻，配置与导出收进 Drawer 抽屉', async ({ page }) => {
    await openThemeApp(page)
    await expect(page.locator('.tc-side .tc-card')).toBeVisible()
    await expect(page.locator('.tc-config-trigger')).toBeVisible()
    await expect(page.locator('.tc-config-code')).toHaveCount(0)

    await openConfigDrawer(page)
    await expect(page.locator('.gu-drawer .tc-config-code')).toBeVisible()
    await closeConfigDrawer(page)
    await expect(page.locator('.gu-drawer')).toHaveCount(0)
  })

  test('快速预设可切换专业风格、主题与完整配置', async ({ page }) => {
    await openThemeApp(page)
    const scope = page.locator('#glass-theme-preview-scope')
    const scopeVar = (name: string) =>
      scope.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop).trim(), name)

    await expect(page.locator('.tc-preset')).toHaveCount(13)
    const vision = page.locator('.tc-preset').filter({ hasText: '液态玻璃' })
    await vision.click()
    await expect(vision).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => scopeVar('--glass-color-primary')).toBe('#0a84ff')
    await expect.poll(() => scopeVar('--glass-blur')).toBe('38.5px')
    await expect(page.locator('.tc-custom-input')).toHaveValue('')
    await openConfigDrawer(page)
    const visionConfig = JSON.parse(await page.locator('.tc-config-code').inputValue())
    expect(visionConfig.palette.primary).toBe('#0a84ff')
    expect(visionConfig.metrics.blurFactor).toBe(5)
    expect(visionConfig.customCss).toBe('')
    await closeConfigDrawer(page)

    const linear = page.locator('.tc-preset').filter({ hasText: '极简墨' })
    await linear.click()
    await expect(linear).toHaveAttribute('aria-pressed', 'true')
    const darkProvider = scope.locator('.glass-theme-dark').first()
    await expect(darkProvider).toBeVisible()
    await expect.poll(() => scopeVar('--glass-color-primary')).toBe('#5e6ad2')
    const darkSurface = await darkProvider.evaluate((el) =>
      getComputedStyle(el).getPropertyValue('--glass-bg-surface').trim(),
    )
    expect(darkSurface).toBe('rgba(11, 12, 15, 0.36)')
    await openConfigDrawer(page)
    const linearConfig = JSON.parse(await page.locator('.tc-config-code').inputValue())
    expect(linearConfig.metrics.radiusToSpace).toBe(0.8)
    expect(linearConfig.metrics.alphaDark).toBe(0.36)
  })

  test('下载 glass-theme.css 内容可直接使用，复制与重置可用', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await openThemeApp(page)
    const primaryHex = page.locator('.tc-color-row .tc-hex').first()
    await primaryHex.fill('#0ea5e9')
    await primaryHex.press('Enter')
    await primaryHex.blur()
    await page.locator('.tc-custom-input').fill('--glass-accent: #ff6b6b;')
    await openConfigDrawer(page)

    const downloadPromise = page.waitForEvent('download')
    await page.getByRole('button', { name: '下载 glass-theme.css' }).click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe('glass-theme.css')
    const filePath = await download.path()
    const css = fs.readFileSync(filePath!, 'utf8')
    expect(css).toContain(':root {')
    expect(css).toContain('.glass-theme-light {')
    expect(css).toContain('.glass-theme-dark {')
    expect(css).toContain('.glass-size-small {')
    expect(css).toContain('.glass-size-large {')
    expect(css).toContain('--glass-color-primary: #0ea5e9;')
    expect(css).toContain('--glass-accent: #ff6b6b;')
    expect(css).toContain('--glass-bg-surface: rgba(255, 255, 255, 0.1);')
    expect(css).toContain('--glass-bg-surface: rgba(12, 17, 30, 0.3);')
    await expect(page.getByRole('button', { name: '已下载' })).toBeVisible()

    await page.getByRole('button', { name: '复制 CSS' }).click()
    await expect(page.getByRole('button', { name: '已复制' })).toBeVisible()
    const clipboard = await page.evaluate(() => navigator.clipboard.readText())
    expect(clipboard).toContain('--glass-color-primary: #0ea5e9;')

    await expect(page.getByRole('button', { name: '重置' })).toBeVisible()
    await page.getByRole('button', { name: '重置' }).click()
    await expect(page.locator('.tc-custom-input')).toHaveValue('')
    const scope = page.locator('#glass-theme-preview-scope')
    const font = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-font-md').trim())
    expect(font).toBe('14px')
    const primary = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-color-primary').trim())
    expect(primary).toBe('#409eff')
  })

  test('展示全部组件并支持抽屉内 JSON 与左侧控件双向修改', async ({ page }) => {
    await openThemeApp(page)
    const scope = page.locator('#glass-theme-preview-scope')
    const requiredSelectors = [
      '.gu-button',
      '.gu-icon',
      '.gu-link',
      '.gu-tag',
      '.gu-badge',
      '.gu-avatar',
      '.gu-space',
      '.gu-divider',
      '.gu-progress',
      '.gu-input-group',
      '.gu-input-number',
      '.gu-select',
      '.gu-tree-select',
      '.gu-switch',
      '.gu-slider',
      '.gu-checkbox',
      '.gu-checkbox-group',
      '.gu-radio-group',
      '.gu-rate',
      '.gu-form',
      '.gu-form-item',
      '.gu-card',
      '.gu-collapse',
      '.gu-tree',
      '.gu-skeleton',
      '.gu-empty',
      '.gu-result',
      '.gu-table',
      '.gu-pagination',
      '.gu-tabs',
      '.gu-segmented',
      '.gu-breadcrumb',
      '.gu-steps',
      '.gu-dropdown',
      '.gu-menu',
      '.gu-backtop',
      '.gu-alert',
      '.gu-tooltip__trigger',
      '.gu-popover__trigger',
      '.gu-popconfirm',
      '.gu-carousel',
      '.gu-timeline',
      '.gu-calendar',
      '.gu-image',
      '.gu-infinite-scroll',
      '.gu-scrollbar',
      '.gu-message',
      '.gu-notification',
      '.gu-loading',
      '.glass-config-provider',
    ]
    for (const selector of requiredSelectors) {
      await expect(scope.locator(selector).first(), `预览区应包含 ${selector}`).toBeVisible()
    }
    await expect(scope.getByRole('button', { name: 'Dialog 对话框' })).toBeVisible()
    await expect(scope.getByRole('button', { name: 'Drawer 抽屉' })).toBeVisible()

    // 抽屉内 JSON 修改 -> 左侧控件与预览同步
    await openConfigDrawer(page)
    const code = page.locator('.tc-config-code')
    const parsed = JSON.parse(await code.inputValue())
    parsed.palette.primary = '#ff5500'
    parsed.metrics.fontBase = 18
    parsed.customCss = '--glass-accent: #22c55e;'
    await code.fill(JSON.stringify(parsed, null, 2))
    await expect(page.locator('.tc-color-row .tc-hex').first()).toHaveValue('#ff5500')
    await expect(page.locator('.tc-metric-row input[type="range"]').first()).toHaveValue('18')
    await expect(page.locator('.tc-custom-input')).toHaveValue('--glass-accent: #22c55e;')
    const primary = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-color-primary').trim())
    expect(primary).toBe('#ff5500')
    const font = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-font-md').trim())
    expect(font).toBe('18px')
    const accent = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-accent').trim())
    expect(accent).toBe('#22c55e')

    // 左侧控件修改 -> 抽屉内 JSON 同步
    await closeConfigDrawer(page)
    const primaryHex = page.locator('.tc-color-row .tc-hex').first()
    await primaryHex.fill('#10b981')
    await primaryHex.press('Enter')
    await primaryHex.blur()
    const fontRange = page.locator('.tc-metric-row input[type="range"]').first()
    await fontRange.focus()
    await page.keyboard.press('ArrowLeft')
    await openConfigDrawer(page)
    await expect.poll(async () => JSON.parse(await code.inputValue()).palette.primary).toBe('#10b981')
    await expect.poll(async () => JSON.parse(await code.inputValue()).metrics.fontBase).toBe(17)

    // 非法 JSON：展示错误并禁用导出
    await code.focus()
    await code.fill('{ invalid json')
    await expect(page.locator('.tc-code-error')).toContainText('JSON 解析失败')
    await expect(page.getByRole('button', { name: '下载 glass-theme.css' })).toBeDisabled()

    // 恢复合法 JSON 后可继续导出
    await code.fill(JSON.stringify(parsed, null, 2))
    await expect(page.locator('.tc-code-error')).toHaveCount(0)
    await expect(page.getByRole('button', { name: '下载 glass-theme.css' })).toBeEnabled()
  })

  test('预览浮层在主题作用域内渲染并继承深色主题', async ({ page }) => {
    await openThemeApp(page)
    await openConfigDrawer(page)
    await page.locator('.tc-actions .gu-segmented__item').filter({ hasText: '深色' }).click()
    await closeConfigDrawer(page)
    const scope = page.locator('#glass-theme-preview-scope')
    await scope.getByRole('button', { name: 'Dialog 对话框' }).click()
    const dialog = scope.locator('.gu-dialog')
    await expect(dialog).toBeVisible()
    await expect(scope.locator('.gu-dialog__overlay.glass-theme-dark')).toBeVisible()
    await dialog.getByRole('button', { name: '关闭', exact: true }).click()
    await expect(scope.locator('.gu-dialog')).toHaveCount(0)

    await scope.getByRole('button', { name: 'Drawer 抽屉' }).click()
    const drawer = scope.locator('.gu-drawer')
    await expect(drawer).toBeVisible()
    await expect(drawer).toContainText('Drawer 抽屉预览')
    await page.keyboard.press('Escape')
    await expect(scope.locator('.gu-drawer')).toHaveCount(0)
  })
})
