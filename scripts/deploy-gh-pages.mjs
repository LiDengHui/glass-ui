import { execFileSync, execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')

execSync('pnpm docs:build', {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, VITEPRESS_BASE: '/glass-ui/' },
})

fs.writeFileSync(path.join(distDir, '.nojekyll'), '')

const tmpIndex = path.join(root, '.git', 'gh-pages.index')
fs.rmSync(tmpIndex, { force: true })

const env = { ...process.env, GIT_INDEX_FILE: tmpIndex, GIT_WORK_TREE: distDir }
const git = (args, options = {}) =>
  execFileSync('git', args, {
    cwd: root,
    env: options.env ?? process.env,
    encoding: 'utf8',
    stdio: options.stdio ?? 'pipe',
  })

git(['add', '-A', '-f'], { env })
const tree = git(['write-tree'], { env }).trim()
const commit = git(['commit-tree', tree, '-m', 'docs: deploy VitePress site to GitHub Pages']).trim()
git(['update-ref', 'refs/heads/gh-pages', commit])
fs.rmSync(tmpIndex, { force: true })
git(['push', 'origin', 'gh-pages', '--force'], { stdio: 'inherit' })

console.log('docs:deploy: https://lidengthui.github.io/glass-ui/')
