import {
  computed,
  inject,
  provide,
  reactive,
  ref,
  type ComputedRef,
  type InjectionKey,
} from 'vue'
import zhCN from './locales/zh-CN'
import type { GlassDictionary, GlassLocale } from './types'

export type { GlassDictionary, GlassLocale }

export type LocaleLoader = () => Promise<GlassDictionary | { default: GlassDictionary }>

export const DEFAULT_LOCALE: GlassLocale = 'zh-CN'

// 内置词典通过动态 import() 按需分包加载；zh-CN 首屏已内置，命中缓存时不会重复下载
const builtinLoaders: Record<string, LocaleLoader> = {
  'zh-CN': () => Promise.resolve(zhCN),
  'en-US': () => import('./locales/en-US'),
}

const customLoaders = new Map<string, LocaleLoader>()
const loadedCache = new Map<string, GlassDictionary>([[DEFAULT_LOCALE, zhCN]])
const inflight = new Map<string, Promise<GlassDictionary>>()
const pendingOverrides = new Map<string, Partial<GlassDictionary>>()

// 供 Vue 模板/computed 追踪的响应式词典表：动态加载或合并词条完成后自动触发界面更新
const reactiveMessages = reactive<Record<string, GlassDictionary>>({ [DEFAULT_LOCALE]: zhCN })
const globalLocale = ref<string>(DEFAULT_LOCALE)

export const GlassI18nContextKey: InjectionKey<{ locale: ComputedRef<string> }> = Symbol('glass-ui-i18n')

export function provideI18nLocale(locale: ComputedRef<string>) {
  provide(GlassI18nContextKey, { locale })
}

export function getGlobalLocale() {
  return computed(() => globalLocale.value)
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function deepMerge<T extends object>(target: T, source: Record<string, unknown>): T {
  const t = target as Record<string, unknown>
  for (const [key, val] of Object.entries(source)) {
    if (isPlainObject(val) && isPlainObject(t[key])) {
      deepMerge(t[key] as Record<string, unknown>, val)
    } else if (val !== undefined) {
      t[key] = val
    }
  }
  return target
}

function unwrapModule(mod: GlassDictionary | { default: GlassDictionary }): GlassDictionary {
  return 'default' in mod ? mod.default : mod
}

/**
 * 注册自定义语言加载器（例如从远程接口按语言拉取 JSON 词典），支持任意自定义 locale 标识。
 */
export function registerLocaleLoader(locale: string, loader: LocaleLoader) {
  customLoaders.set(locale, loader)
}

/**
 * 合并自定义词条覆盖到指定语言（未加载内置包时先记入覆盖表，加载后自动合并）。
 */
export function mergeLocaleMessages(locale: string, partial: Partial<GlassDictionary>) {
  const prev = pendingOverrides.get(locale) ?? {}
  const mergedOverride = deepMerge(structuredClone(prev), partial as Record<string, unknown>)
  pendingOverrides.set(locale, mergedOverride)

  const base = loadedCache.get(locale) ?? reactiveMessages[locale]
  if (base) {
    const merged = deepMerge(structuredClone(base), partial as Record<string, unknown>)
    loadedCache.set(locale, merged)
    reactiveMessages[locale] = merged
  }
}

/**
 * 按需加载指定语言词典。命中缓存直接返回；并发调用共享同一个进行中的 Promise，避免重复请求。
 */
export function loadLocale(locale: string): Promise<GlassDictionary> {
  const cached = loadedCache.get(locale)
  if (cached) return Promise.resolve(cached)

  const existing = inflight.get(locale)
  if (existing) return existing

  const loader = customLoaders.get(locale) ?? builtinLoaders[locale]
  if (!loader) return Promise.reject(new Error(`[glass-ui/i18n] 未注册的语言词典加载器：${locale}`))

  const task = loader().then((mod) => {
    let dict = structuredClone(unwrapModule(mod))
    const overrides = pendingOverrides.get(locale)
    if (overrides) dict = deepMerge(dict, overrides as unknown as Record<string, unknown>)
    loadedCache.set(locale, dict)
    reactiveMessages[locale] = dict
    return dict
  })

  inflight.set(locale, task)
  task.then(
    () => inflight.delete(locale),
    () => inflight.delete(locale),
  )
  return task
}

function lookup(dict: GlassDictionary, key: string): unknown {
  let node: unknown = dict
  for (const seg of key.split('.')) {
    if (!isPlainObject(node)) return undefined
    node = node[seg]
  }
  return node
}

function translateIn(locale: string, key: string, params?: Record<string, string | number>): string {
  // 读取响应式词典表以建立依赖追踪；未命中词条回退到内置默认语言
  const found = lookup(reactiveMessages[locale] ?? reactiveMessages[DEFAULT_LOCALE], key) ?? lookup(reactiveMessages[DEFAULT_LOCALE], key)
  let text = typeof found === 'string' ? found : key
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v))
    }
  }
  return text
}

/**
 * 全局切换语言：先确保目标词典已动态加载完成，再更新当前语言，避免闪出未翻译的 key。
 */
export async function setLocale(locale: string): Promise<void> {
  await loadLocale(locale)
  globalLocale.value = locale
}

/**
 * 供 ConfigProvider 的 locale 属性自动触发词典加载（仅对已缓存/已注册加载器的语言发起，完成后由响应式词典表驱动重渲染）。
 */
export function ensureLocaleLoaded(locale: string): void {
  if (loadedCache.has(locale) || inflight.has(locale)) return
  if (!customLoaders.has(locale) && !(locale in builtinLoaders)) return
  void loadLocale(locale)
}

export function getLocaleMessages(locale: string): GlassDictionary | undefined {
  return reactiveMessages[locale]
}

export function useI18n() {
  const ctx = inject(GlassI18nContextKey, null)
  const locale = computed(() => ctx?.locale.value ?? globalLocale.value)
  const t = (key: string, params?: Record<string, string | number>) => translateIn(locale.value, key, params)

  return {
    locale,
    t,
    setLocale,
    loadLocale,
    registerLocaleLoader,
    mergeLocaleMessages,
  }
}
