# Glass UI 架构规则（Architecture Rules）

> 本文件是本仓库架构规则的**唯一真源**。所有后续代码新增、重构、样式调整都必须遵守。
> 根目录 `AGENTS.md` 是自动加载入口与红线摘要；参数自定义细节见 `TOKENS.md`，组件规划与对照表见 `PLAN.md`。
> 若确需变更架构规则，必须先得到明确要求，并同步修改本文件、`AGENTS.md` 与检查脚本。

## 1. 技术栈与版本红线（不得擅自升级或替换）

- **Vue `3.6.0-rc.21`（用户拍板锁定）**：组件库明确基于 Vue `3.6.0-rc.21` 开发与运行，`dependencies.vue`（本仓开发态）与 `devDependencies.@vue/compiler-sfc` 必须精确一致（`3.6.0-rc.21`）。未经明确要求不得升级到 3.6 正式版或其他版本。
- **第三方依赖 peer 兼容红线（RC 预发布号）**：因 node-semver 对预发布号的排除规则，`vue: "3.x"` 或 `vue: ">=3.5.22"` 等 peer 声明会拒绝 `3.6.0-rc.21`（例如 `@vue/test-utils`、`reka-ui`、`@floating-ui/vue`）。新增依赖必须先用 `pnpm peers check` 确认零告警；不兼容的底座优先选无 Vue peer 的框架无关库（如 `@floating-ui/dom`、`focus-trap`）或薄自研。测试框架用 `vitest` + `happy-dom` + Vue 官方 `createApp` 挂载，不引 `@vue/test-utils`。
- **Vite 7 + `@vitejs/plugin-vue` 6**：Vite 保持 7.x（`sass` 保持 1.x，Vite 7 peer 仅接受 `sass@^1.70.0`）。
- **Storybook `11`**：必须使用新版 CSF Factories API：
  - `.storybook/main.ts` 用 `import { defineMain } from '@storybook/vue3-vite/node'`；
  - `.storybook/preview.ts` 用 `import { definePreview } from '@storybook/vue3-vite'`；
  - Stories 用 `import preview from '<相对路径>/.storybook/preview'` + `preview.meta({ ... })` + `meta.story(...)`。
  - **禁止**从 `storybook` 根包或旧路径导入 `Meta` / `StoryObj` / `StorybookConfig`（Storybook 11 已移除该根导出）。
- **SCSS（Sass 1.x）**：只允许 `@use` / `@forward` / `@mixin` / `@include` / `@function`，**严禁 `@import`**；map 的 key 必须写成带引号字符串（如 `'blue'`），避免 Sass 把 `blue`、`red` 等解析成颜色值导致 `map.get` 取空。
- **VueUse `@vueuse/core`**：状态同步与 DOM 监听优先复用 VueUse，不手写重复轮子。

## 2. 两层 SCSS Token 架构（核心红线）

设计系统的所有**颜色、字号、行高、边距、尺寸、圆角、透明度比例**只能走两层参数：

- **第一层：基础层 `packages/glass-ui/src/styles/_base.scss`**
  - 只放基数、比例倍数、基础色板 `$glass-palette`、黑白主题基础输入 `$themes`（及映射到 `:root` 的 `--glass-base-*` 检查变量）。
  - 所有可配置 SCSS 变量必须带 `!default`，保证可通过 `@use ... with (...)` 统一替换。
  - 派生关系使用**倍数或倍数的幂次**：`× ratio`、`× ratio²`、`÷ ratio`（及必要的 `× ratio³`），空间基数与控件基数默认由 `$font-base` 乘以系数得到，确保字号变化时边距、尺寸、圆角联动。
- **第二层：精确层 `packages/glass-ui/src/styles/_derived.scss`**
  - 通过 Sass `math.pow` / `math.div` / `math.div` 与 `color.change` 从第一层算出**具体值**，输出为 `--glass-*` CSS 变量。
  - 所有第二层 SCSS 变量（字号、间距、尺寸、圆角、混合比例、组件比例系数等）必须带 `!default`，方便用户只覆盖某一项而不影响其他派生项。
  - 主题派生色（背景、边框、文字色、阴影）必须收敛在 `emit-theme-colors` / 主题循环里生成，不在组件里各写一套。
- **组件样式消费规则**：
  - 组件 `<style lang="scss" scoped>` 只允许消费第二层 CSS 变量（`var(--glass-*)`）、`mixins.scss` 的 mixin，以及相对自身字号的 `em`（如圆形图标 `1.5em`）。
  - **禁止**在组件样式中出现硬编码十六进制颜色（`#xxx`）、`rgba(...)` 色值字面量、无来源的魔法 px 内边距/字号/圆角，以及引用旧版变量（如 `--glass-text`、`--glass-border`、`--glass-bg-rgb`、`--glass-alpha`、`--glass-drop-fill`）。
  - 组件内需要按 `size` 缩放的几何量，用「尺寸变量 × 第二层比例变量」表示，例如 `calc(var(--glass-control-height) * var(--glass-slider-thumb-ratio))`。
  - **强调色与 `--glass-accent`**：`color` prop / ConfigProvider `color` 统一通过内联 `--glass-accent` 传入；与强调色相关的混合比例用第二层 `--glass-tint-*` 令牌，并在组件声明处直接 `color-mix(in srgb, var(--glass-accent) var(--glass-tint-*) ...)`，以保证运行时 `color` prop 能实时覆盖。
- **禁止在 `:root` 写跨层 `var()` 乘法链**：例如 `--glass-padding-x: calc(var(--glass-base-space) * ...)` 写在 `:root` 会导致子容器改 `--glass-base-space` 不生效。跨层计算必须在 Sass 编译期完成；运行时需要局部调整时改第二层变量或在同一元素作用域内计算。
  - **统一玻璃材质层**：噪点颗粒（`::before`）与流光（`::after`）伪元素统一在 `_mixins.scss` 的 `glass-surface` 中实现（`z-index: -1` 位于底色之上、内容之下），材质参数（`--glass-blur`、`--glass-blur-dropdown`、`--glass-sheen-gradient`、`--glass-noise-opacity`、`--glass-inset-top`）来自第一/第二层 SCSS Token。玻璃边缘统一用 `glass-edge`（细亮外框 + 顶部镜面高光 + 底部极淡折射反光），外框用 `--glass-border-color`，组件内部分隔线用 `--glass-divider-color`，不要在组件里另写一套边框。下拉浮层必须使用 `glass-dropdown-surface` mixin（半透明 `--glass-bg-dropdown` + `--glass-blur-dropdown`），禁止改回高不透明实色面板。

## 3. 组件目录、API 与主题继承规范

- **Vue 组件写法（统一 `<script setup>`）**：所有 `.vue` 文件必须且只能使用一个 `<script setup lang="ts">`（Vapor 组件使用 `<script setup vapor lang="ts">`）；禁止 Options API（`export default {}`）、`defineComponent()` 与普通 `<script>` + `setup()` 写法。组件逻辑复用通过 `composables/` 或目录内 `context.ts` / `state.ts` 提取，不写组件内 render 函数（Storybook `render` 回调除外）。
- **目录四件套**（参考 Element Plus API 设计）：
  ```
  packages/glass-ui/src/components/<kebab-name>/
  ├─ Glass<PascalName>.vue
  ├─ types.ts                  # Props / Emits / 子项接口与常量映射
  ├─ index.ts                  # 导出组件与类型
  └─ Glass<PascalName>.stories.ts
  ```
  - Props / Emits 接口必须放 `types.ts`，**禁止**在 `<script setup>` 中写 `export interface` / `export type`。
  - 公共枚举类型放 `packages/glass-ui/src/types.ts`：`GlassTheme`（`'light' | 'dark'`）、`ComponentSize`（`'large' | 'default' | 'small'`）、`GlassType`（`'primary' | 'success' | 'warning' | 'danger' | 'info'`）。组件特有 `type`（如 Alert 的 `'error'`）在自身 `types.ts` 定义。
- **统一 Props 契约**：每个对外组件默认支持：
  - `size?: ComponentSize`
  - `glassTheme?: GlassTheme`
  - `color?: string`（组件强调色，覆盖默认语义色）
  - 在 `withDefaults` 中这三项默认写 `undefined`，交给 `useGlassConfig` 解析，不能直接写死字面量而绕过 `GlassConfigProvider`。
- **主题与尺寸继承规则（防插槽样式串色）**：
  - 非 Teleport 的普通组件根节点必须使用 `useGlassConfig` 返回的 **`localThemeClass` 和 `localSizeClass`**（只有显式传了 `glassTheme` / `size` prop 才挂覆盖类）；未显式传参时继承最近 DOM 容器（`GlassConfigProvider`、`GlassCard`、`GlassDialog` 等）的 CSS 变量。
  - **禁止**普通组件无条件挂解析后的 `themeClass` / `sizeClass`，否则弹窗 footer 插槽里的按钮会被全局注入的浅色主题覆盖成深色字。
  - 使用 `<Teleport to="body">` 的容器组件（当前 `GlassDialog`）：外层 teleport 节点必须携带解析后的 `themeClass` 与 `sizeClass`（跨过了原 DOM 层级），内部子节点继承外层变量。
- **状态与事件（已升级红线）**：
  - `v-model` 一律使用统一封装 `useGlassModel`（`packages/glass-ui/src/composables/useGlassModel.ts`，内部 `useVModel` passive 模式，受控/无 v-model 非受控双模式都必须可交互），**禁止组件直接调用 `useVModel`**；`change` 等事件参数必须使用本次计算的新值，不得读取尚未回流的旧 prop。
  - `GlassConfigProvider` 的配置属性（`theme`/`size`/`color`/`locale`）默认值必须为 `undefined` 并与外层 ConfigProvider 上下文逐字段合并继承，**禁止写死 `light`/`default` 覆盖父级**。
  - **SSR 安全红线**：禁止在 setup 中无保护裸访问 `window` / `document`（传给 VueUse 的 target 也需 `typeof window !== 'undefined' ? window : undefined` 或 ref/onMounted 注入），所有组件必须持续通过 `tests/ssr.spec.ts` 的纯 Node `renderToString` 测试。
  - 多层弹窗 Esc 关闭必须走 `useOverlayStack`（`packages/glass-ui/src/composables/useOverlayStack.ts`）只关最上层并排除 `event.isComposing`。
  - 外部点击关闭用 `onClickOutside`，页面/文档事件监听用 `useEventListener`，滚动锁定用 `useScrollLock`（组件卸载时必须解锁）。
  - 代码只写正确主线与协议/业务明确要求的判断，不堆叠无必要的 `try/catch`、预判兜底或重试分支。

## 4. 库入口与类型导出

- 新增组件必须同步更新：
  1. 组件自己的 `index.ts`；
  2. 根入口 `packages/glass-ui/src/index.ts` 的命名导出、`type` 导出，以及 `components` 注册数组（供默认导出插件 `app.use(...)` 注册）。
- `packages/glass-ui/src/styles/index.scss` 统一 `@forward` 三层样式模块；不在组件里单独 `@use` 引入会产生重复全局 CSS 的入口文件（组件内只 `@use '../../styles/mixins.scss' as mix;`）。

## 5. Vue 3.6 与 Vapor Mode 规则

- **Vapor 组件清单（显式 `<script setup vapor lang="ts">`）**：当前 `GlassButton`、`GlassTag`、`GlassSwitch` 采用 Vapor 编译（无 VDOM 虚拟节点渲染）。`GlassIcon` 保持 VDOM 编译，Vapor 组件内部通过 `GlassIconVapor.vue` 使用 Vapor 图标，避免 Vapor 依赖扩散到全部含图标的 VDOM 组件。其余含 `<Teleport>` / `<Transition>` 嵌套或复杂 DOM/全局状态控制的组件（`Dialog`、`Select`、`Input`、`Tabs`、`Card`、`Alert`、`Slider`、`ConfigProvider`）保持普通 `<script setup lang="ts">`（VDOM）编译。
- **Vapor 组件准入红线**（依据官方 `v3.6.0-rc.1` 发布说明）：
  - 仅用 `<script setup>`；禁 Options API、`v-memo`、依赖 `getCurrentInstance()` 返回实例属性（如 `$el`、`$attrs`、`$slots`）。注意第三方 `useVModel` 在显式传入 `emit` 时内部不读实例属性，已在 `useGlassModel` 与纯 Vapor `createVaporApp` 测试验证可用。
  - 禁止在 script 里调用 `slots.default()` 做非渲染探测（Vapor 中调用即执行渲染），模板内统一用 `<slot />` 直接渲染。
  - Vapor 组件内不嵌套 `<Transition>` 等 VDOM 内置组件；新增组件改为 Vapor 前必须先补齐并通过 `tests/vapor.spec.ts` 的三模式测试（VDOM + `vaporInteropPlugin` 互操作、纯 `createVaporApp`、纯 Node SSR `renderToString` 真实 HTML 断言）。
- **业务消费端互操作规则（重要）**：
  - VDOM 应用（普通 `createApp`）使用含 Vapor 组件的本库时，必须在应用入口安装 Vue 官方互操作插件：`import { createApp, vaporInteropPlugin } from 'vue'` → `app.use(vaporInteropPlugin)`（本项目 `src/main.ts` 与 `.storybook/preview.ts` 已按官方文档配置；Storybook 用 `setup` 注册并配合模块级 `WeakSet<App>` 做同一 app 实例的幂等安装——Storybook dev 预览刷新会在同一 app 上重复调用 setup 回调，不防重会触发 Vue 的 `Plugin has already been applied` 警告）。
  - 纯 Vapor 应用（`createVaporApp`）使用本库 Vapor 组件无需插件；若混用本库 VDOM 组件或 `app.use(GlassUI)` 全量注册组件，仍需 `vaporInteropPlugin`。
  - 因 Node CJS `vue.cjs.js` 不导出 `vaporInteropPlugin` / `defineVaporComponent`，**禁止在库主入口 `packages/glass-ui/src/index.ts` 静态命名导入 `vaporInteropPlugin`**（会破坏 Node SSR）；主入口保持平台无关。
  - 混用代价须知：安装 `vaporInteropPlugin` 会在包内同时引入 VDOM 与 Vapor 运行时（实测演示 SPA 主包由 ~113KB 增至 ~198KB，gzip ~73KB）；追求极限小包体的纯 Vapor 页面应走 `createVaporApp` + 纯 Vapor 组件。
- **其他 3.5/3.6 原生 API 使用约定**：
  - 跨组件生成关联 id（`aria-controls`、`aria-labelledby`、`aria-activedescendant`、label 关联）统一用 Vue 内置 `useId()`（SSR hydration 一致；测试需在同一 `createApp` 实例内断言 id 唯一，因计数器按 app 实例隔离）。
  - 模板元素引用优先用 `useTemplateRef('模板 ref 属性名')`（如 Select `rootRef`、Slider `trackRef`），不再手写同名 `ref(null)` 声明。
  - watcher 内副作用清理统一用 `onWatcherCleanup()`（watch 作用域停止/组件卸载时自动执行，如 `useOverlayStack`），减少手写 `onBeforeUnmount` 散落清理。
  - Teleport 到动态/全局目标时使用内置 `<Teleport defer>` 延迟到挂载后解析目标（如 Dialog `to="body"`）。
  - 底层响应式已默认使用 Vue 3.6 的 Alien Signals 重构核心，组件无需改动自动受益。

## 6. 国际化（i18n）规则

- 国际化模块位于 `packages/glass-ui/src/i18n/`（Element Plus 风格的轻量内置实现，不依赖外部 i18n 库），内置 `zh-CN` 与 `en-US` 两份词典：`packages/glass-ui/src/i18n/locales/zh-CN.ts`、`packages/glass-ui/src/i18n/locales/en-US.ts`。
- **组件内置文案必须走词典**：placeholder、清空/关闭等 aria-label 与 title、无数据提示、默认标题等不得硬编码中文；默认 prop 值设 `undefined`，用 `computed(() => props.xxx ?? t('...'))` 回退到当前语言词条。用户显式传入的 prop 文案优先于词典。
- **词典类型**：词条结构定义在 `packages/glass-ui/src/i18n/types.ts` 的 `GlassDictionary`，新增词条必须中英两份词典同步补齐并保持 TS 结构一致。
- **动态加载**：英文等非首屏词典通过动态 `import()` 分包按需加载；自定义语言用 `registerLocaleLoader(locale, loader)` 注册异步加载器；局部词条定制用 `mergeLocaleMessages(locale, partial)` 合并。业务切换语言用 `setLocale()`（会先 `await loadLocale()` 确保词典就绪再更新当前语言）。
- **作用域**：全局语言由 `setLocale()` 控制；`GlassConfigProvider` 的 `locale` 属性提供局部覆盖，嵌套继承顺序为「本组件 locale prop → 外层 ConfigProvider locale → 全局语言」。

## 6. Storybook Stories 规范

- 每个组件至少包含 5 个具名导出故事：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
- `meta` 必须带 `title`（按中文分类分组：`'基础组件/...'`、`'表单组件/...'`、`'数据展示/...'`、`'反馈组件/...'`、`'导航组件/...'`）与 `tags: ['autodocs']`。
- 自定义 `render` 一律用 `h()` 返回 VNode（避免运行时 template 编译器依赖）。
- 交互 story 的本地 `ref` 状态必须在 `render` 返回的闭包**之外**创建（只在 setup/render 初始化时创建一次），禁止在返回的 render 函数体内每次 `ref(...)`，否则点击更新后会立即重置。

## 7. 验证门禁（交付前必须全部跑通，不口头声称完成）

1. `pnpm run check:duplicates` — 相似代码检查（组件库重复率必须为 0%；`apps` 层重复时抽取到 `apps/share`）。
2. `pnpm run check:arch` — 架构规则机械检查（覆盖全部组件 SFC、模板中文、主题类与 Vapor 清单，零违规）。
3. `pnpm test:tokens` — 两层 SCSS 派生与替换规则断言（修改 `_base.scss`、`_derived.scss`、`_mixins.scss` 或新增令牌时，需同步补充断言；`tests/theme-contract.spec.ts` 同时校验 `themeTokens.ts` 默认值与 SCSS 编译结果一致）。
4. `pnpm test:coverage` — Vitest 单元测试（含 v8 覆盖率门禁：Lines ≥ 90%、Statements ≥ 88%、Functions ≥ 88%、Branches ≥ 70%）与纯 Node SSR `renderToString` 测试（修 bug 必须先写失败回归测试）。
5. `pnpm test:e2e` — Playwright 真实浏览器 E2E（Storybook 故事行为、全组件 Default 冒烟、主题定制器下载、axe 无障碍审计 0 serious/critical），`consoleGuard` fixture 要求控制台零 error / Vue 警告。
6. `pnpm exec vue-tsc --noEmit` — 类型检查零错误。
7. `pnpm build`、`pnpm build:theme`、`pnpm build-storybook` 与 `pnpm build:lib` — 演示站、独立主题定制器、Storybook 与组件库构建均成功。
8. **真实浏览器验证**（涉及可见 UI、颜色、尺寸、主题、交互变更时必做）：用独立 Chrome 实例（不接管用户已有窗口）打开 Storybook，检查计算样式（`backdrop-filter`、尺寸、颜色变量）与截图目检，确认控制台 0 error。
   - 用 CDP 测 `<Transition>` 动画关闭/离开时，先执行 `Page.bringToFront`（后台页签会节流 `requestAnimationFrame`，导致过渡卡在 `leave-from` 造成误判）。
   - 测试分层与新增组件测试清单见 `docs/guide/testing.md`；单元测试文件按领域拆分在 `tests/`，E2E 按领域拆分在 `e2e/`。

## 8. Monorepo、按需构建与文档规则

- **工作区布局**：组件库源码统一在 `packages/glass-ui/src/`，发布包配置在 `packages/glass-ui/package.json`（`exports`、`peerDependencies`、`files`）；独立主题定制器应用位于 `apps/theme-customizer/`（独立 Vite 配置与 `package.json`，通过 `glass-ui` 工作区依赖/源码别名消费组件库）；`apps/share/` 存放各 app 间共享的实现、配置与样式，禁止在 app 之间复制相似代码；根目录 `src/` 只保留演示站。`pnpm-workspace.yaml` 声明 `packages/*` 与 `apps/*`。
- **按需构建**：`vite.lib.config.ts` 以 `packages/glass-ui/src/index.ts` 与每个 `components/<目录>/index.ts` 为入口，开启 `preserveModules` 输出 ESM 模块与单一 `style.css`；`packages/glass-ui/tsconfig.build.json` 由 `vue-tsc` 生成 `.d.ts`。新增组件目录必须同步进入库构建（配置自动扫描目录，无需手改，但新增后要运行 `pnpm build:lib` 验证 `components/<目录>/index.js` 与 `index.d.ts` 生成）。
- **组件文档**：`docs/components/<分组>/<组件目录>.md` 由 `scripts/generate-docs.mjs` 扫描 `types.ts`（Props/Emits/JSDoc）、`.vue`（withDefaults 默认值、模板插槽、exports）与 Storybook meta title 生成；禁止手改生成文件，修改组件 API 后执行 `pnpm docs:gen`。指南文档 `docs/guide/*.md` 按主题手写维护。
- **大文件拆分**：文档按指南主题与单个组件拆分文件；组件代码保持四件套，纯逻辑提取到 `composables/`、`utils/` 或目录内 `context.ts` / `state.ts` / `service.ts`，不在单个 `.vue` 中堆叠多组件实现。
- **相似代码红线**：`packages/glass-ui/src` 经 `pnpm check:duplicates` 检测重复率必须为 0%（默认 jscpd 阈值 `min-lines 5 / min-tokens 50`，排除 stories 与图标数据）；`apps` 层（含根演示站 `src`）出现相似代码时必须抽取到 `apps/share/`，不得在应用间复制实现。
- **文档链接**：根 README 与 `docs/index.md` 是文档入口；更新指南结构时同步维护 `docs/.vitepress/config.mts` 导航与 `docs/components/index.md`（总览由脚本自动重生成）。
