import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// 纯 Node SSR 配置：不别名到 vapor bundler 构建，模拟真实 Node SSR 消费端解析 'vue' 的行为
export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'node',
    include: ['tests/ssr.spec.ts'],
  },
})
