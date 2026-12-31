import { getJscpdReport } from 'jscpd'

const commonArgs = ['--min-lines', '5', '--min-tokens', '50']

function scan(label, paths, ignore) {
  const report = getJscpdReport([...paths, ...commonArgs, '--ignore', ignore])
  const total = report.statistics.total
  const clones = report.duplicates ?? []
  return { label, total, clones }
}

function formatClone(clone) {
  const first = clone.firstFile
  const second = clone.secondFile
  return `  - ${first.name}:${first.start}-${first.end} <-> ${second.name}:${second.start}-${second.end} (${clone.tokens} tokens)`
}

const library = scan(
  '组件库',
  ['packages/glass-ui/src'],
  '**/*.stories.ts,**/icons/data.ts',
)

const apps = scan(
  'apps 层',
  ['apps', 'src'],
  '**/dist/**,**/node_modules/**,**/.vite/**',
)

const failures = []
if (library.clones.length > 0) {
  failures.push(
    `${library.label}存在 ${library.clones.length} 处相似代码（${library.total.percentage}%）：\n${library.clones
      .slice(0, 20)
      .map(formatClone)
      .join('\n')}`,
  )
}
if (apps.clones.length > 0) {
  failures.push(
    `${apps.label}存在 ${apps.clones.length} 处相似代码（${apps.total.percentage}%）：\n${apps.clones
      .slice(0, 20)
      .map(formatClone)
      .join('\n')}\n  请将跨 app 共享实现抽取到 apps/share。`,
  )
}

if (failures.length) {
  console.error(`相似代码检查未通过：\n${failures.join('\n\n')}`)
  process.exit(1)
}

console.log(
  `check-duplicates: 组件库 ${library.clones.length} 处相似代码（${library.total.percentage}%），apps 层 ${apps.clones.length} 处相似代码（${apps.total.percentage}%）`,
)
