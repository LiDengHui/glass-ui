import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const failures = []
const fail = (file, msg) => failures.push(`${file}: ${msg}`)

const stripComments = (code) =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')

// 1. 版本锁定检查
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
if (pkg.dependencies.vue !== pkg.devDependencies['@vue/compiler-sfc']) {
  fail('package.json', `vue (${pkg.dependencies.vue}) 与 @vue/compiler-sfc (${pkg.devDependencies['@vue/compiler-sfc']}) 版本不一致`)
}
if (!pkg.devDependencies.sass?.startsWith('^1.')) {
  fail('package.json', 'sass 必须保持 1.x 以匹配 Vite 7 peer 要求')
}

// 2. 样式文件禁止 @import
const styleFiles = ['packages/glass-ui/src/styles/_base.scss', 'packages/glass-ui/src/styles/_derived.scss', 'packages/glass-ui/src/styles/_mixins.scss', 'packages/glass-ui/src/styles/index.scss']
for (const f of styleFiles) {
  const content = fs.readFileSync(path.join(root, f), 'utf8')
  if (/^\s*@import\b/m.test(content)) fail(f, '禁止 @import，必须使用 @use / @forward')
}

// 3. _derived.scss 精确层变量检查：自定义属性不得直接写死字面量覆盖 SCSS 配置项
const derivedScss = fs.readFileSync(path.join(root, 'packages/glass-ui/src/styles/_derived.scss'), 'utf8')
for (const name of ['space-base', 'control-base', 'radius-base']) {
  const decl = derivedScss.match(new RegExp(`\\$${name}:[^;]+;`))?.[0] ?? ''
  if (!decl.includes('!default')) fail('packages/glass-ui/src/styles/_derived.scss', `$${name} 缺少 !default`)
}

const componentsDir = path.join(root, 'packages/glass-ui/src/components')
const dirs = fs.readdirSync(componentsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
const requiredStoryExports = ['Default', 'Sizes', 'LightGlass', 'DarkGlass', 'CustomColor']
const indexSrc = fs.readFileSync(path.join(root, 'packages/glass-ui/src/index.ts'), 'utf8')
const namedExportsBlock = indexSrc.match(/export\s*\{([\s\S]*?)\}/)?.[1] ?? ''
const regArray = indexSrc.match(/const components = \[([\s\S]*?)\] as const/)?.[1] ?? ''

const toPascal = (s) => s.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('')

function walkVueFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.vite', 'storybook-static', 'coverage'].includes(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) walkVueFiles(fullPath, acc)
    else if (entry.name.endsWith('.vue')) acc.push(fullPath)
  }
  return acc
}

// 统一 Vue 组件写法：所有 .vue 必须且只能使用 <script setup lang="ts">（Vapor 允许 setup vapor）
for (const vueRoot of ['packages/glass-ui/src', 'apps', 'src']) {
  for (const vuePath of walkVueFiles(path.join(root, vueRoot))) {
    const vue = fs.readFileSync(vuePath, 'utf8')
    const scriptTags = [...vue.matchAll(/<script\b[^>]*>/g)].map((match) => match[0])
    const setupTags = scriptTags.filter((tag) => /^<script\s+setup\b/.test(tag))
    if (setupTags.length !== 1 || scriptTags.length !== 1) {
      fail(vuePath, '所有 .vue 必须且只能使用一个 <script setup lang="ts"> 块，禁止普通 <script> / Options API')
    }
    if (setupTags[0] && !/\blang=["']ts["']/.test(setupTags[0])) {
      fail(vuePath, '<script setup> 必须声明 lang="ts"')
    }
    const script = vue.match(/<script\b[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? ''
    if (/\bexport\s+default\b/.test(script) || /\bdefineComponent\s*\(/.test(script) || /\bsetup\s*\(/.test(script)) {
      fail(vuePath, '禁止 Options API / defineComponent / setup() 写法，统一使用 <script setup>')
    }
  }
}

function checkSfc(vuePath) {
  const vue = fs.readFileSync(vuePath, 'utf8')
  const scriptSetup = stripComments(vue.match(/<script\s+setup[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '')
  if (/^\s*export\s+(interface|type)\b/m.test(scriptSetup)) {
    fail(vuePath, '<script setup> 中禁止 export interface/type，请移至 types.ts')
  }
  if (/['"`][^'"`]*[一-龥][^'"`]*['"`]/.test(scriptSetup)) {
    fail(vuePath, '<script setup> 中禁止硬编码中文字符串字面量，请走 i18n 词典或 props')
  }
  if (/\b(useVModel)\(/.test(scriptSetup)) {
    fail(vuePath, '组件统一使用 useGlassModel（受控/非受控双模式），不直接调用 useVModel')
  }

  const template = (vue.match(/<template[^>]*>([\s\S]*?)<\/template>/)?.[1] ?? '').replace(/<!--[\s\S]*?-->/g, '')
  if (/[一-龥]/.test(template)) {
    fail(vuePath, '<template> 中禁止硬编码中文，请走 i18n 词典或 props')
  }

  const styleBlock = stripComments(vue.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '')
  if (/<style(?![^>]*lang="scss")/.test(vue) || !/<style[^>]*scoped/.test(vue)) {
    fail(vuePath, '<style> 必须使用 lang="scss" scoped')
  }
  if (/^\s*@import\b/m.test(styleBlock)) fail(vuePath, '组件 <style> 内禁止 @import，使用 @use')
  if (/@include\s+mix\./.test(styleBlock) && !/@use\s+['"]\.\.\/\.\.\/styles\/mixins\.scss['"]\s+as\s+mix;/.test(styleBlock)) {
    fail(vuePath, '<style> 使用 mix.* 前必须 @use ../../styles/mixins.scss as mix')
  }
  if (/#[0-9a-fA-F]{3,8}\b/.test(styleBlock) || /\brgba?\s*\(/.test(styleBlock)) {
    fail(vuePath, '<style> 中禁止硬编码 hex / rgb / rgba 色值，请使用第二层 CSS 变量')
  }
  if (/(?<![\w.-])\d*\.?\d+(?:ms|s)\b/.test(styleBlock.replace(/url\([^)]*\)/g, ''))) {
    fail(vuePath, '<style> 中禁止硬编码动画时长（如 0.2s），请使用 --glass-motion-* 令牌')
  }
  if (/z-index:\s*\d/.test(styleBlock)) {
    fail(vuePath, '<style> 中禁止硬编码 z-index 数值，请使用 --glass-z-* 令牌')
  }
  if (/\d+(?:\.\d+)?px/.test(styleBlock)) {
    fail(vuePath, '<style> 中禁止直接写 px 字面量，尺寸/间距/圆角请使用第二层 CSS 变量')
  }
  for (const legacyVar of ['--glass-text)', '--glass-border)', '--glass-bg-rgb', '--glass-alpha)', '--glass-drop-fill', '--glass-control-ratio']) {
    if (styleBlock.includes(legacyVar)) fail(vuePath, `<style> 引用了已废弃或跨层变量 ${legacyVar}`)
  }
  return { vue, scriptSetup }
}

const vaporComponents = []
for (const dir of dirs) {
  const pascal = `Glass${toPascal(dir)}`
  const baseDir = path.join(componentsDir, dir)
  const vuePath = path.join(baseDir, `${pascal}.vue`)
  const typesPath = path.join(baseDir, 'types.ts')
  const idxPath = path.join(baseDir, 'index.ts')
  const storyPath = path.join(baseDir, `${pascal}.stories.ts`)

  for (const [label, p] of [['组件 SFC', vuePath], ['types.ts', typesPath], ['index.ts', idxPath]]) {
    if (!fs.existsSync(p)) fail(baseDir, `缺少必需文件：${label}`)
  }

  const vueFiles = fs.readdirSync(baseDir).filter((name) => name.endsWith('.vue'))
  for (const name of vueFiles) {
    const filePath = path.join(baseDir, name)
    const { vue, scriptSetup } = checkSfc(filePath)
    if (name === `${pascal}.vue` && dir !== 'config-provider') {
      const isTeleportOverlay = /<Teleport\b/.test(vue) && !/localThemeClass/.test(scriptSetup)
      if (isTeleportOverlay) {
        if (!/themeClass/.test(scriptSetup) || !/sizeClass/.test(scriptSetup)) {
          fail(filePath, 'Teleport 浮层必须使用解析后的 themeClass / sizeClass')
        }
      } else if (!/localThemeClass/.test(scriptSetup) || !/localSizeClass/.test(scriptSetup)) {
        fail(filePath, '普通组件根节点必须使用 localThemeClass / localSizeClass')
      }
      if (/<script\s+setup\s+vapor\b/.test(vue)) vaporComponents.push({ name: pascal, file: filePath })
    }
  }

  if (dir !== 'config-provider') {
    if (!fs.existsSync(storyPath)) {
      fail(baseDir, `缺少 ${pascal}.stories.ts`)
    } else {
      const story = fs.readFileSync(storyPath, 'utf8')
      for (const name of requiredStoryExports) {
        if (!new RegExp(`export\\s+const\\s+${name}\\b`).test(story)) {
          fail(storyPath, `缺少必需 Story 导出：${name}`)
        }
      }
      if (/from\s+['"]storybook['"]/.test(story)) {
        fail(storyPath, "禁止从 'storybook' 根包导入 Meta/StoryObj，请用 .storybook/preview 的 preview.meta()")
      }
    }
  }

  if (dir !== 'config-provider') {
    if (!new RegExp(`\\b${pascal}\\b`).test(namedExportsBlock)) {
      fail('src/index.ts', `库入口命名导出块未导出 ${pascal}`)
    }
    if (!regArray.includes(pascal)) {
      fail('src/index.ts', `插件 components 数组未包含 ${pascal}`)
    }
  }
}

// 4. Vapor 清单与文档/测试同步
const architecture = fs.readFileSync(path.join(root, 'ARCHITECTURE.md'), 'utf8')
const vaporTest = fs.readFileSync(path.join(root, 'tests/vapor.spec.ts'), 'utf8')
for (const item of vaporComponents) {
  if (!architecture.includes(item.name)) fail(item.file, `Vapor 组件 ${item.name} 未列入 ARCHITECTURE.md §5`)
  if (!vaporTest.includes(item.name)) fail(item.file, `Vapor 组件 ${item.name} 缺少 tests/vapor.spec.ts 三模式覆盖`)
}

if (failures.length) {
  console.error(`架构检查未通过（${failures.length} 项违规）：\n` + failures.map((f) => `  - ${f}`).join('\n'))
  process.exit(1)
}
console.log(`check-architecture: ${dirs.length} 个组件目录（含全部次级 SFC）符合架构规则`)
