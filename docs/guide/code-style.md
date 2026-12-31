# 代码书写规范

本规范是日常编码约定；更完整的架构红线以 [`ARCHITECTURE.md`](https://github.com/LiDengHui/glass-ui/blob/main/ARCHITECTURE.md) 与 [`AGENTS.md`](https://github.com/LiDengHui/glass-ui/blob/main/AGENTS.md) 为准。

## 1. Vue 组件

- 所有 `.vue` 统一使用 `<script setup lang="ts">`；Vapor 组件使用 `<script setup vapor lang="ts">`。
- 禁止 Options API、`defineComponent()`、普通 `<script>` + `setup()`。
- 组件目录保持四件套：`GlassXxx.vue`、`types.ts`、`index.ts`、`GlassXxx.stories.ts`。
- Props / Emits / 子项类型放 `types.ts`，禁止在 `<script setup>` 中 `export interface` / `export type`。
- 组件逻辑复用提取到 `composables/`、`utils/` 或目录内 `context.ts` / `state.ts`，不在单个 `.vue` 中堆叠多组件实现。

## 2. Props 与状态

- 公共组件默认支持 `size`、`glassTheme`、`color`，默认值写 `undefined`，交给 `useGlassConfig` 解析。
- 普通组件根节点使用 `localThemeClass` / `localSizeClass`；Teleport 浮层使用解析后的 `themeClass` / `sizeClass`。
- `v-model` 统一使用 `useGlassModel`，禁止直接调用 `useVModel`；`change` 等事件必须传本次计算的新值。
- 配置类 props 默认 `undefined`，与父级 `GlassConfigProvider` 逐字段合并。
- 不在 setup 中裸访问 `window` / `document`，确保纯 Node SSR 测试通过。
- 多层弹层 Esc 关闭统一走 `useOverlayStack`，只关闭最上层并排除 `event.isComposing`。

## 3. TypeScript

- 保持 `strict` 通过，`pnpm exec vue-tsc --noEmit` 零错误。
- 对外类型从组件 `index.ts` 与库入口导出；避免 `any`、无必要的类型断言与 `@ts-ignore`。
- 跨组件关联 id 使用 `useId()`；模板元素引用优先使用 `useTemplateRef()`；watcher 清理使用 `onWatcherCleanup()`。

## 4. 样式与 Token

- 组件 `<style lang="scss" scoped>` 只消费第二层 `var(--glass-*)` 变量与 `mixins.scss` mixin。
- 禁止硬编码 hex / rgba、魔法 px、动画时长、`z-index` 数字；使用第二层 Token 与 `calc(var(--glass-*) * ratio)`。
- 禁止 `@import`，只使用 `@use` / `@forward` / `@mixin` / `@include`。
- 玻璃材质、浮层表面、弹窗、表单控件等优先复用 `mixins.scss` 中的 mixin，不重复实现。
- 运行时强调色统一通过内联 `--glass-accent` 与 `--glass-tint-*` 组合。

## 5. 国际化与文案

- 组件内置文案（placeholder、aria-label、title、空状态、默认标题）必须走 `useI18n().t()`。
- 新增词条同步维护 `i18n/types.ts`、`zh-CN.ts`、`en-US.ts`。
- 用户显式传入的文案 prop 优先于词典默认值。

## 6. 代码风格

- 代码只写正确主线，不堆叠无必要的 `try/catch`、预判兜底、重试分支；业务规则与协议明确要求的校验照常编写。
- 只做任务范围内的最小改动，不顺手重构邻近代码、不切换引号/格式风格。
- 注释只解释“为什么”、不变量与非显然约束，不复述代码、不记录改动历史。
- 删除本次改动产生的孤儿 import、变量与临时文件；不静默删除原本存在的无关死代码。
- 命名与相邻文件保持一致；组件使用 `GlassXxx`，事件使用 kebab-case 或既有约定，class 使用 `gu-` 前缀。
- 不复制相似代码：组件库重复率必须为 0%；apps 之间重复逻辑抽取到 `apps/share/`。

## 7. 测试与文档

- 每个组件至少覆盖：单元测试（`tests/*.spec.ts`）、SSR（`tests/ssr.spec.ts`）、真实浏览器 E2E（`e2e/*.spec.ts`）。
- 新浮层/表单控件同步加入 `e2e/a11y.spec.ts` 的 axe 审计，要求 0 serious / critical。
- 每个组件至少 5 个 Story：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
- 组件 API 变更后执行 `pnpm docs:gen` 更新 `docs/components/`。
- 交付前跑通：`pnpm check:arch`、`pnpm check:duplicates`、`pnpm test:tokens`、`pnpm test:coverage`、`pnpm test:e2e`、`pnpm exec vue-tsc --noEmit`、`pnpm build`、`pnpm build:theme`、`pnpm build:lib`、`pnpm build-storybook`。
