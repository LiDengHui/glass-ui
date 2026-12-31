import { h, vaporInteropPlugin, type App } from 'vue'
import { definePreview, setup } from '@storybook/vue3-vite'
import StoryCanvas from '../packages/glass-ui/src/storybook/StoryCanvas.vue'
import '../packages/glass-ui/src/styles/index.scss'

// 按 Storybook 官方 Vapor 文档：在普通 VDOM Storybook 应用中安装 Vapor 互操作插件
// Storybook dev 预览刷新 / HMR 会在同一 app 上重复调用 setup，用挂在 globalThis 的 WeakSet 做跨模块幂等
const interopRegistry = globalThis as typeof globalThis & { __glassVaporInteropApps__?: WeakSet<App> }
const vaporInteropApps = (interopRegistry.__glassVaporInteropApps__ ??= new WeakSet<App>())
setup((app) => {
  if (vaporInteropApps.has(app)) return
  vaporInteropApps.add(app)
  app.use(vaporInteropPlugin)
})

export default definePreview({
  addons: [],
  globalTypes: {
    glassCanvas: {
      description: '画布底色与默认毛玻璃风格',
      toolbar: {
        title: '画布风格',
        icon: 'contrast',
        items: [
          { value: 'light', title: '浅色画布（白玻默认）' },
          { value: 'dark', title: '深色画布（黑玻默认）' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    glassCanvas: 'light',
  },
  decorators: [
    (story, context) =>
      h(
        StoryCanvas,
        { glassTheme: context.globals.glassCanvas === 'dark' ? 'dark' : 'light' },
        { default: () => h(story()) },
      ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      toc: true,
    },
  },
})
