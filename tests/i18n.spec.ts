import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import zhCN from '../packages/glass-ui/src/i18n/locales/zh-CN'
import {
  DEFAULT_LOCALE,
  getLocaleMessages,
  loadLocale,
  mergeLocaleMessages,
  registerLocaleLoader,
  setLocale,
  useI18n,
} from '../packages/glass-ui/src/i18n'
import GlassConfigProvider from '../packages/glass-ui/src/components/config-provider/GlassConfigProvider.vue'
import { mountGlass, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}

afterEach(async () => {
  while (cleanups.length) cleanups.pop()!()
  await setLocale(DEFAULT_LOCALE)
})

function createProbe() {
  return {
    setup() {
      const { t, locale } = useI18n()
      return () =>
        h(
          'div',
          { class: 'i18n-probe' },
          `${locale.value}|${t('pagination.total', { total: 128 })}|${t('tree.expand')}`,
        )
    },
  }
}

describe('国际化 i18n', () => {
  it('默认 zh-CN 词典并支持参数插值与新增词条', async () => {
    await setLocale('zh-CN')
    const m = track(mountGlass(createProbe()))
    await nextTick()
    expect(m.host.querySelector('.i18n-probe')?.textContent).toBe('zh-CN|共 128 条|展开节点')
    expect(zhCN.form.required).toBe('此项为必填项')
  })

  it('setLocale 动态加载英文词典并更新界面，ConfigProvider 局部语言可覆盖', async () => {
    await setLocale('en-US')
    expect(getLocaleMessages('en-US')?.pagination.total).toBe('Total {total}')
    const global = track(mountGlass(createProbe()))
    await nextTick()
    expect(global.host.querySelector('.i18n-probe')?.textContent).toBe('en-US|Total 128|Expand node')

    const local = track(
      mountGlass(GlassConfigProvider, { locale: 'zh-CN' }, { slots: { default: () => h(createProbe()) } }),
    )
    await nextTick()
    expect(local.host.querySelector('.i18n-probe')?.textContent).toBe('zh-CN|共 128 条|展开节点')
  })

  it('支持自定义语言加载器、并发加载复用与局部词条合并', async () => {
    let loadCount = 0
    const customDict = structuredClone(zhCN)
    customDict.common.empty = '自定义空状态'
    registerLocaleLoader('xx-XX', () => {
      loadCount += 1
      return new Promise((resolve) => setTimeout(() => resolve(customDict), 10))
    })
    mergeLocaleMessages('xx-XX', {
      common: { ...customDict.common, empty: '合并后的空状态' },
      form: { ...customDict.form, required: '自定义必填提示' },
    })

    const [first, second] = await Promise.all([loadLocale('xx-XX'), loadLocale('xx-XX')])
    expect(loadCount).toBe(1)
    expect(first).toBe(second)
    expect(getLocaleMessages('xx-XX')?.common.empty).toBe('合并后的空状态')
    expect(getLocaleMessages('xx-XX')?.form.required).toBe('自定义必填提示')

    await setLocale('xx-XX')
    const target = { setup: () => { const { t } = useI18n(); return () => h('span', { class: 'custom-probe' }, t('common.empty')) } }
    const m = track(mountGlass(target))
    await nextTick()
    expect(m.host.querySelector('.custom-probe')?.textContent).toBe('合并后的空状态')
  })

  it('GlassConfigProvider 传入 locale 会自动加载词典', async () => {
    const m = track(
      mountGlass(GlassConfigProvider, { locale: 'en-US' }, {
        slots: { default: () => h(createProbe()) },
      }),
    )
    await m.tick()
    await new Promise((resolve) => setTimeout(resolve, 30))
    await m.tick()
    expect(m.host.querySelector('.i18n-probe')?.textContent).toContain('Total 128')
  })
})
