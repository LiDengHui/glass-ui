import fs from 'node:fs'
import path from 'node:path'

const version = process.argv[2]

if (!version) {
  console.error('用法：node scripts/release-notes.mjs <version>')
  process.exit(1)
}

const changelog = fs.readFileSync(path.join(process.cwd(), 'CHANGELOG.md'), 'utf8')
const lines = changelog.split(/\r?\n/)
const marker = `## [${version}]`
const start = lines.findIndex((line) => line.startsWith(marker))

if (start === -1) {
  console.error(`release-notes: CHANGELOG.md 中找不到版本 ${version} 的条目`)
  process.exit(1)
}

let end = lines.length
for (let index = start + 1; index < lines.length; index += 1) {
  if (lines[index].startsWith('## [')) {
    end = index
    break
  }
}

process.stdout.write(`${lines.slice(start + 1, end).join('\n').trim()}\n`)
