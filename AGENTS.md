# Glass UI 项目规则入口

> 本目录是 Glass UI（黑白毛玻璃组件库，Vite + Vue 3.6 + VueUse + SCSS + Storybook 11）。
> 开始任何改代码任务前，先阅读并严格遵守 **`ARCHITECTURE.md`**（架构规则唯一真源）；自定义参数语法见 `TOKENS.md`。

## 必须遵守的红线摘要（完整细则以 ARCHITECTURE.md 为准）

1. **版本锁定与 peer 红线**：组件库基于 `vue@3.6.0-rc.21`（用户锁定，不升正式版），`vue` 与 `@vue/compiler-sfc` 精确同版本；禁引入带 `vue: "3.x"`/`>=x.y.z` 且排除 RC 的依赖（如 `@vue/test-utils`、`reka-ui`）；Vite 7、Sass 1.x（禁 `@import`）、Storybook 11（只用 CSF Factories）。
2. **两层 SCSS Token**：颜色、字号、行高、边距、尺寸、圆角禁止在组件内硬编码（hex / rgba / 魔法 px）；第一层在 `_base.scss`（基数与倍数）、第二层在 `_derived.scss`（由 Sass `math` 计算成具体值并带 `!default`）。组件只消费第二层 `var(--glass-*)` 变量与 `mixins.scss`。
3. **组件 API 与继承**：组件默认支持 `size`、`glassTheme`、`color` 且默认 `undefined`；非 Teleport 组件根节点只挂 `localThemeClass` / `localSizeClass`（显式传参才覆盖），未传时继承容器主题；`color` 走内联 `--glass-accent` + 第二层 `--glass-tint-*` 比例。
4. **目录与导出**：`packages/glass-ui/src/components/<name>/` 固定包含 `.vue`、`types.ts`、`index.ts`、`.stories.ts`；Props/Emits 放 `types.ts`；新组件同步注册进 `packages/glass-ui/src/index.ts` 的导出和插件 `install` 数组。Stories 至少含 `Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
5. **Vapor 与 Vue 3.6 规则**：`GlassButton`/`GlassTag`/`GlassSwitch` 为 Vapor 组件（`<script setup vapor>`），禁 `slots.default()` 探测、`getCurrentInstance()` 属性依赖和嵌套 `<Transition>`；`GlassIcon` 保持 VDOM，Vapor 组件内部使用 `GlassIconVapor.vue`，避免 Vapor 依赖扩散到所有含图标组件。VDOM 应用消费 Vapor 组件需装 `vaporInteropPlugin`（`packages/glass-ui/src/index.ts` 禁止静态导入它以免破坏 Node CJS SSR）。优先用 `useId()` / `useTemplateRef()` / `onWatcherCleanup()` / `<Teleport defer>`（详见 ARCHITECTURE.md §5）。
6. **国际化文案**：组件内置文案（placeholder、aria-label、无数据、默认标题）必须走 `packages/glass-ui/src/i18n/` 的 `useI18n().t()` 词典，禁止硬编码中文；新增词条在 `GlassDictionary` 和 `zh-CN`/`en-US` 两份词典中同步维护；英文词典通过动态 `import()` 按需加载，切换语言用 `setLocale()`。
7. **模型与 SSR 规则**：`v-model` 统一走 `useGlassModel`（禁直接 `useVModel`）；ConfigProvider 属性默认 `undefined` 并与外层合并继承；setup 不得裸访问 `window`/`document`（须过纯 Node `renderToString` SSR 测试）；多层弹窗 Esc 走 `useOverlayStack`。
8. **门禁全过才可交付**：依次运行 `pnpm check:duplicates`、`pnpm check:arch`、`pnpm test:tokens`、`pnpm test:coverage`、`pnpm test:e2e`、`pnpm exec vue-tsc --noEmit`、`pnpm build`、`pnpm build:theme`、`pnpm build-storybook`、`pnpm build:lib`；修 bug 先写失败回归测试再修；UI/样式变更须用真实浏览器（独立 Chrome，带防后台节流参数）验证计算样式与截图、控制台无 error。
   - **相似代码红线**：组件库 `packages/glass-ui/src` 的 jscpd 重复率必须为 0%；`apps` 层（含根演示站 `src`）出现相似代码时必须抽取到 `apps/share` 共享，不允许在应用间复制实现。
9. **测试体系**：每个组件必须有单元测试（`tests/*.spec.ts`，Vitest + happy-dom + `mountGlass`）、SSR 用例（`tests/ssr.spec.ts`）与真实浏览器 E2E 行为用例（`e2e/*.spec.ts`，Playwright + 本机 Chrome）；新浮层/表单控件同步加入 `e2e/a11y.spec.ts` 的 axe 审计（0 serious/critical）；单元测试覆盖率阈值 Lines ≥ 90%、Statements ≥ 88%、Functions ≥ 88%、Branches ≥ 70%；测试文件按领域拆分，不堆超大单文件；规范详见 `docs/guide/testing.md`。
10. **Monorepo 与文档**：组件库源码位于 `packages/glass-ui/src/`，独立主题定制器位于 `apps/theme-customizer/`（`pnpm dev:theme`，端口 6007，不放入 Storybook 或演示站），根目录保留演示站（`src/`）、Storybook、测试、文档与脚本；组件 API 变更后运行 `pnpm docs:gen` 同步 `docs/components/` 文档，文档按指南与组件目录拆分，不写入超大单文件。
11. **Git 提交与发布**：组件说明书使用 VitePress（`docs/.vitepress`），通过 `pnpm docs:deploy` 发布到 `gh-pages` 分支；提交信息遵循 Conventional Commits，钩子位于 `.githooks/`（`core.hooksPath` 指向该目录），提交前自动执行架构/重复代码/Token/类型/单元与 SSR 检查；规范见 `docs/guide/commit-convention.md`、`docs/guide/code-style.md`、`docs/guide/release.md`。发布包为 `@dhlx/glass-ui`，本地执行 `pnpm release:check`、`pnpm release:pack`，推送 `v<version>` 标签触发 `.github/workflows/publish.yml` 线上发布到 npm 与 GitHub Release；`pnpm release:publish` 仅作流水线不可用时的手工应急。
12. **Vue 组件写法**：所有 `.vue` 统一使用 `<script setup lang="ts">`（Vapor 组件使用 `<script setup vapor lang="ts">`）；禁止 Options API、`defineComponent()`、普通 `<script>` + `setup()` 写法；组件逻辑复用提取到 `composables/` 或目录内 `context.ts` / `state.ts`。

## 常用命令

- `pnpm storybook`：Storybook（端口 6006）
- `pnpm test`：Vitest 客户端/Vapor/原生 API 测试 + 纯 Node SSR `renderToString` 测试（双配置：`vitest.config.ts` 统一 ESM 单实例，`vitest.ssr.config.ts` 真实 Node SSR）
- `pnpm test:coverage`：单元测试 + v8 覆盖率门禁 + SSR
- `pnpm test:e2e`：Playwright 真实浏览器 E2E（复用/启动 6006 端口 Storybook）+ axe 无障碍审计
- `pnpm test:all`：单元 + SSR + E2E 全量
- `pnpm dev`：总览演示页
- `pnpm dev:theme`：独立主题定制器（端口 6007）
- `pnpm build:theme`：构建独立主题定制器
- `pnpm check:arch`：架构红线机械检查（含全部次级 SFC、模板中文、主题类与 Vapor 清单）
- `pnpm check:duplicates`：相似代码检查（组件库 0% 门槛；apps 层重复时抽取到 `apps/share`）
- `pnpm test:tokens`：两层 SCSS 派生/替换断言（另由 `tests/theme-contract.spec.ts` 校验 SCSS 与 `themeTokens.ts` 默认值契约）
- `pnpm build:lib`：构建 `packages/glass-ui/dist`（ESM 按组件入口 + `.d.ts` + `style.css`）
- `pnpm docs:gen`：扫描组件 `types.ts` 与 Storybook meta 生成 `docs/components` 文档
- `pnpm icons:gen`：从 `@iconify-json/ep`（Iconify `ep` 图标集）生成 `packages/glass-ui/src/icons/data.ts`，组件图标统一通过 `GlassIcon` 使用
