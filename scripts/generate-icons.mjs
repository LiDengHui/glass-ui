import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const epPath = path.join(root, 'node_modules/@iconify-json/ep/icons.json')
const ep = JSON.parse(fs.readFileSync(epPath, 'utf8'))

const names = [
  'close',
  'circle-close',
  'circle-close-filled',
  'circle-check',
  'circle-check-filled',
  'warning',
  'warning-filled',
  'info-filled',
  'success-filled',
  'arrow-down',
  'arrow-up',
  'arrow-left',
  'arrow-right',
  'caret-right',
  'caret-bottom',
  'caret-top',
  'check',
  'view',
  'hide',
  'search',
  'plus',
  'minus',
  'more',
  'more-filled',
  'sort',
  'sort-up',
  'sort-down',
  'top',
  'box',
  'folder',
  'folder-opened',
  'document',
  'star',
  'star-filled',
  'loading',
  'edit',
  'delete',
  'download',
  'upload',
  'refresh',
  'setting',
  'user',
  'bell',
  'message',
  'calendar',
  'link',
  'copy-document',
  'picture',
  'files',
  'menu',
  'grid',
  'filter',
]

const width = ep.width ?? 1024
const height = ep.height ?? 1024
const lines = [
  '// 由 scripts/generate-icons.mjs 根据 Iconify 图标集 @iconify-json/ep 生成，请勿手改。',
  '// 图标数据来自 Iconify Design（https://iconify.design/）的 ep（Element Plus）图标集。',
  '',
  'export const ICON_MASKS: Record<string, string> = {',
]

const missing = []
for (const name of names) {
  const icon = ep.icons[name]
  if (!icon) {
    missing.push(name)
    continue
  }
  const w = icon.width ?? width
  const h = icon.height ?? height
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${icon.body}</svg>`
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
  lines.push(`  ${JSON.stringify(`ep:${name}`)}: ${JSON.stringify(mask)},`)
}
lines.push('}')
lines.push('')

if (missing.length > 0) {
  console.error(`generate-icons: 缺少图标：${missing.join(', ')}`)
  process.exit(1)
}

const outDir = path.join(root, 'packages/glass-ui/src/icons')
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'data.ts'), lines.join('\n'))
console.log(`generate-icons: 已从 @iconify-json/ep 生成 ${names.length} 个图标（ep 图标集）`)
