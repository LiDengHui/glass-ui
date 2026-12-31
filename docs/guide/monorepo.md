# Monorepo 结构

仓库使用 pnpm workspace 组织，根目录是演示、文档与质量门禁工作区，组件库发布包位于 `packages/glass-ui`。

## 目录

```
glass-ui/
├─ packages/
│  └─ glass-ui/                  # 可发布的组件库包（name: @dhlx/glass-ui）
│     ├─ package.json            # exports / peerDependencies / files
│     ├─ tsconfig.build.json     # 声明文件生成配置
│     ├─ dist/                   # pnpm build:lib 产物（不再手改）
│     └─ src/
│        ├─ components/          # 48 个组件目录（四件套 + 组合组件）
│        ├─ icons/               # 由 Iconify ep 图标集生成的本地图标遮罩数据
│        ├─ composables/         # useGlassConfig / useGlassModel / useFormItem / useOverlayStack
│        ├─ i18n/                # 中英词典与动态语言加载
│        ├─ styles/              # 两层 SCSS Token（_base / _derived / _mixins）
│        ├─ theme/               # themeTokens.ts 主题 CSS 变量生成（供独立定制器与业务复用）
│        ├─ storybook/           # StoryCanvas / ModelDemo 辅助组件
│        ├─ utils/               # 路径读取、树工具与浮层定位
│        ├─ types.ts             # 公共类型
│        └─ index.ts             # 组件库入口与插件 install
├─ apps/
│  ├─ share/                     # 各 app 间共享的 Vite 配置 helper 与样式（禁止跨 app 复制代码）
│  │  ├─ vite.shared.ts          # manualChunks / resolve.dedupe / optimizeDeps 共享配置
│  │  └─ styles/                 # 应用共享样式
│  └─ theme-customizer/          # 独立主题定制器 Vite 应用（端口 6007）
│     ├─ index.html
│     ├─ package.json            # name: glass-theme-customizer
│     ├─ vite.config.ts          # 复用 apps/share 配置 + @dhlx/glass-ui 源码别名
│     └─ src/                    # App.vue / ThemeCustomizer.vue / components / theme / main.ts / style.css
├─ docs/                         # Markdown 文档（按指南/组件拆分，见 docs/README.md）
├─ src/                          # 演示站（App.vue / main.ts）
├─ tests/                        # Vitest 单元测试 + 纯 Node SSR 测试
├─ e2e/                          # Playwright 真实浏览器行为测试 + axe 无障碍审计
├─ scripts/                      # 架构检查 / Token 断言 / 文档与图标生成
├─ .storybook/                   # Storybook 11 配置
├─ pnpm-workspace.yaml           # packages/* 与 apps/*
├─ playwright.config.ts          # E2E 配置（复用/启动 6006 Storybook 与 6007 主题定制器）
└─ package.json                  # 工作区脚本与开发依赖
```

## 工作区脚本

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 启动演示站 |
| `pnpm dev:theme` | 启动独立主题定制器（端口 6007） |
| `pnpm build:theme` | 构建独立主题定制器静态产物 |
| `pnpm preview:theme` | 预览主题定制器构建产物 |
| `pnpm storybook` | 启动 Storybook（6006） |
| `pnpm test` | 客户端 Vitest + 纯 Node SSR 测试 |
| `pnpm test:coverage` | 单元测试 + v8 覆盖率门禁 + SSR |
| `pnpm test:e2e` | Playwright 真实浏览器 E2E + axe 无障碍审计 |
| `pnpm test:all` | 单元 + SSR + E2E 全量 |
| `pnpm check:arch` | 检查 48 个组件目录（含全部次级 SFC）是否符合架构规则 |
| `pnpm check:duplicates` | 相似代码检查：组件库重复率 0%；apps 层重复时抽取到 `apps/share` |
| `pnpm icons:gen` | 从 `@iconify-json/ep` 重新生成图标数据 |
| `pnpm docs:gen` | 扫描组件类型与 Storybook meta 生成组件文档 |
| `pnpm test:tokens` | 两层 SCSS Token 派生与覆盖断言 |
| `pnpm build` | 构建演示站 SPA |
| `pnpm build-storybook` | 构建 Storybook 静态站 |
| `pnpm build:lib` | 构建 `packages/glass-ui/dist`（ESM + `.d.ts` + `style.css`） |

## 性能配置

- **Vite 开发态**（`vite.config.ts`）：复用 `apps/share/vite.shared.ts` 的 `optimizeDeps.include: ['vue', '@vueuse/core']`、`resolve.dedupe: ['vue']` 与 `manualChunks`，防止 monorepo 双 Vue 实例并保持 vendor 分包一致；当前没有需要 `exclude` 的轻量运行时包（`@iconify-json/ep` 仅构建脚本使用，不进入浏览器依赖图）。
- **Storybook 开发态**（`.storybook/main.ts`）：`viteFinal` 用 `mergeConfig` 合并 `optimizeDeps.include` 与 `resolve.dedupe: ['vue']`，并对 include 数组去重。
- **演示站构建**：`manualChunks` 拆分 `vendor-vue` / `vendor-vueuse`，`cssCodeSplit` 保持开启。
- **独立主题定制器**（`apps/theme-customizer`）：复用 `apps/share` 的 Vite 配置与样式，通过工作区别名直接消费 `packages/glass-ui/src/index.ts`，独立构建到 `apps/theme-customizer/dist`，不进入 Storybook 与演示站产物。
- **组件库构建**：`vite.lib.config.ts` 使用 `preserveModules` 与每组件入口，业务方按需引入。

## 为什么保留根目录脚本

- Storybook、演示站、测试共用根目录的 Vite/Vitest/Storybook 依赖；独立主题定制器 `apps/theme-customizer` 拥有自己的 `package.json` 与 Vite 配置，可独立 `dev` / `build` / `preview`。
- 组件库包只声明 `peerDependencies`（`vue`、`@vueuse/core`）与 `exports`，业务方安装后由业务项目提供 Vue 运行时，避免双 Vue 实例。
- 文档生成脚本读取 `packages/glass-ui/src/components` 与 Storybook 配置，直接输出到 `docs/components/`。

## 迁移自单包结构的注意点

- 组件源码路径统一为 `packages/glass-ui/src/...`；根目录 `src/` 只保留演示站。
- Stories 内的 `.storybook/preview` 相对路径比迁移前多两级（`../../../../../.storybook/preview`）。
- 检查脚本默认工作目录为仓库根目录（`node scripts/check-architecture.mjs`），不要单独移入子包运行。
