import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const releaseDir = path.join(root, 'release')
const pkgDir = path.join(root, 'packages/glass-ui')
fs.mkdirSync(releaseDir, { recursive: true })

execSync(`npm pack --pack-destination "${releaseDir}"`, {
  cwd: pkgDir,
  stdio: 'inherit',
  shell: true,
})

const tarballs = fs
  .readdirSync(releaseDir)
  .filter((name) => name.endsWith('.tgz'))
  .sort()

console.log(`pack-package: release/ 下已生成 ${tarballs.length} 个 tarball：${tarballs.join(', ')}`)
