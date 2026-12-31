import { expect, openStory, test } from './helpers'

test.describe('Playwright 环境冒烟', () => {
  test('带图标按钮的文字相对按钮水平居中', async ({ page }) => {
    await openStory(page, '基础组件-glassbutton-按钮--with-icon')
    const button = page.locator('.gu-button')
    await expect(button).toBeVisible()
    await expect(button).toContainText('搜索设备')
    const offset = await button.evaluate((el) => {
      const content = el.querySelector('.gu-button__content')!
      const range = document.createRange()
      range.selectNodeContents(content)
      const buttonRect = el.getBoundingClientRect()
      const textRect = range.getBoundingClientRect()
      return Math.abs(textRect.left + textRect.width / 2 - (buttonRect.left + buttonRect.width / 2))
    })
    expect(offset).toBeLessThan(0.5)
  })

  test('可以加载 Storybook 故事并渲染 Vapor 按钮', async ({ page }) => {
    await openStory(page, '基础组件-glassbutton-按钮--default')
    const button = page.locator('.gu-button')
    await expect(button).toBeVisible()
    await expect(button).toContainText('确定按钮')
    const backdrop = await button.evaluate((el) => getComputedStyle(el).backdropFilter)
    expect(backdrop).toContain('blur(28px)')
  })
})
