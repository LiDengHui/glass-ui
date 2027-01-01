import { shallowRef } from 'vue'
import { ICON_MASKS } from '../../icons/data'

/** 注册表中的图标值：SVG path 的 d 列表（按 1024 视口生成遮罩），或已编码的 mask url */
export type GlassIconRegistryValue = string | string[]
export type GlassIconRegistry = Record<string, GlassIconRegistryValue>

const customMasks = shallowRef<Record<string, string>>({})

function normalizeKey(icon: string) {
  return icon.includes(':') ? icon : `ep:${icon}`
}

/** 将一组 SVG path 生成为可被 GlassIcon 消费的 mask url */
export function createGlassIconMask(paths: string[], viewBox = '0 0 1024 1024'): string {
  const body = paths.map((d) => `<path fill="currentColor" d="${d}"/>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/** 注册自定义图标（数组按 SVG path 列表生成，字符串按已编码 mask url 使用） */
export function registerGlassIcons(icons: GlassIconRegistry) {
  const next = { ...customMasks.value }
  for (const [name, value] of Object.entries(icons)) {
    next[normalizeKey(name)] = Array.isArray(value) ? createGlassIconMask(value) : value
  }
  customMasks.value = next
}

/** 注销已注册的自定义图标 */
export function unregisterGlassIcons(names: string[]) {
  const next = { ...customMasks.value }
  for (const name of names) delete next[normalizeKey(name)]
  customMasks.value = next
}

/** 解析图标名对应的 mask url：先查自定义注册表，再回退到内置 ep 图标集 */
export function resolveGlassIcon(icon: string): string {
  if (!icon) return ''
  const key = normalizeKey(icon)
  return customMasks.value[key] ?? ICON_MASKS[key] ?? ''
}
