import { execFileSync, execSync } from 'node:child_process'

function stagedFiles() {
  try {
    return execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .trim()
      .split(/\r?\n/)
      .filter(Boolean)
  } catch {
    return []
  }
}

const files = stagedFiles()
if (!files.length) {
  console.log('pre-commit: 无暂存改动，跳过')
  process.exit(0)
}

const docOnly = files.every(
  (file) =>
    /\.(md|txt)$/.test(file) ||
    file.startsWith('docs/') ||
    file === '.gitignore' ||
    file === 'LICENSE' ||
    file === 'CHANGELOG.md',
)

if (docOnly) {
  console.log('pre-commit: 仅文档/配置改动，跳过代码门禁')
  process.exit(0)
}

const commands = [
  'node scripts/check-architecture.mjs',
  'node scripts/check-duplicates.mjs',
  'node scripts/verify-tokens.mjs',
  'pnpm exec vue-tsc --noEmit',
  'pnpm test',
]

for (const command of commands) {
  console.log(`\npre-commit: ${command}`)
  execSync(command, { stdio: 'inherit', shell: true })
}

console.log('\npre-commit: 全部检查通过')
