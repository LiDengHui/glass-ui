import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const pkgDir = path.join(root, 'packages/glass-ui')
const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'))
const errors = []

if (pkg.name !== '@dhlx/glass-ui') errors.push(`package.name 应为 @dhlx/glass-ui，当前为 ${pkg.name}`)
if (pkg.private) errors.push('package.json 不能设置 private: true')
if (!pkg.version || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version)) {
  errors.push(`version 不是合法 semver：${pkg.version}`)
}
if (!pkg.license) errors.push('缺少 license 字段')
if (pkg.publishConfig?.access !== 'public') errors.push('publishConfig.access 必须为 public')
if (!pkg.repository?.url) errors.push('缺少 repository.url 字段')
if (!pkg.homepage) errors.push('缺少 homepage 字段')
if (!pkg.bugs?.url) errors.push('缺少 bugs.url 字段')
if (!pkg.exports?.['.']?.import) errors.push('缺少 exports["."].import')
if (!pkg.exports?.['./style.css']) errors.push('缺少 exports["./style.css"]')
if (!pkg.exports?.['./components/*']) errors.push('缺少 exports["./components/*"]')
if (!pkg.peerDependencies?.vue) errors.push('缺少 peerDependencies.vue')

const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8')
const changelogVersion = changelog.match(/^## \[(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\]/m)?.[1]
if (changelogVersion !== pkg.version) {
  errors.push(`版本不一致：CHANGELOG.md 最新版本为 ${changelogVersion ?? '(缺失)'}，package.json 为 ${pkg.version}`)
}

const releaseDoc = fs.readFileSync(path.join(root, 'docs/guide/release.md'), 'utf8')
const releaseDocVersion = releaseDoc.match(/当前版本：`([^`]+)`/)?.[1]
if (releaseDocVersion !== pkg.version) {
  errors.push(`版本不一致：docs/guide/release.md 当前版本为 ${releaseDocVersion ?? '(缺失)'}，package.json 为 ${pkg.version}`)
}

for (const file of ['dist/index.js', 'dist/index.d.ts', 'dist/style.css', 'README.md', 'LICENSE']) {
  if (!fs.existsSync(path.join(pkgDir, file))) errors.push(`缺少发布文件：${file}`)
}

const componentsRoot = path.join(pkgDir, 'src/components')
const components = fs
  .readdirSync(componentsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

for (const name of components) {
  for (const file of ['index.js', 'index.d.ts']) {
    const target = path.join(pkgDir, 'dist/components', name, file)
    if (!fs.existsSync(target)) errors.push(`缺少组件入口产物：components/${name}/${file}`)
  }
}

if (errors.length) {
  console.error('verify-package: 发布检查未通过：')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(
  `verify-package: ${pkg.name}@${pkg.version} 可发布，${components.length} 个组件入口与类型声明齐全`,
)
