import fs from 'node:fs'

const file = process.argv[2]
if (!file) {
  console.error('用法：node scripts/verify-commit-msg.mjs <commit-msg-file>')
  process.exit(1)
}

const raw = fs.readFileSync(file, 'utf8')
const lines = raw
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))

const header = lines[0] ?? ''

if (/^(Merge |Revert "|fixup! |squash! )/.test(header)) {
  process.exit(0)
}

const pattern = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(([a-z0-9][a-z0-9._/-]*)\))?: (.+)$/
const match = header.match(pattern)

if (!match) {
  console.error(
    [
      '提交信息不符合 Conventional Commits 规范：',
      `  ${header || '(空)'}`,
      '',
      '格式：<type>(<scope>): <subject>',
      'type：feat | fix | docs | style | refactor | perf | test | build | ci | chore | revert',
      '示例：feat(button): 增加图标按钮加载态',
      '      fix(dialog): 修复 ESC 关闭层级判断',
      '      docs(guide): 补充 npm 发布流程',
      '',
      '完整规范见 docs/guide/commit-convention.md',
    ].join('\n'),
  )
  process.exit(1)
}

if (header.length > 100) {
  console.error(`提交信息首行过长（${header.length} 字符），请控制在 100 字符以内。`)
  process.exit(1)
}

const subject = match[4].trim()
if (!subject || subject === '.') {
  console.error('提交信息缺少有效的 subject 描述。')
  process.exit(1)
}

console.log(`verify-commit-msg: ${header}`)
