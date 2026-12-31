import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)

// 测试环境统一使用打包器 ESM 构建（与 Vite 业务构建解析一致，包含 Vapor 运行时导出），
// 避免 Node 默认 CJS 构建与 ESM 构建并存产生双份 runtime-core 实例。
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: /^@dhlx\/glass-ui$/, replacement: fileURLToPath(new URL('./packages/glass-ui/src/index.ts', import.meta.url)) },
      { find: /^vue$/, replacement: require.resolve('vue/dist/vue.runtime.esm-bundler.js') },
      { find: /^@vue\/runtime-vapor$/, replacement: require.resolve('@vue/runtime-vapor/dist/runtime-vapor.esm-bundler.js') },
      { find: /^@vue\/runtime-dom$/, replacement: require.resolve('@vue/runtime-dom/dist/runtime-dom.esm-bundler.js') },
      { find: /^@vue\/runtime-core$/, replacement: require.resolve('@vue/runtime-core/dist/runtime-core.esm-bundler.js') },
      { find: /^@vue\/reactivity$/, replacement: require.resolve('@vue/reactivity/dist/reactivity.esm-bundler.js') },
      { find: /^@vue\/shared$/, replacement: require.resolve('@vue/shared/dist/shared.esm-bundler.js') },
    ],
  },
  ssr: {
    noExternal: [/^vue$/, /^@vue\//, /^@vueuse\//],
  },
  test: {
    server: {
      deps: {
        inline: true,
      },
    },
    environment: 'happy-dom',
    include: ['tests/**/*.spec.ts'],
    exclude: ['tests/ssr.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      include: ['packages/glass-ui/src/**/*.{ts,vue}'],
      exclude: [
        'packages/glass-ui/src/**/*.stories.ts',
        'packages/glass-ui/src/storybook/**',
        'packages/glass-ui/src/icons/data.ts',
        'packages/glass-ui/src/types.ts',
        'packages/glass-ui/src/index.ts',
      ],
      thresholds: {
        lines: 90,
        functions: 88,
        branches: 70,
        statements: 88,
      },
    },
  },
})
