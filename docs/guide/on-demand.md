# 按需使用

`@dhlx/glass-ui` 提供两种按需方式，推荐优先使用 **按组件路径导入**（每个组件独立模块，不依赖业务方 tree-shaking 配置）。

## 方式一：按组件路径导入（推荐）

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'
import { GlassButton } from '@dhlx/glass-ui/components/button'
import { GlassInput } from '@dhlx/glass-ui/components/input'
import '@dhlx/glass-ui/style.css'

createApp(App)
  .use(vaporInteropPlugin)
  .mount('#app')
```

- 路径规则：`@dhlx/glass-ui/components/<组件目录>`，目录名与 `packages/glass-ui/src/components` 下一致，例如 `button`、`input-number`、`form`、`message`。
- `packages/glass-ui/src/components/<目录>/index.ts` 导出该目录所有组件与类型，例如 `@dhlx/glass-ui/components/checkbox` 同时导出 `GlassCheckbox` 与 `GlassCheckboxGroup`；`@dhlx/glass-ui/components/form` 同时导出 `GlassForm` 与 `GlassFormItem`。
- 只加载对应组件及其依赖（composable、i18n、工具函数），其余组件不会进入打包产物。

## 方式二：命名导入 + tree-shaking

```ts
import { GlassButton, GlassInput } from '@dhlx/glass-ui'
import '@dhlx/glass-ui/style.css'
```

组件库以 ESM 格式发布并开启 `preserveModules`，`package.json` 的 `sideEffects` 只标记样式文件，构建器会摇掉未使用的组件模块。

## 全量安装

```ts
import GlassUI from '@dhlx/glass-ui'
app.use(vaporInteropPlugin).use(GlassUI, { theme: 'light', size: 'default' })
```

适合演示站或使用组件种类很多的后台应用；会注册全部组件，JS 体积更大。

## 样式引入

当前库的样式集中输出为一份 `@dhlx/glass-ui/style.css`（含两层 SCSS Token 变量、毛玻璃材质规则与全部组件 scoped 样式，gzip 约 10 kB），所有按需方式只需引入一次：

```ts
import '@dhlx/glass-ui/style.css'
```

- 想修改两层 Token 默认值（如 `$font-base`、`$space-lg`）时，改用 SCSS 源码入口：`@use '@dhlx/glass-ui/src/styles/index.scss' with ($font-base: 16px);`，详情见 [主题定制](./theming.md)。
- 如果业务项目已经全量引入 `@dhlx/glass-ui`，入口文件自身会导入样式，但显式引入 `@dhlx/glass-ui/style.css` 更清晰，也不依赖打包器的 CSS 处理差异。

## 命令式 API 的按需引入

`Message`、`Notification` 的服务函数与组件从同一目录导出：

```ts
import { showMessage } from '@dhlx/glass-ui/components/message'
import { showNotification } from '@dhlx/glass-ui/components/notification'

showMessage({ message: '保存成功', type: 'success' })
showNotification({ title: '设备上线', message: '已连接到云端', type: 'success' })
```

## Vapor 组件互操作

以下组件使用 Vapor Mode 编译：`GlassButton`、`GlassTag`、`GlassSwitch`。在 VDOM 应用（`createApp`）中使用它们，必须安装 `vaporInteropPlugin`（无论全量还是按需引入）：

```ts
import { createApp, vaporInteropPlugin } from 'vue'
createApp(App).use(vaporInteropPlugin).mount('#app')
```

纯 Vapor 应用使用 `createVaporApp` 并只引入 Vapor 组件时无需该插件；混用本库 VDOM 组件时仍需安装。

## 构建与检查

```bash
pnpm build:lib
```

执行后会生成：

- `packages/glass-ui/dist/index.js` 与 `dist/index.d.ts`
- `packages/glass-ui/dist/components/<目录>/index.js` 与对应 `index.d.ts`
- `packages/glass-ui/dist/style.css`

可通过 `packages/glass-ui/package.json` 的 `exports` 验证路径映射；在 pnpm workspace 或本地 `file:` 依赖下，`@dhlx/glass-ui/components/button` 会直接解析到 `dist/components/button/index.js`。
