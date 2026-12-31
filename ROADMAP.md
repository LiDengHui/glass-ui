# Glass UI 待完善点审计与丰富优化路线图（ROADMAP）

> 生成日期：2026-12-31。审计基于 `D:/dhlx/glass-ui` 当前实际源码、依赖 dist 源码及外部一手仓库/npm registry/官方文档。
> 初版审计只读不改代码；**2026-12-31 更新：用户拍板锁定 `vue@3.6.0-rc.21`，阶段 0 的代码修复、单测底座与 Token/脚本治理已完成（见下方「阶段 0 实施状态」）。** 路径中的组件路径省略前缀 `src/components/<dir>/`。

### 阶段 0 实施状态（2026-12-31）
- **已完成**：统一 `src/composables/useGlassModel.ts`（`useVModel` passive 模式受控/非受控双模式）替换全部组件；修复 Switch 模板绑定与 `change` 新值；ConfigProvider `theme/size/color` 默认 `undefined` 并与父级 context 逐字段合并；修复 Input 清空/显隐按钮 `@mousedown.prevent` + `tabindex="-1"` 保焦；`GlassAlert` 补 `alert.close` 中英词条、`v-model` 支持外部重开与全局 `color` 继承；Button/Tag 全局 `color` 判断改用解析后的 `accent`；补弹窗层叠栈 `useOverlayStack`（Esc 只关最上层 + 排除 `isComposing`）；Slider 与 Dialog 的 `window`/`document` 改环境惰性求值 + `onMounted` 绑定（`renderToString` 纯 Node SSR 11 组全过）；插件 `app.use(GlassUI, { theme, size, color, locale })` 全局注入。
- **已完成（Token 与工具链）**：补齐 motion 时长/缓动/缩放、z-index、Dialog 最大尺寸、标题字号比例、focus 混色比例等第二层 `!default` 变量；清理 `_derived.scss` 字面量与 Card 跨层变量引用；修复 `verify-tokens.mjs` 假断言并扩充档位与动效断言；`check-architecture.mjs` 新增禁 px/动效时长/z-index 数字/中文脚本字面量/直接 `useVModel` 等检查；Stories 经 `src/storybook/ModelDemo.vue` 修复点击假交互与 Controls 覆盖。
- **已完成（测试底座）**：新增 `vitest@5.1.2` + `happy-dom@21`（`pnpm test`），用 Vue `createApp` 真实 DOM 挂载工具 `tests/utils/mount.ts`（未引 `@vue/test-utils`，其 peer `vue: "3.x"` 与 RC 冲突，`pnpm peers check` 零告警）；测试从 RED（8 失败）到 GREEN（22 全过）。
- **未完成（留给后续阶段）**：`git init`（未经用户明确要求不执行 git 变更）；阶段 1 库打包与 `.d.ts`/`exports`；阶段 2 的 Select Teleport + `@floating-ui/dom` 碰撞定位、Dialog `focus-trap` 焦点圈定/焦点归还、无障碍媒体查询与 `addon-a11y`（`isComposing` 与层叠 Esc 栈已在阶段 0 先行完成）。

## 一、结论先行

`glass-ui` 的视觉辨识度（黑白双毛玻璃材质、两层 SCSS Token 参数体系、Storybook 11 文档、动态分包中英文词典）已经成型。但若要作为**后续真实业务开发的长期依赖库**，距离「生产可用」还差四块地基：

1. **交互底座存在阻断性 bug**：所有 `useVModel` 组件在父组件不传 `v-model` 时无法受控切换；`Switch` 的 `change` 事件发旧值；`ConfigProvider` 嵌套时把父级主题/尺寸重置；多处 `window`/`document` 在 setup 直接求值导致 SSR 崩溃。
2. **目前还不能作为包安装使用**：`package.json` 是 `private: true`，没有 `exports`/`types`/`sideEffects`，没有库模式构建和 `.d.ts` 声明，`vue` 放在 `dependencies` 会导致业务方装出两份 Vue。
3. **缺浮层、焦点与无障碍公共地基**：Select 下拉用非 Teleport 的 `absolute` 会被卡片/弹窗裁剪且无碰撞翻转；Dialog 没有 focus trap 与焦点归还；弹层 Esc 无层叠栈；没有 motion 令牌与系统辅助功能（减弱透明度/减弱动态/高对比度/强制颜色）适配；没有命令式 Message。
4. **离业务高频组件集还有差距、且零单测**：缺 Form 校验、Checkbox/Radio、Table/Pagination、命令式反馈、Tooltip/Popover、Tabs 面板；没有 `vitest` 单测，现有静态 Stories 大多点击后不变，两个检查脚本存在漏检和无效断言。

下面所有本地结论均已核对源码，外部结论均来自官方仓库源码、npm registry 或官方文档一手出处。

---

## 二、本地已确认的缺陷（按优先级，附文件行号）

### P0：不修就不能投入业务开发的阻断项

1. **`useVModel` 默认非 passive，未绑定 `v-model` 时组件点击完全不变**
   - 已直接核对 `@vueuse/core@15.1.0` dist 源码：`useVModel(props, key, emit)` 默认 `passive = false`，返回 `computed({ get: () => props[key], set(v) { emit(...) } })`。而我们各组件都用 `withDefaults` 给 `modelValue` 设了非 undefined 默认值（`''`、`false`、`0`），`get` 永远读 `props[key]`，父组件不回写 prop 时内部状态永远不更新：
     - `Switch`（`Switch/GlassSwitch.vue:18`）：点击后开关不翻转。
     - `Input`（`Input/GlassInput.vue:27`）：输入值在重渲染时回退，清空按钮点击不清空输入框。
     - `Select`（`Select/GlassSelect.vue:22`）：点选下拉项后回显不变。
     - `Slider`（`Slider/GlassSlider.vue:20`）：拖动后滑块弹回原值。
     - `Tabs`（`Tabs/GlassTabs.vue:19`）：点击标签后激活态不切换。
     - `Dialog`（`Dialog/GlassDialog.vue:26,28-33`）：无 `v-model` 时点击关闭/遮罩/ESC 关不掉，且 `watch(() => props.modelValue)` 不触发，`useScrollLock` 把 `body` 滚动永久锁死。
   - 修法：统一封装内部 `useGlassModel(props, 'modelValue', emit)`，用 `useVModel(props, key, emit, { passive: true, defaultValue: ... })`（VueUse passive 模式维护本地 ref 并 watch prop，实现「有 v-model 受控、无 v-model 非受控」都工作），并加回归单测。

2. **`Switch` 的 `change` 事件发的是旧值，且模板绑错变量**
   - `Switch/GlassSwitch.vue:20-23`：先 `checked.value = !checked.value` 再 `emit('change', checked.value)`——非 passive `useVModel` 不更新本地值，`checked.value` 仍是旧值；模板 `:33,35` 绑的是 `modelValue` 而非 `checked`。
   - 修法：模板绑定内部模型 ref，先算 `const next = !checked.value`，emit 更新与 `change(next)` 用同一个 `next`。

3. **嵌套 `ConfigProvider` 会把外层 `theme` / `size` 重置回默认值**
   - `ConfigProvider/GlassConfigProvider.vue:8-9`：`theme: 'light'`、`size: 'default'` 写死在 `withDefaults`。子级 `<GlassConfigProvider locale="en-US">` 或只传 `color` 时，会把自己的 `theme`/`size` 设为 light/default 覆盖外层。
   - 对照 Element Plus `provideGlobalConfig`（按 computed 父子合并）的做法：这三个 props 默认改为 `undefined`，注入父级 ConfigProvider context 做逐字段合并（本地 prop → 父级 ConfigProvider → 全局默认），根节点 class 和 provide 统一用合并后的 computed。

4. **库无法打包分发给业务项目**
   - `package.json:3` `"private": true`；无 `main`/`module`/`types`/`exports`/`files`/`sideEffects`；`dependencies` 里精确锁了 `"vue": "3.6.0-rc.21"`（放依赖库会强制业务方装第二份 Vue，导致 provide/inject 跨实例失效，应移入 `peerDependencies`）。
   - `vite.config.ts:4-9` 只配置了演示 SPA 的 `build.target`，`pnpm build` 只打 `index.html` + `App.vue`，`src/index.ts` 从未被打包验证，也没有 `.d.ts` 声明输出。`src/index.ts` 插件 `install` 目前只支持 `locale`，全局 `theme`/`size`/`color` 不能通过 `app.use(GlassUI, {...})` 配置。

### P1：交互、无障碍、材质规则一致性与 Stories 缺陷

5. **SSR 直接崩溃**：`Slider/GlassSlider.vue:56,61` 在 setup 直接引用 `window`；`Dialog/GlassDialog.vue:27` `useScrollLock(document.body)`、`:53` `useEventListener(document, ...)` 在 setup 求值 `document`。业务若用 Nuxt/SSR 直接抛 `ReferenceError`。
6. **Input 清空/密码显隐点击导致输入框失焦**：`Input/GlassInput.vue:74-91` 内部 `<button>` 无 `@mousedown.prevent`，点击会先触发 `<input>` 的 blur 事件；清空后按钮因 `canClear=false` 卸载，焦点掉到 `body`（Element Plus 在图标 `mousedown` 上 `prevent` 保住焦点）。
7. **Dialog 缺无障碍与层叠管理**（`Dialog/GlassDialog.vue:53-107`）：
   - 无 focus trap、无初始聚焦、关闭后焦点不归还给触发按钮、背景未加 `inert`/`aria-hidden`；Tab 键会穿到遮罩后面的页面控件上。
   - ESC 绑在全局 `document` 且无层叠栈：弹窗里再开弹窗（或下拉），按一次 Esc 会全部关掉；未排除输入法组合输入态 `event.isComposing`。
   - `z-index: 2000` 硬编码在 SCSS 里；`width` 默认 `520`、`94vw`/`88vh` 未入两层 token。
8. **Select 下拉裁剪、越界与 ARIA 缺陷**（`Select/GlassSelect.vue`）：
   - 下拉未 Teleport，`position: absolute; z-index: 30`（`:223`）会被 `Card/GlassCard.vue:43` 的 `overflow: hidden` 以及弹窗 body 的 `overflow-y: auto` 直接裁掉；无视口 `flip` 碰撞翻转，页面底部打开会超出屏幕；无可用高度限高计算。
   - `combobox` 触发器内嵌可聚焦 `<button>` 清空键（`:104-123`）违反 ARIA combobox 模式，Tab 会钻进 combobox 内层按钮；根节点 keydown（`:69-89`）在焦点位于清空按钮时按 Enter 被 `preventDefault` 拦截成开关下拉，而不是清空；缺 `id` + `aria-controls` + `aria-activedescendant`。
   - 清空值写死 `''`（`:53`），当 value 是数字类型时类型混杂；`placeholder` 等已走词典但 `GlassAlert.vue:54` 的 `aria-label="关闭警告"` 仍是硬编码中文（违反仓库规则 5，词典 `alert` 缺 `close` 词条）。
9. **配置与继承不一致**：
   - 全局 `color` 被组件 `type` 色覆盖：`Button/GlassButton.vue:24`、`Tag/GlassTag.vue:23` 判断 `!props.color` 而非 `useGlassConfig` 解析后的 `accent`；`Alert/GlassAlert.vue:25` 同理（非 `color` prop 时直接写死 `ALERT_TYPE_COLORS[type]`），导致 `GlassConfigProvider color` 对非 primary Button/Tag 及 Alert 无效。
   - `Alert` 关闭状态是内部 `visible = ref(true)`（`GlassAlert.vue:22`），外部无法重新打开（不支持 `v-model`）。
   - `Tabs` 只渲染标签栏按钮（`Tabs/GlassTabs.vue:28-48`），没有任何面板/内容插槽或 `GlassTabPane`，作为组件不完整；emit 命名 `tabChange` 与 Element Plus 的 `tab-change` 不一致。
   - `Button` 写死 `type="button"`（`GlassButton.vue:38`），缺 Element Plus 的 `native-type`（放进原生 `<form>` 时无法作为 submit 按钮）与 `icon` 插槽规范。
   - `Tag` 的 `PLAN.md` 表格曾列 `disabled`，实际 `Tag/types.ts` 没有实现。
10. **SCSS 两层 token 规则仍有漏网点**（违反仓库 `ARCHITECTURE.md` 第 2 条自身红线）：
    - 所有动画时长/缓动硬编码：Button `0.15s/0.2s/0.8s`、Input/Switch/Select/Card/Alert/Tabs/Dialog 的 `0.15s`~`0.22s`，以及 Dialog `scale(0.97)`、`translateY` 动画位移。没有 `--glass-duration-*` / `--glass-ease-*` motion 令牌，也没有 `prefers-reduced-motion`。
    - `_mixins.scss:57` focus ring 混色比例硬编码 `55%`，`:57,62` 还有 `1px`、`0.48` 字面量兜底。
    - `_derived.scss` 的 `$space-base`、`$control-base`、`$radius-base` 未加 `!default`；`:root` 内直接写了字面量 `--glass-switch-fill-start: 68%`、`--glass-switch-fill-end: 52%`、`--glass-bar-opacity: 0.85`（后续加的这几行跳过了 SCSS 变量定义，导致 `with()` 无法覆盖它们）；`emit-theme-colors` 内旧的 `--glass-saturation` 逻辑需要确认只保留主题值一处。
    - `Card/GlassCard.vue:74` 卡片标题字号写 `calc(var(--glass-font-size) * var(--glass-control-ratio, 1.15))`——跨层引用了第一层的高度比例变量 `--glass-control-ratio` 且带硬编码回退 `1.15`，应改用独立的标题字号比例 token。
11. **Stories 大面积「假交互」与脚本盲区**：
    - 多数 `LightGlass` / `DarkGlass` / `CustomColor` / `Sizes` 故事直接传静态 `modelValue`（如 `Switch.stories.ts:46`、`Slider.stories.ts:41-58`、`Select.stories.ts:46-63`、`Tabs.stories.ts:46-63`、`Input.stories.ts:46,51`），用户在 Storybook 里点击开关、拖动滑块、选下拉项都没反应。
    - `Default` 故事里用 `const val = ref(args.modelValue)` 初始化一次后在 JSX 里 `modelValue: val.value` 放在 `...args` 之后，覆盖了 Storybook Controls 面板传入的参数（改 Controls 的 modelValue 无效）；`Dialog.stories.ts` 同样固定 `ref(false)`。
    - `scripts/verify-tokens.mjs:27` 调用了 4 个参数的 `getVar`（函数只收 3 个参数），把选择器参数错传成了 CSS 变量名，断言依赖 `||` 兜底恒过，是假断言。
    - `scripts/check-architecture.mjs` 只查 `<style>` 内 hex/rgba 与 5 个旧变量名；不查 `<script>`/内联样式颜色、魔法 px 内边距/motion 时长/`z-index` 字面量、组件 `<style>` 内的 `@import`、SCSS `!default` 缺失、`localThemeClass` 继承、硬编码中文、SSR 全局变量、`src/index.ts` 只是字符串 `includes` 也可能被注释或类型导出蒙混过关。
12. **工程保障缺失**：目录非 git 仓库（无版本历史与回滚能力）；无 `README.md`、无 `LICENSE`；无 `vitest` / `@vue/test-utils` / `jsdom`、零 `*.test.ts` 单测、无 `eslint`、无 CI 配置；图标全是 Unicode 字符（`×`、`▾`、`✓`、`!`）和单个内联 SVG，无统一 Icon 体系。

---

## 三、外部代码库一手借鉴结论

### 1. 浮层定位、焦点与层叠栈：引成熟底座，别手写复杂栈逻辑

- **Element Plus `2.14.10`（MIT）**：
  - 新版 `useFloating` 基于 `@floating-ui/dom`（`computePosition` + `offset`/`arrow` middleware，`watchEffect` 监听目标 ref 更新），不再推荐旧的 `@popperjs/core`。
  - `useZIndex`（全局自增 ref + ConfigProvider 注入初始值）、`useId`（可注入 `{prefix, current}` 保证 SSR hydration 一致）非常薄，适合薄实现。
  - 来源：https://github.com/element-plus/element-plus/blob/2.14.10/packages/hooks/use-floating/index.ts 、https://github.com/element-plus/element-plus/blob/2.14.10/packages/hooks/use-z-index/index.ts 、https://github.com/element-plus/element-plus/blob/2.14.10/packages/hooks/use-id/index.ts
  - 注意：EP 自带 `trap-focus` 指令很简陋（卸载时直接 `FOCUS_STACK.shift()`，无焦点归还），不建议照抄。
- **Reka UI `2.13.2`**（原 Radix Vue，Vue 3 无头原语，无样式侵入，最适合毛玻璃自定义外观）：https://reka-ui.com/docs/components/select 、https://github.com/unovue/reka-ui
  - 可直接借来的机制：`DismissableLayer` 层叠栈（Esc 只处理最上层 `layers.at(-1)`，支持 `event.preventDefault()` 拦截关闭，`DismissableLayerBranch` 分支防止点弹窗内 Select 把 Dialog 关掉，body `pointer-events` 引用计数锁）；`FocusScope` 栈式 pause/resume + 关闭后焦点归还（用户已主动点击别处则不抢焦点）；`DialogContentModal`（组合 FocusScope + DismissableLayer + 滚动锁 + `useHideOthers` 给背景加 `aria-hidden`）；`PopperContent` + `SelectPortal`（`positionStrategy: 'fixed'`、`flip`/`shift`、`size` middleware 直接写入 `--reka-popper-available-height` 和 `--reka-popper-anchor-width` CSS 变量）。
  - 源码链接：
    - https://github.com/unovue/reka-ui/blob/v2.13.2/packages/core/src/DismissableLayer/DismissableLayer.vue
    - https://github.com/unovue/reka-ui/blob/v2.13.2/packages/core/src/FocusScope/FocusScope.vue
    - https://github.com/unovue/reka-ui/blob/v2.13.2/packages/core/src/Dialog/DialogContentModal.vue
    - https://github.com/unovue/reka-ui/blob/v2.13.2/packages/core/src/Popper/PopperContent.vue
  - **重要版本陷阱（已实测核实）**：`reka-ui@2.13.2` 的 peer 是 `vue: ">= 3.5.22"`，`@floating-ui/vue` 的 peer 是 `vue: ">=3.3.0"`；用 semver CLI 实测 `3.6.0-rc.21 -r ">=3.5.22"` 返回**不匹配**（node-semver 默认排除其他版本的预发布版）！在业务项目（尤其 npm 默认严格 peer 解析报 `ERESOLVE`）里直接装会产生 peer 冲突。同样 `@storybook/addon-vitest` 这类带 Vue 版本 peer 的包升级前也需留意预发布号问题（目前 Storybook 生态包 peer 已核实可用）。
  - **结论与选型建议**：
    - **当前 `vue@3.6.0-rc.21` 阶段**：用**框架无关、不带 Vue peer 的底层库** `@floating-ui/dom`（npm 最新主版本，Element Plus 同款，`computePosition` + `offset`/`flip`/`shift`/`size` + `autoUpdate`）负责 Select/Tooltip/Popover 定位，配原生 **`focus-trap@8.2.6`**（已实测 `peerDependencies` 为空，不挑 Vue 版本）负责 Dialog 焦点圈定，自己薄实现约百行的 `useZIndex` + 弹层 Esc/外点栈 + `inert` 背景隐藏。
    - **将来升级到 Vue 3.6 正式版后**：`3.6.x` 满足 `>=3.5.22`，届时可整体切换到 `reka-ui` 无头原语（或封装在自己的 Select/Dialog 内部，对外 Props API 不变），直接获得最严谨的嵌套弹层 focus/Esc 行为。

### 2. Form 校验、命令式反馈与主题覆盖（适合薄实现，不宜引重型全家桶）

- **Element Plus Form**（https://github.com/element-plus/element-plus/blob/2.14.10/packages/components/form/src/form-item.vue 、https://github.com/element-plus/element-plus/blob/2.14.10/packages/components/input/src/input.vue ）：
  - `Form` 与 `FormItem` 通过 context（provide/inject）传递模型 `model` 与表单级 `size`/`disabled`/`labelWidth`；`prop` 支持 `'a.b[0]'` 路径取值（`getProp`），字段规则合并自身与表单 `rules`。
  - 触发机制不靠 Form 全局监听 DOM，而是输入组件在 blur/change 时主动调用注入的 `formItem.validate('blur' | 'change')`（可用 `validateEvent` prop 关闭）。我们的 Input/Select/Checkbox/Radio/Switch/InputNumber 都应统一加 `validateEvent?: boolean` 支持接入表单。
- **PrimeVue（只借鉴 MIT 的 `4.5.5` 源码，严禁引入 `5.x`）**：
  - **许可警示（已核实）**：npm `latest` 的 `primevue@5.0.7` 已改为 **PrimeUI 商业许可**（Community 版有营收 <100 万美元、开发者 <5 人等限制，且要求 license key），公开 GitHub 最新 tag 为 MIT 的 `4.5.5`（https://github.com/primefaces/primevue/blob/4.5.5/LICENSE.md ，5.0.7 商业条款：https://cdn.jsdelivr.net/npm/primevue@5.0.7/LICENSE.md ）。**不要把 PrimeVue 作为运行依赖引入项目，只借鉴它的设计思想。**
  - **`resolver` 校验协议**（https://github.com/primefaces/primevue/blob/4.5.5/packages/forms/src/form/Form.vue ）：表单只约定 `resolver(values, fieldName?) => { values, errors }` 返回契约，业务方能接 zod/yup/valibot 或内置简单 rules，不绑定 `async-validator`。内置一套百行基础 rules 校验 + 开放 resolver 接口是最灵活路线。
  - **`pt`（pass-through）区块透传**（https://primevue.org/passthrough ）：给组件定义稳定的内部区块名（如 Button 的 `root`/`spinner`/`label`，Select 的 `trigger`/`dropdown`/`item`/`itemLabel`），允许用户通过 `pt` prop 传 `{ [section]: { class, style } }` 或函数精确改某个内部节点，比全局穿透 CSS 和 `!important` 干净得多，可与我们的两层 SCSS token 互补。
  - **`unstyled` 分离**（https://primevue.org/theming/unstyled ）：提示我们长期保持「行为逻辑 + CSS 变量 Token」与「玻璃材质皮肤」分层，不改行为就能换材质预设。
- **Naive UI `2.45.3`（MIT）**：
  - **Provider + 响应式列表消息**（https://github.com/tusen-ai/naive-ui/blob/v2.45.3/src/message/src/MessageProvider.tsx ）：比 Element Plus 每条消息 `createVNode` + `render` 更现代——Provider 里维护一个响应式 `messageList` ref，用 `<Teleport to="body">` 一次渲染所有消息；`useMessage()` 只是 `inject`，返回的 `MessageReactive` 是带 `destroy()` 的 reactive 对象，可直接改 message 内容并播完离场动画再移除；支持 `max` 上限挤出和悬停暂停自动关闭。非常适合我们实现 `GlassMessage` / `GlassNotification`（样式直接用现有玻璃 mixin）。
  - **`createDiscreteApi`**（https://github.com/tusen-ai/naive-ui/blob/v2.45.3/src/discrete/src/discreteApp.ts ）：在 axios 拦截器/路由守卫等非 setup 环境调用消息时，创建一个挂到 body 的独立 Vue app（内含 ConfigProvider + Provider，通过内层组件 setup 把 API 函数提取出来，并提供 `unmount()`）。注意它的代价：独立 app 不共享主应用 `provide`，主题/i18n 需显式传 `configProviderProps`。建议用 `app.runWithContext(() => ...)`（Vue 3.3+ 官方 API）为主、离散 app 为补充，减少全局挂载。

### 3. 毛玻璃材质进阶与无障碍硬约束（Apple 官方 HIG / MDN / 开源玻璃实现）

- **Apple Liquid Glass HIG（WWDC25）**（一手来源：https://developer.apple.com/design/human-interface-guidelines/materials 、https://developer.apple.com/videos/play/wwdc2025/219/ ）：
  - **层级原则**：玻璃属于内容层上方的「悬浮功能层」（导航、按钮、控制面板），**不要玻璃套玻璃**（嵌套玻璃既贵又降低可读性），正文大段内容区用普通或更厚材质。
  - **`regular` vs `clear` 变体**：`regular` 模糊并调整背景亮度以保文字可读性；`clear` 更透明、不做亮度自适应，只用于照片/视频等媒体背景，且明亮背景上文字需要约 **35% 黑色压暗层**保对比度。建议把 `variant?: 'regular' | 'clear'`（配 `solid?: boolean` 降级）加入玻璃组件契约，默认 `regular`。
  - **颜色 tint 只用于主操作**：tint 会吸收环境色，不要让所有组件都实心填充强 tint，保持大部分表面无彩色、主按钮局部 tint。
- **边缘光与折射（开源实现借鉴与取舍）**：
  - **指针方向高光**：`rdev/liquid-glass-react`（https://github.com/rdev/liquid-glass-react/blob/master/src/index.tsx ）用「两层渐变描边 + `mask-composite: exclude` 镂空 + 混合模式 + 指针方向变量」做出方向性镜面高光。我们可用纯 CSS 变量实现轻量版：组件监听 `pointermove`（用 VueUse 或 rAF 节流，只写 `element.style.setProperty('--glass-mx', ...)` 不触发 Vue 重渲染），`radial-gradient` 跟随指针位置叠加在 `::after` 流光层上，成本极低。
  - **SVG 折射/色散只能做可选增强，不可做默认**：kube.io（https://kube.io/blog/liquid-glass-css-svg/ ）与 rdev 都证明了：`backdrop-filter: url(#svg)` 仅 Chromium 支持，Safari/Firefox 不可见；且如果把 `filter: url()` 加在组件根节点会连同文字一起扭曲。若做实验性「折射色散开关」，必须像 rdev 一样只作用于独立 backdrop 层（正文永不在滤镜层内），并限定为 Chrome 渐进增强。每实例 3 次 RGB 通道位移 + 颜色矩阵在大量按钮上 GPU 开销很高（官方无公开定量毫秒值，需实测 profile）。
- **无障碍与可读性硬约束（一手 MDN / W3C / Apple 核对，强烈建议列为地基）**：
  - **可读性对比度底线**：正文 ≥ **4.5:1**、大字 ≥ **3:1**（WCAG 1.4.3：https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ），必须按最不利背景实测（接入 `@storybook/addon-a11y` axe 审计）。
  - **Reduce Transparency（减弱透明度）不能只靠媒体查询**：MDN 标为实验特性，Chrome/Edge 118+、Firefox 需手动开开关、**Safari 至今不支持**（https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency ）。Apple 原生行为是「更霜化、更遮挡背景」。因此必须同时提供显式 `solid?: boolean` prop（高不透明底 + 关 `backdrop-filter`）和 `@media (prefers-reduced-transparency: reduce)` 自动降级双通道。
  - **`prefers-contrast: more`**（https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast ）：对应 Apple Increased Contrast——提高底色不透明度、关噪点纹理、加高对比实线边框（可改为黑白高对比主题变量）。
  - **`forced-colors`（Windows 高对比度）陷阱**（https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors ）：强制替换清单**不包含 `backdrop-filter`**，不会自动关掉模糊，但 `box-shadow` 和非 URL 背景图会失效。应在媒体查询里显式写 `backdrop-filter: none; background: Canvas; color: CanvasText; border-color: CanvasText`，慎用 `forced-color-adjust: none`。
  - **`prefers-reduced-motion: reduce`**（https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion ）：把所有 transition/animation 时长收为极短或关闭动画；前提是把目前硬编码的 `0.15s/0.2s/0.8s` 先抽成第二层 motion token（`--glass-duration-fast/base/slow`、`--glass-ease-standard`）。
  - **`backdrop-filter` 基础回退**（https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter ）：Baseline 2024（Safari 18+ 无前缀，老 Safari 需 `-webkit-`）。先用不透明底兜底，再用 `@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` 降为半透明毛玻璃。排查「玻璃不模糊」时优先查祖先是否有 `opacity < 1`、`filter`、`mask`、`clip-path`（它们会创建 backdrop root 截断背景采样）。
- **与 Tailwind / UnoCSS / shadcn-vue 共存**（https://tailwindcss.com/docs/styling-with-utility-classes#managing-style-conflicts ）：
  - 同元素组件 `backdrop-filter` 与外部 `backdrop-blur-*` 冲突由**样式表顺序**决定，不看 class 先后顺序；shadcn-vue 的 `cn()` 还会合并消解冲突 class。因此材质差异必须走 `variant` prop 或第二层 CSS 变量（`style` 或 `.my-zone { --glass-blur: ... }`），不要靠外部工具类硬改材质。CSS 变量继续用 `--glass-` 前缀不碰 `--tw-`，库内已用 `gu-` class 前缀，冲突风险低。

### 4. 打包分发、Token 工程化与测试工具（版本均已用 npm registry 核实）

- **Vite 库构建**（https://vite.dev/config/build-options.html#build-lib 、https://vite.dev/guide/build#library-mode ）：
  - `build.lib` 配 `formats: ['es']`；`external` 至少包含 `['vue', '@vueuse/core']`（否则 `vue` 被打进去产生双实例）。组件多入口可用 `preserveModules` 实现按需引入（参考 Element Plus 内部构建 `preserveModules` + `style` 入口：https://github.com/element-plus/element-plus/blob/dev/internal/build/src/tasks/modules.ts ）。Vite 当前 lib CSS 默认合并单文件，用 `lib.cssFileName` 固定名字（如 `style`）并通过 `exports["./style.css"]` 导出。
- **`.d.ts` 生成**：`vite-plugin-dts@5.1.2` 官方 README 已写明旧项目维护模式、**不推荐新项目使用**（https://github.com/qmhc/vite-plugin-dts ）；改用 `vue-tsc --declaration --emitDeclarationOnly`（当前已装 `vue-tsc@3.4.5`）或其后继 **`unplugin-dts`**（`npm` 最新 `1.1.2`，支持 Vue SFC，https://github.com/qmhc/unplugin-dts ）。
- **Design Tokens 标准与两层架构兼容**：W3C DTCG 首个稳定规范是 **2025.10**（https://www.designtokens.org/tr/2025.10/ ）。`style-dictionary@5.8.1` 支持 DTCG `$value/$type`，但官方注明 2025.10 完整支持仍在进行中（https://styledictionary.com/info/dtcg/ ）。**建议不拆第三层 SCSS 文件**（保持我们已确立的「基础层 `_base.scss` + 精确层 `_derived.scss` 带 `!default` + CSS 变量」两层规则不动），在 `_derived.scss` 内部用注释区分「语义角色变量」（对齐 Material 3 system 层）和「组件级变量」（对齐 component 层，Material 3 原文档：https://github.com/material-components/material-web/blob/main/docs/theming/README.md ）；如需要跨工具同步，加一个薄 Node 脚本把 DTCG JSON 编译成 `_base.scss` 默认值即可，比直接依赖 Style Dictionary 更可控。
- **测试与无障碍/视觉门禁（npm 版本与 peer 已实测匹配）**：
  - 单测：`vitest`（最新 `5.1.2`）+ `@vue/test-utils@2.6.0`（https://test-utils.vuejs.org/guide/ ）。
  - 交互测试：Storybook 11 已把测试包内置迁移到 **`storybook/test`**（`import { expect, fn, userEvent } from 'storybook/test'`；独立 `@storybook/test` 包停在 8.6.15 不要装）。跑 CI 可用官方 `@storybook/addon-vitest@11.1.2`（peer 实测 `vitest: ^4 || ^5`，与 Vitest 5.1.2 匹配）。
  - 无障碍审计：`@storybook/addon-a11y@11.1.2` 已实测 peer 为 `{ storybook: '^11.1.2' }`，与当前 `storybook@11.1.2` 精确匹配，可直接安装接入。
  - 视觉回归：官方推荐 Chromatic（`@chromatic-com/storybook@5.6.2` peer 支持 11.1.2，但需要外部账号）；零外部账号方案可用 **Playwright** 跑 Storybook 构建产物做固定视口截图基线比对，适合本地私有仓。
  - 变更管理：`@changesets/cli`（当前主版本 v3，`3.2.0`，https://github.com/changesets/changesets ）管理版本号与 CHANGELOG，单包仓库也适用。注意 shadcn-vue 的 registry 是「把源码拷进业务项目」的分发方式（适合区块模板，不适合基础组件库的长期版本升级），我们应走标准 npm 包分发。

---

## 四、业务组件缺口排序（对照 Element Plus）

现有 10 个组件先补齐自身残缺（Tabs 面板内容区、Input `textarea` 与 `show-password` 标准 prop、Select `multiple`/`filterable`、Button `native-type`/`icon`、Slider 范围或刻度按需），再按真实业务使用频率分批扩展新组件（每个都走四件套 + 5 Stories + `play` 交互测试，并复用浮层/表单底座）：

| 优先级 | 组件/能力 | 业务价值与复用关系 |
|---|---|---|
| 第一批（表单核心） | `GlassForm` / `GlassFormItem`、`GlassCheckbox` / `Group`、`GlassRadio` / `Group`、`GlassInputNumber` | 任何登录、配置、录入页刚需；Form 复用现有 `size`/`color`/ConfigProvider 注入机制，接入 Input/Select/Switch 等 `validateEvent` |
| 第二批（浮层与反馈体系） | 底层 `useZIndex`/`useId`/浮层定位封装、`GlassTooltip`、`GlassPopover`、`GlassDrawer`、`GlassMessage`、`GlassNotification`、`GlassMessageBox`（`confirm` 返回 Promise）、`GlassLoading`（`v-loading` 指令） | Tooltip 是图标按钮刚需；Drawer 与 Dialog 共享 `focus-trap` + `useScrollLock` + 遮罩玻璃底座；Message/Notification 用 Naive 式 Provider 列表 + Teleport；Loading 用 directive（注意指令与 `reka`/组件解耦） |
| 第三批（数据与导航） | `GlassTable`（先基础表格+排序+空态，虚拟滚动后置）、`GlassPagination`、`GlassBreadcrumb`、`GlassDropdown`、`GlassMenu`、`GlassSteps` | 后台管理页面标配；Dropdown/Menu 直接建立在阶段 2 的浮层碰撞定位底座上 |
| 第四批（复杂选择与通用展示） | `GlassDatePicker`/`TimePicker`、`GlassCascader`/`CascaderSelect`、`GlassTreeSelect`/`Tree`、`GlassUpload`、`GlassCollapse`、`GlassBadge`、`GlassAvatar`、`GlassProgress`、`GlassEmpty`、`GlassSkeleton`、`GlassDescriptions`、`GlassDivider`、`GlassSpace` | 复杂控件体量大，放在地基稳固之后逐个实现，不要在浮层/表单未稳时提前做 DatePicker |
| 图标与布局 | `GlassIcon`（基于 `currentColor` 的内联 SVG registry 或 `@iconify/vue`——注意确认 Iconify Vue peer 对 Vue 3.6 RC 的兼容性再决定）、`Space`/Grid 布局或轻量 flex 工具类 | 替换目前漂移的 `×`、`▾`、`✓` Unicode 字符 |

---

## 五、分阶段实施计划（步骤 → verify）

### 阶段 0：P0 阻断修复与测试底座（先做，1 个迭代内完成）
1. 初始化 git 仓库（目录目前无 `.git`，长期业务开发强烈建议先 `git init` 并按用户全局分支规范建分支保护基线）→ verify: `git status` 正常追踪。
2. 引入 `vitest` + `@vue/test-utils` + `happy-dom`（或 `jsdom`）→ verify: `pnpm test` 能运行空跑通过；先为下面的 P0 bug 写**失败回归测试**（无 v-model 的 Switch 点击翻转并发出正确 `change` 值、Dialog 无 v-model 可关闭且滚动解锁、嵌套 ConfigProvider 只传 locale 时保留外层 dark/large）确认测试红。
3. 统一实现 `useGlassModel`（基于 `useVModel(..., { passive: true, defaultValue })`）替换全部组件的 `useVModel` → 修 Switch 模板绑定与 change 值 → 修 ConfigProvider `theme/size/color` 默认 `undefined` 并父子逐字段合并 provide（含 `locale`） → verify: 单测转绿，`pnpm check:arch` / `pnpm test:tokens` 通过。
4. 修 Input 图标按钮 `@mousedown.prevent` 与 focus 保持 → 补 `GlassAlert` 的 `alert.close` 中英词条（去掉硬编码中文 `关闭警告`）和可外部控制的显示状态（支持 `modelValue` 或外部 key 重开）→ 修 Button/Tag/Alert 的全局 `color` 判断改用解析后的 `accent` → 修 Card 标题跨层变量改用独立 `--glass-title-font-ratio` token → verify: 单测与类型检查全过。
5. 清理两层 token 漏网点（motion 时长/缓动令牌入 `_derived.scss` 并由组件引用、`$space-base` 等补 `!default`、`--glass-switch-fill-*` 移入带 `!default` 的 SCSS 变量、`z-index` 令牌化）；修 `verify-tokens.mjs:27` 假断言并补全各尺寸档（font/gap/radius）与 `!default` 断言 → verify: `pnpm test:tokens` 真正覆盖全部精确层档位。
6. 修 Stories 受控假交互与 Controls 覆盖（用统一的可交互 story 辅助函数绑定 `args` + Controls 更新，或 Storybook 的 `useArgs` 模式）→ verify: Storybook 打开静态三档 Stories 点击均能交互，Controls 改 modelValue 立即生效。

### 阶段 1：可安装的 npm 库地基
1. `vite.config.ts` 增加库构建配置（`build.lib` 入口 `src/index.ts` + 组件子入口，`formats: ['es']`，`external: ['vue', '@vueuse/core']`，固定 CSS 产物名）与演示 SPA 构建分离（`vite.config.ts` 按 mode 区分或拆 `vite.config.lib.ts`）；用 `vue-tsc --declaration --emitDeclarationOnly` 或 `unplugin-dts` 产出 `.d.ts` → verify: 库构建产物含 JS、CSS、`.d.ts` 且不含打包进去的 Vue runtime。
2. 整理 `package.json`：去 `private`、`vue` 和 `@vueuse/core` 移入 `peerDependencies`（声明兼容 Vue 3.5/3.6 含预发布的 range）、补 `type: 'module'`、`files`、`sideEffects`（含 CSS/SCSS 子路径防被误 tree-shake）、精确 `exports`（`.`、`./style.css`、`./components/*`）→ verify: 用 `pnpm pack` 打包后在 `D:/dhlx/` 下新建临时 Vue+Vite 消费测试项目安装 tarball（不进 `src` 源码路径），执行 `pnpm build` 通过并在浏览器确认组件渲染、类型导入、`app.use(GlassUI, { theme, size, color, locale })` 生效，且消费方 `vue` 实例唯一。
3. 补 `README.md`（安装、`app.use` 全量 vs 按需导入、`@use ... with` 主题定制、两层 token 说明、i18n 用法、Tailwind 共存注意点）、`LICENSE`（如 MIT）、接入 `@changesets/cli` 版本与 CHANGELOG 流程 → verify: README 示例在临时测试项目里原样跑通。

### 阶段 2：浮层、焦点、无障碍与玻璃材质健壮性
1. 薄实现 `useZIndex`（全局自增 + ConfigProvider `zIndex` 配置）与 `useGlassId` → verify: 连续打开多个弹层 z-index 递增且 SSR hydration 一致。
2. 引入 `@floating-ui/dom` 封装内部浮层 composable（`computePosition` + `offset`/`flip`/`shift`/`size` + `autoUpdate` + `<Teleport to="body">`，通过 `--glass-popper-available-height` 与 `--glass-popper-anchor-width` CSS 变量暴露尺寸）→ 重写 `GlassSelect` 下拉（补全 `aria-controls`/`aria-activedescendant`、combobox 内不嵌套 button 焦点元素、数字类型 clear 保持类型一致）→ verify: 单测 + 浏览器实测把 Select 放进 `GlassCard`（overflow hidden）底部和 Dialog 滚动 body 内，下拉完整显示不被裁剪、近底边自动上翻、不会被旁边卡片盖住。
3. Dialog 接入原生 `focus-trap` + 薄弹层栈（Esc 只关最顶层、排除 `isComposing`、支持 `closeOnPressEscape` 阻止默认、背景 `inert`、关闭后焦点归还触发器），滚动锁目标改为惰性 getter/ref 消除 `document` SSR 崩溃 → 修 Slider `window` 引用改 ref/getter、补 `pointercancel` 收尾和禁用时 `tabindex=-1` → verify: SSR 环境模拟执行 setup 不抛错（可在 Node SSR `renderToString` 测试用例验证）；浏览器实测弹窗内嵌 Select 按 Esc 只关下拉、Tab 循环不出弹窗、关闭后焦点回到触发按钮。
4. 材质与无障碍预设：`regular` / `clear`（clear 配压暗层）玻璃变体 + `solid` prop 显式降级；在 SCSS 中加 `@media (prefers-reduced-transparency: reduce)`、`@media (prefers-contrast: more)`、`@media (prefers-reduced-motion: reduce)`、`@media (forced-colors: active)` 和 `@supports (backdrop-filter: ...)` 基础不透明底回退（遵循规则用第二层变量输出，不写死硬编码色值到组件）；可选加 rAF 节流指针跟随镜面高光（默认轻量开启，reduced-motion 下关闭）→ verify: 用 Chrome DevTools `Emulation.setEmulatedMedia` 模拟 `prefers-reduced-motion`、`forced-colors`、`prefers-contrast` 并截图目检确认可读性与焦点框存在；Safari/无 backdrop-filter 场景降级底色不透明可读。
5. 接入 `@storybook/addon-a11y@11.1.2`（peer 已核实匹配）并开启 axe 审计 → verify: Storybook 面板无 critical/serious 对比度或 ARIA 违规（黑白玻璃各跑一轮，若有对比度不达标项回到 Token 层调浓度，不靠给文字加黑影糊弄）。

### 阶段 3：业务高频组件按批次补齐（每个组件严格走四件套 + 5 Stories + `play`）
- 批次 1：`GlassForm`/`GlassFormItem`（PrimeVue 式 `{values, errors}` resolver 契约 + 内置常用 rules + `prop` 路径取值 + blur/change 触发 + labelWidth 对齐 + error slot `role="alert"` + `scrollToError`）、Checkbox/Radio 及 Group、InputNumber；给现有输入类组件统一加 `validateEvent` → verify: 单测覆盖必填/长度/自定义异步规则/整表 `validate`/`resetFields`，以及 label 点击聚焦对应输入控件（`useId`）。
- 批次 2：Tooltip/Popover（基于 `@floating-ui/dom` + 触发延迟与箭头选项）、Drawer、Provider 式 `GlassMessage`/`GlassNotification` + 非 setup 离散调用（Vue `app.runWithContext` 优先）、`MessageBox.confirm` Promise 化、`v-loading` 指令 → verify: `play` 交互测试（`storybook/test` 的 `userEvent`/`expect`）与单测通过，多条 message 堆叠与 `max` 限制生效、hover 暂停计时。
- 批次 3：Table + Pagination、Breadcrumb、Dropdown/Menu、Tabs 补内容面板（TabPane 或 item content slot）与现有组件 `textarea`/`show-password`/`multiple`/`filterable`/`native-type` 增强 → verify: 浏览器全流程 CRUD 演示页（用这些组件拼一个「设备管理」综合后台页）跑通。
- 批次 4：DatePicker/TimePicker、Cascader、TreeSelect、Upload、Empty/Skeleton/Badge/Progress/Avatar/Collapse/Steps/Descriptions/Space、Icon 体系（替换 Unicode 符号）→ verify: 分批组件单测 + Storybook a11y/交互测试全过。

### 阶段 4：长期质量与 CI 自动化
- 接入 Vitest（组件单测）+ Storybook `play` 测试（`@storybook/addon-vitest` 或 `vitest` 直跑）+ Playwright 对 `storybook-static` 的截图视觉回归基线（本地可跑，不依赖外部账号）→ 配置 CI（若放 Gitee/GitHub 则用对应流水线）依次执行 `check:arch`、`test:tokens`、`test`、`vue-tsc`、`build`、`build-storybook`、`build-lib`。
- 增强 `check-architecture.mjs`：扩展检查 `<style>` 内魔法 px（除 0/100%）/motion 时长硬编码/`z-index` 字面量、内联样式 hex、组件 `<style>` 的 `@import`、SCSS 变量漏 `!default`、组件未挂 `localThemeClass`、组件 script 硬编码中文字符串与 `window`/`document` 裸引用（改由 ESLint `no-restricted-globals` 或 AST 插件更可靠）。

## 六、实施前的两个关键决策（建议拍板项）

1. **Vue 版本策略**：当前 `vue@3.6.0-rc.21` 是预发布版，第三方库若声明 `vue: ">=3.5.22"` 等范围会因 semver 预发布规则产生 peer 冲突（本路线阶段 1/2 已绕开此类依赖，只用无 Vue peer 的 `@floating-ui/dom` 和 `focus-trap`）。等业务稳定或 Vue 3.6 正式版发布后，优先把库自身升到 3.6 正式版并把 peerDependencies 写成兼容的宽范围（如 `^3.5.0 || ^3.6.0`），届时也可把浮层/弹层内部底座平滑换为 `reka-ui` 而不改外部 API。
2. **底座自研 vs 引无头库边界**：长期维护建议「无 peer 依赖的核心底座薄自研（zIndex/id/弹层栈/i18n/Form resolver 契约）+ 定位用 `@floating-ui/dom` + 焦点圈定用 `focus-trap`」，不把整套 Reka/PrimeVue 当作强依赖绑死（避免 peer 冲突、许可变更或包体积膨胀）。
