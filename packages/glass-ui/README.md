# @dhlx/glass-ui

基于 **Vue 3.6 + Vite 7 + VueUse + SCSS** 的黑白毛玻璃组件库，提供 53 个组件目录、两层 SCSS Token、亮/暗毛玻璃主题与完整 TypeScript 类型。

## 安装

```bash
pnpm add @dhlx/glass-ui vue @vueuse/core
```

`vue` 与 `@vueuse/core` 为 peerDependencies，由业务项目安装。

## 全量引入

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import GlassUI from '@dhlx/glass-ui'
import '@dhlx/glass-ui/style.css'

createApp(App)
  .use(vaporInteropPlugin)
  .use(GlassUI, { theme: 'light', size: 'default', locale: 'zh-CN' })
  .mount('#app')
```

## 按需引入

```ts
import { createApp, vaporInteropPlugin } from 'vue'
import { GlassButton } from '@dhlx/glass-ui/components/button'
import { GlassInput } from '@dhlx/glass-ui/components/input'
import '@dhlx/glass-ui/style.css'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

> `GlassButton`、`GlassTag`、`GlassSwitch` 使用 Vue 3.6 Vapor Mode。VDOM 应用（`createApp`）使用它们时必须安装 `vaporInteropPlugin`；纯 Vapor 应用（`createVaporApp`）且只使用 Vapor 组件时无需安装。

## 主题定制

```ts
import { buildThemeCss, DEFAULT_THEME_CONFIG } from '@dhlx/glass-ui'

const css = buildThemeCss({
  palette: { ...DEFAULT_THEME_CONFIG.palette, primary: '#635bff' },
  metrics: { ...DEFAULT_THEME_CONFIG.metrics },
})
```

或通过 SCSS 编译期覆盖：

```scss
@use '@dhlx/glass-ui/src/styles/index.scss' with (
  $font-base: 16px,
);
```

## 组件

包含 Button、Input、Textarea、DatePicker、TimePicker、Select、Form、Table、Tree、Dialog、Drawer、Popover、Popconfirm、Carousel、Timeline、Calendar、Menu、Image、InfiniteScroll、Scrollbar 等 53 个组件目录。完整文档与示例见仓库 `docs/` 与 Storybook。

## License

MIT
