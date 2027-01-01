// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import {
  GlassConfigProvider,
  GlassButton,
  GlassInput,
  GlassTextarea,
  GlassSwitch,
  GlassSelect,
  GlassSlider,
  GlassTag,
  GlassCard,
  GlassAlert,
  GlassTabs,
  GlassDialog,
  GlassSpace,
  GlassDivider,
  GlassLink,
  GlassBadge,
  GlassAvatar,
  GlassProgress,
  GlassEmpty,
  GlassSkeleton,
  GlassResult,
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassRadio,
  GlassRadioGroup,
  GlassInputNumber,
  GlassForm,
  GlassFormItem,
  GlassRate,
  GlassCollapse,
  GlassSegmented,
  GlassTooltip,
  GlassPopover,
  GlassPopconfirm,
  GlassCarousel,
  GlassCarouselItem,
  GlassTimeline,
  GlassTimelineItem,
  GlassCalendar,
  GlassDatePicker,
  GlassTimePicker,
  GlassImage,
  GlassInfiniteScroll,
  GlassScrollbar,
  GlassDrawer,
  GlassMessage,
  GlassNotification,
  GlassBacktop,
  GlassLoading,
  GlassTable,
  GlassPagination,
  GlassBreadcrumb,
  GlassSteps,
  GlassDropdown,
  GlassMenu,
  GlassTree,
  GlassTreeSelect,
  GlassIcon,
} from '../packages/glass-ui/src/index'

import type { Component } from 'vue'

const allCases: Array<[string, { comp: Component; props?: Record<string, unknown> }]> = [
  ['GlassButton', { comp: GlassButton }],
  ['GlassInput', { comp: GlassInput }],
  ['GlassTextarea', { comp: GlassTextarea }],
  ['GlassDatePicker', { comp: GlassDatePicker, props: { modelValue: '2026-12-31' } }],
  ['GlassTimePicker', { comp: GlassTimePicker, props: { modelValue: '09:30' } }],
  ['GlassSwitch', { comp: GlassSwitch }],
  ['GlassSelect', { comp: GlassSelect }],
  ['GlassSlider', { comp: GlassSlider }],
  ['GlassTag', { comp: GlassTag }],
  ['GlassCard', { comp: GlassCard }],
  ['GlassAlert', { comp: GlassAlert }],
  ['GlassTabs', { comp: GlassTabs }],
  ['GlassDialog（关闭态）', { comp: GlassDialog, props: { modelValue: false } }],
  ['GlassDialog（打开态）', { comp: GlassDialog, props: { modelValue: true } }],
  ['GlassSpace', { comp: GlassSpace }],
  ['GlassDivider', { comp: GlassDivider }],
  ['GlassLink', { comp: GlassLink }],
  ['GlassBadge', { comp: GlassBadge, props: { value: 5 } }],
  ['GlassAvatar', { comp: GlassAvatar }],
  ['GlassProgress', { comp: GlassProgress, props: { percentage: 40 } }],
  ['GlassEmpty', { comp: GlassEmpty }],
  ['GlassSkeleton', { comp: GlassSkeleton }],
  ['GlassResult', { comp: GlassResult }],
  ['GlassCheckbox', { comp: GlassCheckbox, props: { label: '同意' } }],
  ['GlassCheckboxGroup', { comp: GlassCheckboxGroup }],
  ['GlassRadio', { comp: GlassRadio, props: { label: '选项' } }],
  ['GlassRadioGroup', { comp: GlassRadioGroup }],
  ['GlassInputNumber', { comp: GlassInputNumber }],
  ['GlassForm', { comp: GlassForm }],
  ['GlassFormItem', { comp: GlassFormItem, props: { label: '字段', prop: 'name' } }],
  ['GlassRate', { comp: GlassRate }],
  ['GlassCollapse', { comp: GlassCollapse }],
  ['GlassSegmented', { comp: GlassSegmented }],
  ['GlassTooltip', { comp: GlassTooltip, props: { content: '提示' } }],
  ['GlassPopover', { comp: GlassPopover, props: { content: '内容' } }],
  ['GlassPopconfirm', { comp: GlassPopconfirm, props: { title: '确认', content: '内容' } }],
  ['GlassCarousel', { comp: GlassCarousel, props: { autoplay: false } }],
  ['GlassCarouselItem', { comp: GlassCarouselItem }],
  ['GlassTimeline', { comp: GlassTimeline }],
  ['GlassTimelineItem', { comp: GlassTimelineItem, props: { timestamp: '2026-12-31' } }],
  ['GlassCalendar', { comp: GlassCalendar }],
  ['GlassImage', { comp: GlassImage, props: { src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E' } }],
  ['GlassInfiniteScroll', { comp: GlassInfiniteScroll }],
  ['GlassScrollbar', { comp: GlassScrollbar }],
  ['GlassDrawer（关闭态）', { comp: GlassDrawer, props: { modelValue: false } }],
  ['GlassDrawer（打开态）', { comp: GlassDrawer, props: { modelValue: true } }],
  ['GlassMessage', { comp: GlassMessage, props: { message: '消息' } }],
  ['GlassNotification', { comp: GlassNotification, props: { title: '通知', message: '内容' } }],
  ['GlassBacktop', { comp: GlassBacktop }],
  ['GlassLoading', { comp: GlassLoading }],
  ['GlassTable', { comp: GlassTable }],
  ['GlassPagination', { comp: GlassPagination, props: { total: 50 } }],
  ['GlassBreadcrumb', { comp: GlassBreadcrumb }],
  ['GlassSteps', { comp: GlassSteps }],
  ['GlassDropdown', { comp: GlassDropdown }],
  ['GlassMenu', { comp: GlassMenu, props: { items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B', children: [{ key: 'b1', label: 'B1' }] }], defaultOpenKeys: ['b'] } }],
  ['GlassTree', { comp: GlassTree }],
  ['GlassTreeSelect', { comp: GlassTreeSelect }],
  ['GlassIcon', { comp: GlassIcon, props: { icon: 'ep:search' } }],
]

describe('全部组件 SSR 渲染安全（纯 Node 环境，无 window/document）', () => {
  for (const [label, item] of allCases) {
    it(`${label} 服务端 renderToString 不抛错`, async () => {
      const app = createSSRApp({
        render: () =>
          h(GlassConfigProvider, { theme: 'dark', locale: 'en-US' }, {
            default: () => h(item.comp as never, item.props),
          }),
      })
      await expect(renderToString(app)).resolves.toBeDefined()
    })
  }

  it('Vapor 组件 SSR 输出真实 HTML（Tag/Button/Switch）', async () => {
    const tagApp = createSSRApp({
      render: () => h(GlassTag, { round: true }, { default: () => 'tag-text-ssr' }),
    })
    const tagHtml = await renderToString(tagApp)
    expect(tagHtml).toContain('gu-tag')
    expect(tagHtml).toContain('tag-text-ssr')

    const btnApp = createSSRApp({
      render: () => h(GlassButton, { type: 'primary' }, { default: () => 'btn-ssr' }),
    })
    const btnHtml = await renderToString(btnApp)
    expect(btnHtml).toContain('gu-button')
    expect(btnHtml).toContain('btn-ssr')

    const swApp = createSSRApp({ render: () => h(GlassSwitch, { modelValue: true }) })
    const swHtml = await renderToString(swApp)
    expect(swHtml).toContain('gu-switch')
    expect(swHtml).toContain('is-checked')
  })
})
