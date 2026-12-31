import { expect, openStory, test } from './helpers'

test.describe('全组件渲染冒烟', () => {
  test('所有组件 Default 故事在真实浏览器可渲染且无控制台错误', async ({ page, request }) => {
    test.setTimeout(180000)
    const response = await request.get('/index.json')
    expect(response.ok()).toBe(true)
    const index = (await response.json()) as {
      entries: Record<string, { id: string; type: string; name: string; title: string }>
    }
    const entries = Object.values(index.entries).filter(
      (entry) => entry.type === 'story' && entry.name === 'Default' && !entry.id.startsWith('国际化-'),
    )
    expect(entries.length).toBeGreaterThanOrEqual(41)

    for (const entry of entries) {
      await openStory(page, entry.id)
      const root = page.locator('#storybook-root')
      const rendered = await root.evaluate(
        (el) => el.children.length > 0 && Boolean(el.querySelector('.story-canvas')),
      )
      expect(rendered, `故事 ${entry.id} 应有渲染内容`).toBe(true)
    }
  })
})
