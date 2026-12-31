import { execFileSync } from 'node:child_process'
import { chmodSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

function isGitRepo() {
  try {
    return execFileSync('git', ['rev-parse', '--is-inside-work-tree'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim() === 'true'
  } catch {
    return false
  }
}

if (!isGitRepo()) {
  console.log('install-hooks: 当前目录不是 Git 仓库，跳过钩子安装')
  process.exit(0)
}

execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'inherit' })

const hooksDir = resolve('.githooks')
for (const file of ['pre-commit', 'commit-msg']) {
  const hookPath = resolve(hooksDir, file)
  if (!existsSync(hookPath)) continue
  try {
    chmodSync(hookPath, 0o755)
  } catch {
    // Windows 上 chmod 可能无效，Git 仍可通过 sh 执行钩子
  }
}

console.log('install-hooks: 已启用 .githooks（core.hooksPath=.githooks）')
