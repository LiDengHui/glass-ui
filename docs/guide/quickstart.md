# 快速开始

## 全量引入

```ts
// main.ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'
import GlassUI from '@dhlx/glass-ui'
import '@dhlx/glass-ui/style.css'

createApp(App)
  .use(vaporInteropPlugin) // 业务为 VDOM 应用时必须安装，用于渲染 Vapor 组件
  .use(GlassUI, { theme: 'light', size: 'default', locale: 'zh-CN' })
  .mount('#app')
```

`app.use(GlassUI, options)` 会注册全部组件，并可通过 `theme` / `size` / `color` / `locale` 注入全局默认值；局部仍可使用 `GlassConfigProvider` 覆盖。

## 按需引入

推荐按需引入以减少 JS 体积，详见 [按需使用](./on-demand.md)：

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'
import { GlassButton, GlassInput } from '@dhlx/glass-ui'
import '@dhlx/glass-ui/style.css'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

## 第一个页面

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  GlassConfigProvider,
  GlassButton,
  GlassInput,
  GlassSwitch,
  GlassCard,
} from '@dhlx/glass-ui'

const name = ref('')
const checked = ref(true)
</script>

<template>
  <GlassConfigProvider theme="light" size="default">
    <GlassCard header="设备信息">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <GlassInput v-model="name" clearable placeholder="请输入设备名称" />
        <GlassSwitch v-model="checked" />
        <GlassButton @click="onSubmit">提交</GlassButton>
      </div>
    </GlassCard>
  </GlassConfigProvider>
</template>
```

## Vapor 互操作说明

`GlassButton`、`GlassTag`、`GlassSwitch` 使用 Vue 3.6 Vapor Mode 编译（`<script setup vapor>`），其余组件为传统 VDOM 组件（`GlassIcon` 为 VDOM，Vapor 组件内部使用 `GlassIconVapor`）：

- **VDOM 应用（`createApp`）**：引入本库任意 Vapor 组件、或调用 `app.use(GlassUI)` 时需要 `app.use(vaporInteropPlugin)`（从 `vue` 导入）。
- **纯 Vapor 应用（`createVaporApp`）**：只使用 Vapor 组件时不需要互操作插件；混用 VDOM 组件（如 Dialog、Select）时仍需安装。
- 主入口 `src/index.ts` 不静态导入 `vaporInteropPlugin`，以保证 Node CJS SSR 环境可正常导入。

## 本地预览

```bash
pnpm storybook   # 打开 Storybook 查看所有组件故事
pnpm dev         # 打开演示站
pnpm docs:gen    # 组件 API 变更后刷新 Markdown 文档
```
