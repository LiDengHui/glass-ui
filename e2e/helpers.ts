import { test as base, expect, type Page } from '@playwright/test'

export const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use) => {
      const errors: string[] = []
      page.on('pageerror', (error) => {
        errors.push(`pageerror: ${error.message}`)
      })
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console.error: ${message.text()}`)
        if (message.type() === 'warning' && message.text().includes('[Vue warn]')) {
          errors.push(`vue.warn: ${message.text()}`)
        }
      })
      await use()
      expect(errors, `浏览器控制台应无 error / Vue 警告：\n${errors.join('\n')}`).toEqual([])
    },
    { auto: true },
  ],
})

export { expect }

export function storyUrl(id: string) {
  return `/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`
}

export async function openStory(page: Page, id: string) {
  await page.goto(storyUrl(id))
  await page.locator('#storybook-root').waitFor({ state: 'attached' })
  await page.waitForFunction(() => {
    const root = document.querySelector('#storybook-root')
    return Boolean(root && root.children.length > 0)
  })
  await page.waitForTimeout(120)
}

export function storyId(prefix: string, story: string) {
  return `${prefix}--${story
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase()}`
}

export const THEME_APP_URL = 'http://127.0.0.1:6007/'

export async function openThemeApp(page: Page) {
  await page.goto(THEME_APP_URL)
  await page.locator('.theme-customizer').waitFor()
  await page.locator('#glass-theme-preview-scope').waitFor()
  await page.waitForTimeout(120)
}
