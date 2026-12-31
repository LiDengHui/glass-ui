# 测试体系（单元测试 + SSR + E2E + 无障碍）

Glass UI 采用分层测试策略：**单元测试保证逻辑正确性，SSR 测试保证服务端安全，Playwright E2E 在真实浏览器验证交互行为，axe 审计保证无障碍基线**。

## 测试金字塔与职责

| 层级 | 工具 | 位置 | 职责 |
| --- | --- | --- | --- |
| 单元测试 | Vitest 5 + happy-dom + Vue `createApp` 挂载工具 | `tests/**/*.spec.ts`（不含 `ssr.spec.ts`） | Props/Events/Slots、v-model 受控/非受控、键盘/指针/焦点、表单校验、树与表格计算、i18n、主题 CSS 生成、工具函数 |
| 服务端渲染测试 | Vitest（`environment: 'node'`）+ `vue/server-renderer` | `tests/ssr.spec.ts` | 纯 Node 环境无 `window`/`document` 下全部组件 `renderToString`，Vapor 组件输出真实 HTML |
| E2E 行为测试 | Playwright + 本机 Chrome（`channel: 'chrome'`） | `e2e/**/*.spec.ts` | 真实浏览器加载 Storybook 故事，模拟用户输入/点击/键盘/下载/剪贴板，并监听控制台 error 与 Vue 警告 |
| 无障碍审计 | `@axe-core/playwright` | `e2e/a11y.spec.ts` | 关键组件与主题定制器按 WCAG 2.1 A/AA 规则扫描，要求 0 serious / critical 违规 |

## 命令

```bash
pnpm test              # 单元测试（118 个）+ 纯 Node SSR 测试（55 个）
pnpm test:unit         # 仅 Vitest 客户端单元测试
pnpm test:coverage     # 单元测试 + v8 覆盖率（HTML/lcov 输出到 coverage/）+ SSR
pnpm test:ssr          # 仅纯 Node SSR 测试
pnpm test:e2e          # Playwright E2E（自动复用或启动 6006 端口 Storybook）
pnpm test:e2e:ui       # Playwright UI 模式调试
pnpm test:all          # 单元 + SSR + E2E 全量
```

覆盖率门禁（`vitest.config.ts`）当前阈值：Lines ≥ 90%、Statements ≥ 88%、Functions ≥ 88%、Branches ≥ 70%（当前实测 Lines 95% / Statements 91% / Functions 91% / Branches 78%）。

E2E 默认使用本机已安装的 Chrome（`playwright.config.ts` 中 `channel: 'chrome'`），无需额外下载浏览器；`webServer` 在本地复用已运行的 Storybook（`http://127.0.0.1:6006`）与主题定制器（`http://127.0.0.1:6007`），CI 中自动启动两个服务。

## 单元测试约定

- 文件按领域拆分，避免单文件过大：`basic.spec.ts`、`form-more.spec.ts`、`overlay-more.spec.ts`、`data-more.spec.ts`、`feedback-more.spec.ts`、`utils.spec.ts`、`i18n.spec.ts`、`theme.spec.ts`、`components.spec.ts`、`vapor.spec.ts`、`vue36.spec.ts`、`p0-regression.spec.ts`。
- 使用 `tests/utils/mount.ts` 的 `mountGlass(component, props, { vModel, slots, vModelKey })` 真实挂载 DOM（不依赖 `@vue/test-utils`，规避其 `vue: "3.x"` peer 与 `3.6.0-rc.21` 不兼容）。`vModel: false` 用于验证非受控模式；`vModelKey` 用于 `v-model:currentPage` / `v-model:visible` / `v-model:selectedKeys` 等具名双向绑定。
- 每个 `it` 结束必须卸载挂载实例（`cleanups` + `afterEach`），命令式 Message/Notification 需调用 `resetMessages()` / `resetNotifications()`；修改 `window.scrollY` 用 `Object.defineProperty` 并在 `afterEach` 还原。
- 组件行为测试覆盖：Props/默认值/主题色、Events 载荷、Slots（默认/具名/作用域）、受控与非受控、禁用/空态、键盘（Enter/Space/Arrow/Escape）、表单校验（必填/长度/正则/同步异步/回调 validator）、异步 Transition 关闭（等待动画完成后再断言）。
- 纯函数与配置逻辑（`utils/path.ts`、`utils/tree.ts`、`utils/position.ts`、`i18n`、`theme/themeTokens.ts`）单独测试，避免只依赖组件间接覆盖。

## E2E 约定

- 入口统一用 `e2e/helpers.ts`：`openStory(page, id)` 导航到 Storybook iframe 故事并等待 `#storybook-root` 渲染；`storyId(title, story)` 生成故事 ID。
- 自定义 `test` 内置 `consoleGuard` fixture：自动监听 `pageerror`、`console.error` 与 `[Vue warn]`，测试结束若有任何一条直接失败，保证真实浏览器零错误/零警告。
- 全组件冒烟：`smoke-all-stories.spec.ts` 动态读取 `/index.json`，遍历所有 `Default` 故事（排除 i18n 文档故事），逐个真实渲染并断言 `.story-canvas` 存在。
- 行为测试按领域拆分：`form.spec.ts`、`overlay.spec.ts`、`data.spec.ts`、`theme-customizer.spec.ts`。优先使用角色/文本定位器（`getByRole`、`filter({ hasText })`），避免依赖实现细节；需要真实坐标（如半星评分）时通过 `boundingBox()` 计算。
- 主题定制器是独立应用 `apps/theme-customizer`（端口 6007），Playwright `webServer` 同时管理 Storybook（6006）与主题定制器（6007）两个服务；E2E 使用 `openThemeApp(page)` 直接访问独立页面，测试左侧常驻控件/抽屉内 JSON 双向同步、全部组件预览、浮层主题继承、真实下载 `glass-theme.css`、剪贴板复制与重置。
- 失败自动保留 `trace` 与截图到 `test-results/`（已加入 `.gitignore`）；使用 `pnpm exec playwright show-trace <trace.zip>` 回放。

## 无障碍审计（axe）

`e2e/a11y.spec.ts` 对按钮、Input 插槽、Select、Form、Table（TreeTable）、Tree、Dialog（打开态）与主题定制器执行 `AxeBuilder` WCAG 2.1 A/AA 审计，仅允许 moderate/minor，serious/critical 必须为 0。组件必须提供：

- 交互控件可访问名称：Select/TreeSelect combobox `aria-label`、Slider `aria-label`、Progress `aria-label`、Tree 复选框 `aria-label`、Table 行复选框 `aria-label`、排序按钮名称包含可见列名、Steps 可点击节点名称包含可见序号。
- 图标均为 `aria-hidden="true"` 装饰元素；纯图标按钮必须带 `aria-label`。
- 滚动代码预览等可滚动区域需 `tabindex="0"` 可键盘聚焦。

## 新增组件的测试清单

1. 在对应领域 `tests/*.spec.ts` 增加单元测试（Props/Events/Slots/边界/受控与非受控）。
2. 在 `tests/ssr.spec.ts` 的 `allCases` 中注册组件。
3. 在 Storybook 提供至少 5 个规范故事（`Default`/`Sizes`/`LightGlass`/`DarkGlass`/`CustomColor`），`Default` 会被全组件冒烟自动覆盖。
4. 在 `e2e/` 对应领域文件增加真实浏览器交互用例；涉及新浮层/表单控件时补充 axe 审计。
5. 运行 `pnpm test:coverage`、`pnpm test:e2e` 与其余门禁全绿后再交付。
