# Glass UI

基于 **Vue `3.6.0-rc.21` + Vite 7 + VueUse + SCSS + Storybook 11** 的黑白毛玻璃组件库，参考 Element Plus 的组件 API 与官网文档组织方式。

## 核心特性

- **黑白双毛玻璃**：所有组件支持 `glassTheme: 'light' | 'dark'`、`size: 'large' | 'default' | 'small'`、`color?: string`；`GlassConfigProvider` 支持父子合并的全局默认配置与局部语言覆盖。
- **强化玻璃材质**：28px backdrop 模糊（下拉 35px）、噪点磨砂颗粒、流光渐变与四边内高光，所有材质参数均可通过两层 SCSS Token 调整（见 `TOKENS.md`）。
- **两层 SCSS Token**：基础层（`_base.scss` 基数/倍数/色板）→ 精确层（`_derived.scss` 由 `math.pow` / `math.div` 派生并输出 `--glass-*` 变量），支持 `@use ... with` 统一替换或单项精确覆盖。
- **Vue 3.6 新特性**：`GlassButton` / `GlassTag` / `GlassSwitch` 使用 Vapor Mode（`<script setup vapor>`）；广泛使用 `useId()`、`useTemplateRef()`、`onWatcherCleanup()`、`<Teleport defer>` 与 Alien Signals 响应式核心。
- **国际化与动态词典**：内置 `zh-CN` / `en-US`，英文词典动态 `import()` 分包；支持 `registerLocaleLoader` 远程词典、`mergeLocaleMessages` 局部覆盖、`setLocale()` 切换。
- **组件覆盖**：53 个组件目录，包含 Button（`icon`）、Icon（Iconify `ep` 图标集 + `registerGlassIcons` 自定义注册）、Input（`prepend`/`append`/`prefix`/`suffix` 插槽与 `prefixIcon`/`suffixIcon`）、Textarea 文本域、Select（支持 `multiple` 多选）、DatePicker、TimePicker、TreeSelect 树形选择、Form/FormItem、Checkbox/Group、Radio/Group、InputNumber、Rate、Slider、Switch、Table（支持多选行、树形数据 TreeTable、排序）、Tree 树形控件、Pagination、Collapse、Tabs、Segmented、Breadcrumb、Steps、Dropdown、Menu、Dialog、Drawer、Tooltip、Popover、Popconfirm、Message、Notification、Alert、Result、Loading、Backtop、Card、Carousel、Timeline、Calendar、Image、InfiniteScroll、Scrollbar 滚动条、Tag、Badge、Avatar、Progress、Empty、Skeleton、Space、Divider、Link、ConfigProvider 等。
- **主题定制**：两层 SCSS Token（基础层 + 精确层）支持编译期 `@use ... with` 与运行时 CSS 变量覆盖；主题定制器是独立项目 `apps/theme-customizer`（`pnpm dev:theme`，端口 6007），左侧常驻颜色/字号/尺寸/毛玻璃控件与抽屉内 JSON 属性配置双向同步，实时预览全部组件并下载可直接引入的 `glass-theme.css`。
- **Monorepo 与按需使用**：pnpm workspace 管理，`packages/glass-ui` 为可发布包，支持全量 ESM tree-shaking 与 `@dhlx/glass-ui/components/<目录>` 按组件路径导入。

## 仓库结构

```
glass-ui/
├─ packages/glass-ui/            # 组件库包（源码、构建配置、发布入口）
│  ├─ src/                       # 组件、composables、i18n、styles、utils、theme
│  └─ package.json               # exports / peerDependencies（name: @dhlx/glass-ui）
├─ apps/theme-customizer/        # 独立主题定制器 Vite 应用（端口 6007）
├─ apps/share/                   # 各 app 共享的 Vite 配置 helper 与样式
├─ docs/                         # Markdown 文档（指南 + 按组件拆分 API 文档）
├─ src/                          # 演示站（App.vue / main.ts）
├─ tests/                        # Vitest 单元测试（118 个）+ 纯 Node SSR 测试（55 个）
├─ e2e/                          # Playwright E2E 行为测试 + axe 无障碍审计
├─ scripts/                      # 架构检查 / Token 断言 / 文档与图标生成
├─ .storybook/                   # Storybook 11
└─ vite.lib.config.ts            # 库构建（ESM preserveModules + .d.ts + style.css）
```

## 仓库内运行

```bash
pnpm install
pnpm storybook        # Storybook 组件文档（http://localhost:6006）
pnpm dev              # 本地综合演示页
pnpm dev:theme        # 独立主题定制器（http://localhost:6007）
pnpm build:theme      # 构建主题定制器静态产物
pnpm test             # Vitest 客户端/互操作测试 + 纯 Node SSR renderToString 测试
pnpm test:coverage    # 单元测试 + v8 覆盖率门禁 + SSR
pnpm test:e2e         # Playwright 真实浏览器行为测试 + 全组件冒烟 + axe 无障碍
pnpm test:all         # 单元 + SSR + E2E 全量
pnpm check:arch       # 架构红线机械检查（全部组件 SFC / 模板中文 / 主题类 / Vapor 清单）
pnpm check:duplicates # 相似代码检查（组件库 0%；apps 层重复抽取到 apps/share）
pnpm test:tokens      # 两层 SCSS Token 派生规则断言
pnpm build            # 构建演示站（SPA）
pnpm build-storybook  # 构建 Storybook 静态站点
pnpm build:lib        # 构建组件库：ESM 模块 + .d.ts + style.css
pnpm docs:gen         # 重新生成 docs/components 下各组件 API 文档
pnpm docs:dev         # VitePress 组件说明书本地开发（/glass-ui/）
pnpm docs:build       # 构建 VitePress 文档站点
pnpm docs:deploy      # 构建并推送组件说明书到 gh-pages
```

## 文档

完整文档入口见 [`docs/index.md`](./docs/index.md)：

- 指南：[安装与构建](./docs/guide/installation.md)、[快速开始](./docs/guide/quickstart.md)、[Monorepo 结构](./docs/guide/monorepo.md)、[按需使用](./docs/guide/on-demand.md)、[主题定制](./docs/guide/theming.md)、[图标](./docs/guide/icons.md)、[测试体系](./docs/guide/testing.md)、[国际化](./docs/guide/i18n.md)、[架构与规则](./docs/guide/architecture.md)、[提交规范](./docs/guide/commit-convention.md)、[代码书写规范](./docs/guide/code-style.md)、[版本发布规范](./docs/guide/release.md)
- 组件：[组件总览](./docs/components/index.md) 与 `docs/components/<分组>/<组件>.md`（每个组件独立成篇，避免大文件）
- 在线说明书：GitHub Pages `https://LiDengHui.github.io/glass-ui/`（VitePress，`gh-pages` 分支）
- 组件 API 变更后执行 `pnpm docs:gen` 同步生成文档。

## 性能优化

- **开发态依赖预构建**：`vite.config.ts` 通过 `optimizeDeps.include` 预构建高频核心依赖 `vue`、`@vueuse/core`，并用 `resolve.dedupe: ['vue']` 避免 monorepo 内重复 Vue 实例；当前运行时依赖很少，无需 `exclude`。
- **Storybook 同步配置**：`.storybook/main.ts` 的 `viteFinal` 使用 `mergeConfig` 合并 `optimizeDeps.include`（去重）与 `resolve.dedupe: ['vue']`，保留 Storybook 自身预构建配置。
- **演示站构建拆分**：`manualChunks` 将 `vue`、`@vueuse/core` 拆为可长期缓存的 `vendor-vue` / `vendor-vueuse`；`cssCodeSplit` 保持开启。
- **独立主题定制器应用**：`apps/theme-customizer` 拥有独立的 Vite 配置（`optimizeDeps.include: ['vue', '@vueuse/core']`、`resolve.dedupe: ['vue']`、vendor 分包），通过 `@dhlx/glass-ui` 工作区依赖与源码别名开发构建；不进入 Storybook 与演示站产物。
- **组件库按需构建**：`pnpm build:lib` 使用 `preserveModules` + 每组件入口，业务方可按 `@dhlx/glass-ui/components/<目录>` 按需引入。
- **实测效果**：演示站首屏 JS 由单包 266.15 kB（gzip 92.68 kB）拆为 `index` 61.68 kB（17.45 kB）+ `vendor-vue` 168.23 kB（63.10 kB）+ `vendor-vueuse` 3.98 kB（1.88 kB），首屏 CSS 48.60 kB（6.13 kB）；主题定制器独立构建产物为 `index` 170.04 kB（47.61 kB）+ `vendor-vue` 171.34 kB（64.45 kB）+ `vendor-vueuse` 6.88 kB（3.04 kB）+ CSS 149.78 kB（15.16 kB）。

## 构建与按需使用

`pnpm build:lib` 输出到 `packages/glass-ui/dist`：

- `dist/index.js` 与 `dist/index.d.ts`：全量入口，ESM 按模块拆分，支持 tree-shaking。
- `dist/components/<目录>/index.js`（及 `.d.ts`）：按组件入口，例如 `@dhlx/glass-ui/components/button`、`@dhlx/glass-ui/components/form`。
- `dist/style.css`：两层 Token、毛玻璃材质规则与全部组件样式（gzip 约 10 kB）。

```ts
// 按组件按需引入
import { createApp, vaporInteropPlugin } from 'vue'
import { GlassButton } from '@dhlx/glass-ui/components/button'
import '@dhlx/glass-ui/style.css'

createApp(App).use(vaporInteropPlugin).mount('#app')
```

```ts
// 全量引入
import { createApp, vaporInteropPlugin } from 'vue'
import GlassUI from '@dhlx/glass-ui'
import '@dhlx/glass-ui/style.css'

createApp(App)
  .use(vaporInteropPlugin)
  .use(GlassUI, { theme: 'light', size: 'default', locale: 'zh-CN' })
  .mount('#app')
```

> 业务方为 VDOM 应用（`createApp`）时，引入 Button/Tag/Switch 任一 Vapor 组件前必须安装 `vaporInteropPlugin`。详见 [按需使用](./docs/guide/on-demand.md) 与 [快速开始](./docs/guide/quickstart.md)。

## Vapor 组件互操作（必读）

`GlassButton`、`GlassTag`、`GlassSwitch` 编译为 Vapor Mode，其余组件为传统 VDOM 组件（`GlassIcon` 为 VDOM，Vapor 组件内部使用 Vapor 图标）：

- **VDOM 应用**：必须 `app.use(vaporInteropPlugin)`（从 `vue` 导入）。
- **纯 Vapor 应用**：`createVaporApp` 且只使用 Vapor 组件时无需插件；混用 VDOM 组件或 `app.use(GlassUI)` 全量注册时仍需插件。
- **包体积权衡**：安装互操作插件会同时引入 VDOM 与 Vapor 运行时；追求极限包体时可用 `createVaporApp` 搭配纯 Vapor 组件。
- 库主入口不静态导入 `vaporInteropPlugin`，以保证 Node CJS SSR 可正常导入。

## 主题与参数定制（两层 SCSS Token）

第一层基础层统一替换基数与色板，派生项按倍数/倍数平方自动跟随：

```scss
@use '@dhlx/glass-ui/src/styles/index.scss' with (
  $font-base: 16px, // 字号、边距、控件高度、圆角按比例联动
);
```

第二层精确层只覆盖某一项，其他派生规则保持不变：

```scss
@use '@dhlx/glass-ui/src/styles/index.scss' with (
  $font-md: 15px, // 只改正文字号
);
```

运行时也可给容器覆盖第二层 CSS 变量（如 `--glass-padding-x`、`--glass-bg-surface`）做局部精确调整。详细规则见 [docs/guide/theming.md](./docs/guide/theming.md)、`ARCHITECTURE.md`、`TOKENS.md` 与 `ROADMAP.md`。
