import { expect, openStory, storyId, test } from './helpers'

test.describe('Others 组件行为', () => {
  test('Popconfirm 打开、确认关闭与取消', async ({ page }) => {
    await openStory(page, storyId('反馈组件-glasspopconfirm-气泡确认框', 'Default'))
    await page.getByRole('button', { name: '删除设备' }).click()
    const popover = page.locator('.gu-popover')
    await expect(popover).toBeVisible()
    await expect(popover).toContainText('删除确认')
    await popover.getByRole('button', { name: '确定' }).click()
    await expect(popover).toHaveCount(0)

    await page.getByRole('button', { name: '删除设备' }).click()
    await expect(popover).toBeVisible()
    await popover.getByRole('button', { name: '取消' }).click()
    await expect(popover).toHaveCount(0)
  })

  test('Carousel 指示器、箭头切换与键盘焦点', async ({ page }) => {
    await openStory(page, storyId('数据展示-glasscarousel-走马灯', 'Default'))
    const indicators = page.locator('.gu-carousel__indicator')
    await expect(indicators).toHaveCount(3)
    await indicators.nth(1).click()
    await expect(indicators.nth(1)).toHaveAttribute('aria-selected', 'true')
    await page.getByRole('button', { name: '下一张' }).click()
    await expect(indicators.nth(2)).toHaveAttribute('aria-selected', 'true')
    await page.getByRole('button', { name: '上一张' }).click()
    await expect(indicators.nth(1)).toHaveAttribute('aria-selected', 'true')
  })

  test('Timeline 渲染节点与倒序样式', async ({ page }) => {
    await openStory(page, storyId('数据展示-glasstimeline-时间线', 'LightGlass'))
    const timeline = page.locator('.gu-timeline')
    await expect(timeline).toHaveClass(/is-reverse/)
    await expect(timeline.locator('.gu-timeline-item')).toHaveCount(4)
    await expect(timeline).toContainText('设备配网完成')
    await expect(timeline.locator('.gu-timeline-item.is-hollow')).toHaveCount(1)
  })

  test('Calendar 选择日期、切换月份与今天', async ({ page }) => {
    await openStory(page, storyId('数据展示-glasscalendar-日历', 'Default'))
    const calendar = page.locator('.gu-calendar')
    await expect(calendar).toBeVisible()
    await expect(calendar.locator('.gu-calendar__title')).toContainText('2026')
    const day15 = calendar.locator('.gu-calendar__day:not(.is-outside)').filter({ hasText: /^15$/ })
    await day15.click()
    await expect(day15).toHaveClass(/is-selected/)
    await calendar.getByRole('button', { name: '下个月' }).click()
    await expect(calendar.locator('.gu-calendar__title')).toContainText('2027')
    await calendar.getByRole('button', { name: '今天' }).click()
    await expect(calendar.locator('.gu-calendar__day.is-selected')).toHaveCount(1)
  })

  test('Image 预览、切换与 ESC 关闭', async ({ page }) => {
    await openStory(page, storyId('数据展示-glassimage-图片', 'Default'))
    await page.locator('.gu-image').click()
    const preview = page.locator('.gu-image-preview')
    await expect(preview).toBeVisible()
    await expect(preview.locator('.gu-image-preview__img')).toHaveAttribute('src', /Glass%2001|Glass 01/)
    await preview.getByRole('button', { name: '下一张' }).click()
    await expect(preview.locator('.gu-image-preview__img')).toHaveAttribute('src', /Glass%2002|Glass 02/)
    await page.keyboard.press('Escape')
    await expect(preview).toHaveCount(0)
  })

  test('InfiniteScroll 滚动触底加载并展示加载状态', async ({ page }) => {
    await openStory(page, storyId('数据展示-glassinfinitescroll-无限滚动', 'Default'))
    const root = page.locator('.gu-infinite-scroll')
    await expect(root).toBeVisible()
    await expect(root).toContainText('设备列表项 12')
    await root.evaluate((el) => {
      el.scrollTop = el.scrollHeight
    })
    await expect(root.locator('.gu-infinite-scroll__status')).toBeVisible()
    await expect(root).toContainText('设备列表项 18')
    await root.evaluate((el) => {
      el.scrollTop = el.scrollHeight
    })
    await expect(root).toContainText('设备列表项 24')
  })
})
