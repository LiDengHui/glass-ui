import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, openStory, openThemeApp, storyId, test } from './helpers'

async function audit(page: Page, include = '#storybook-root') {
  const results = await new AxeBuilder({ page })
    .include(include)
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  const serious = results.violations
    .filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''))
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 3).map((node) => node.target),
    }))
  expect(serious).toEqual([])
}

test.describe('无障碍审计（axe-core）', () => {
  test('关键组件与主题定制器无 serious / critical 违规', async ({ page }) => {
    test.setTimeout(120000)

    await openStory(page, storyId('基础组件-glassbutton-按钮', 'Sizes'))
    await audit(page)

    await openStory(page, storyId('表单组件-glassinput-输入框', 'Slots'))
    await audit(page)

    await openStory(page, storyId('表单组件-glassselect-选择器', 'Default'))
    await audit(page)

    await openStory(page, storyId('表单组件-glasstextarea-文本域', 'Default'))
    await audit(page)

    await openStory(page, storyId('表单组件-glassdatepicker-日期选择器', 'Default'))
    await page.locator('.gu-picker__control').click()
    await expect(page.locator('.gu-picker__panel')).toBeVisible()
    await audit(page, '.gu-picker__panel')

    await openStory(page, storyId('表单组件-glasstimepicker-时间选择器', 'Default'))
    await page.locator('.gu-picker__control').click()
    await expect(page.locator('.gu-picker__panel')).toBeVisible()
    await audit(page, '.gu-picker__panel')

    await openStory(page, storyId('表单组件-glassform-表单', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glasstable-表格', 'TreeTable'))
    await audit(page)

    await openStory(page, storyId('数据展示-glasstree-树形控件', 'Default'))
    await audit(page)

    await openStory(page, storyId('反馈组件-glassdialog-对话框', 'Default'))
    await page.getByRole('button', { name: '打开弹窗' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await audit(page, '.gu-dialog')

    await openStory(page, storyId('反馈组件-glasspopconfirm-气泡确认框', 'Default'))
    await page.getByRole('button', { name: '删除设备' }).click()
    await expect(page.locator('.gu-popover')).toBeVisible()
    await audit(page, '.gu-popover')

    await openStory(page, storyId('数据展示-glasscarousel-走马灯', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glasstimeline-时间线', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glasscalendar-日历', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glassimage-图片', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glassinfinitescroll-无限滚动', 'Default'))
    await audit(page)

    await openStory(page, storyId('数据展示-glassscrollbar-滚动条', 'Default'))
    await audit(page)

    await openThemeApp(page)
    await audit(page, '#app')
  })
})
