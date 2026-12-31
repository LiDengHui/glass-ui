import { expect, openStory, storyId, test } from './helpers'

test.describe('浮层与反馈组件行为', () => {
  test('Dialog 打开、ESC 关闭、遮罩关闭与滚动锁定', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glassdialog-对话框', 'Default'))
    await page.getByRole('button', { name: '打开弹窗' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')

    await page.getByRole('button', { name: '打开弹窗' }).click()
    await expect(dialog).toBeVisible()
    await page.locator('.gu-dialog__overlay').click({ position: { x: 12, y: 12 } })
    await expect(dialog).toBeHidden()
  })

  test('Drawer 打开、取消关闭与 ESC 关闭', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glassdrawer-抽屉', 'Default'))
    await page.getByRole('button', { name: '打开抽屉' }).click()
    const drawer = page.getByRole('dialog')
    await expect(drawer).toBeVisible()
    await expect(page.locator('.gu-drawer')).toContainText('设备详情抽屉')
    await page.getByRole('button', { name: '取消' }).click()
    await expect(drawer).toBeHidden()

    await page.getByRole('button', { name: '打开抽屉' }).click()
    await expect(drawer).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
  })

  test('Tooltip 悬停显示与移出隐藏', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glasstooltip-文字提示', 'Default'))
    const trigger = page.getByRole('button', { name: '悬停查看提示' })
    await trigger.hover()
    const tooltip = page.locator('.gu-tooltip')
    await expect(tooltip).toBeVisible()
    await expect(tooltip).toContainText('毛玻璃文字提示')
    await page.mouse.move(5, 5)
    await expect(tooltip).toHaveCount(0)
  })

  test('Popover 点击打开、ESC 与外部点击关闭', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glasspopover-气泡卡片', 'Default'))
    const trigger = page.getByRole('button', { name: '点击打开气泡卡片' })
    await trigger.click()
    const popover = page.locator('.gu-popover')
    await expect(popover).toBeVisible()
    await expect(popover).toContainText('设备信息')
    await page.keyboard.press('Escape')
    await expect(popover).toHaveCount(0)

    await trigger.click()
    await expect(popover).toBeVisible()
    await page.mouse.click(8, 8)
    await expect(popover).toHaveCount(0)
  })

  test('Dropdown 打开、命令回调、禁用项与键盘 Esc', async ({ page }) => {
    await openStory(page, storyId('导航组件-glassdropdown-下拉菜单', 'Interactive'))
    const trigger = page.getByRole('button', { name: '更多操作 ▾' })
    await trigger.click()
    const panel = page.locator('.gu-dropdown__panel')
    await expect(panel).toBeVisible()
    await expect(panel.locator('.gu-dropdown__item').filter({ hasText: '禁用项' })).toBeDisabled()
    await panel.locator('.gu-dropdown__item').filter({ hasText: '查看详情' }).click()
    await expect(panel).toHaveCount(0)
    await expect(page.getByText('最近命令：view')).toBeVisible()

    await trigger.click()
    await expect(panel).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(panel).toHaveCount(0)
  })

  test('Message、Notification 命令式展示与关闭、Backtop 回顶', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glassmessage-消息提示', 'Default'))
    await page.getByRole('button', { name: '显示消息' }).click()
    const message = page.locator('.gu-message-root .gu-message')
    await expect(message).toBeVisible()
    await expect(message).toContainText('毛玻璃消息提示')
    await message.locator('.gu-message__close').click()
    await expect(message).toHaveCount(0)

    await openStory(page, storyId('反馈组件-glassnotification-通知', 'Default'))
    await page.getByRole('button', { name: '显示通知' }).click()
    const notification = page.locator('.gu-notification-root .gu-notification')
    await expect(notification).toBeVisible()
    await expect(notification).toContainText('设备状态通知')
    await notification.locator('.gu-notification__close').click()
    await expect(notification).toHaveCount(0)

    await openStory(page, storyId('导航组件-glassbacktop-回到顶部', 'Default'))
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
    const backtop = page.locator('.gu-backtop')
    await expect(backtop).toBeVisible()
    await backtop.click()
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBe(0)
  })

  test('Alert 关闭后从页面移除', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glassalert-警告', 'Default'))
    const alerts = page.locator('.gu-alert')
    await expect(alerts).toHaveCount(4)
    await alerts.first().locator('.gu-alert__close').click()
    await expect(alerts).toHaveCount(3)
  })
})
