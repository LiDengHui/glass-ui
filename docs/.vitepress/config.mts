import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const workspaceRoot = path.resolve(docsRoot, '..')

const componentGroups = [
  ['basic', '基础组件'],
  ['form', '表单组件'],
  ['data', '数据展示'],
  ['navigation', '导航组件'],
  ['feedback', '反馈组件'],
  ['config', '全局配置'],
] as const

function buildComponentSidebar() {
  return componentGroups
    .map(([dir, text]) => {
      const full = path.join(docsRoot, 'components', dir)
      if (!fs.existsSync(full)) return { text, collapsed: false, items: [] }
      const items = fs
        .readdirSync(full)
        .filter((file) => file.endsWith('.md'))
        .sort()
        .map((file) => {
          const source = fs.readFileSync(path.join(full, file), 'utf8')
          const title = source.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? file.replace(/\.md$/, '')
          return { text: title, link: `/components/${dir}/${file.replace(/\.md$/, '')}` }
        })
      return { text, collapsed: false, items }
    })
    .filter((group) => group.items.length > 0)
}

const guideItems = [
  { text: '安装与构建', link: '/guide/installation' },
  { text: '快速开始', link: '/guide/quickstart' },
  { text: 'Monorepo 结构', link: '/guide/monorepo' },
  { text: '按需使用', link: '/guide/on-demand' },
  { text: '主题定制', link: '/guide/theming' },
  { text: '图标', link: '/guide/icons' },
  { text: '国际化', link: '/guide/i18n' },
  { text: '测试体系', link: '/guide/testing' },
  { text: '架构与规则', link: '/guide/architecture' },
  { text: '提交规范', link: '/guide/commit-convention' },
  { text: '代码书写规范', link: '/guide/code-style' },
  { text: '版本发布规范', link: '/guide/release' },
]

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/glass-ui/',
  title: 'Glass UI',
  description: '基于 Vue 3.6 的黑白毛玻璃组件库',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,
  vite: {
    resolve: {
      alias: {
        '@dhlx/glass-ui': path.resolve(workspaceRoot, 'packages/glass-ui/src/index.ts'),
      },
      dedupe: ['vue'],
    },
    optimizeDeps: {
      include: ['vue', '@vueuse/core'],
    },
    ssr: {
      noExternal: ['vue', '@vue/runtime-vapor', '@vue/runtime-dom'],
    },
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: () => false,
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/installation', activeMatch: '/guide/' },
      { text: '组件', link: '/components/', activeMatch: '/components/' },
      { text: 'GitHub', link: 'https://github.com/LiDengHui/glass-ui' },
    ],
    sidebar: {
      '/guide/': [{ text: '指南', items: guideItems }],
      '/components/': [
        { text: '组件总览', link: '/components/' },
        { text: '全部组件预览', link: '/components/preview' },
        ...buildComponentSidebar(),
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/LiDengHui/glass-ui' }],
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2026 Glass UI',
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    search: {
      provider: 'local',
    },
  },
})
