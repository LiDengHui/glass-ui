# Glass UI 黑白毛玻璃设计系统规划

## 一、需求与验收

- **目标**：在 `D:/dhlx/glass-ui` 新建一个以 Storybook 为文档与预览中心、参考 Element Plus 组件 API 与设计方案的 Vue 3 毛玻璃设计系统，提供白色毛玻璃（Light Glass）与黑色毛玻璃（Dark Glass）两种材质风格。
- **技术栈约束**：Vite 7 + Vue `3.6.0-rc.21`（npm 尚无 3.6 正式版，`latest` 为 3.5.48，`vue` 与 `@vue/compiler-sfc` 同版本锁定）+ TypeScript `5.9` + VueUse `@vueuse/core` + SCSS（Sass `1.x`，只用 `@use`/`@forward`）+ Storybook `11`。
- **统一组件契约**（参考 Element Plus 命名习惯）：
  - 所有 10 个组件都支持 `size?: 'large' | 'default' | 'small'` 控制大小、`glassTheme?: 'light' | 'dark'` 切换黑白毛玻璃、`color?: string` 自定义强调颜色；提供 `GlassConfigProvider` 做全局 `theme` / `size` / `color` 默认值，组件 prop 优先级高于全局配置。
  - `v-model` 表单组件用 VueUse `useVModel`；下拉外部点击关闭用 `onClickOutside`；弹窗滚动锁定用 `useScrollLock`；键盘与指针监听用 `useEventListener`。
  - `GlassButton` 的 `type` 对齐 Element Plus：`'primary' | 'success' | 'warning' | 'danger' | 'info'`，默认主色 `#409eff`；`GlassAlert` 的 `type` 对齐 ElAlert：`'success' | 'warning' | 'info' | 'error'`。
- **验收标准**：
  1. `pnpm exec vue-tsc --noEmit` 类型检查零错误。
  2. `pnpm build`（演示站）与 `pnpm build-storybook`（Storybook 静态构建）均成功。
  3. Storybook 内每个组件有 Default、Sizes（大中小）、LightGlass（白玻）、DarkGlass（黑玻）、CustomColor（自定义颜色）故事，Autodocs 能展示 props/emits/slots 说明；浏览器打开 Storybook 切换黑白毛玻璃与尺寸/颜色参数时画面实时生效、控制台无报错。

## 二、技术设计与取舍

### 1. 材质模型与两层 SCSS Token 架构（详见 `TOKENS.md`）
所有颜色、字体、边距、尺寸、圆角采用两层 SCSS 参数控制：
- **第一层基础层**（`src/styles/_base.scss`）：基数（`$font-base`、`$space-to-font`、`$control-to-font`）、比例倍数（`$font-ratio`、`$space-ratio`、`$control-ratio`）、基础色板 `$glass-palette` 与黑白主题基础参数 `$themes`。修改第一层即统一替换，派生公式为「基数 × 倍数 / × 倍数²（或 ÷ 倍数）」。
- **第二层精确层**（`src/styles/_derived.scss`）：由 Sass 用 `math.pow` / `math.div` / `color.change` 计算成具体值并输出为 CSS 变量（`--glass-font-*`、`--glass-space-*`、`--glass-padding-x`、`--glass-control-height`、`--glass-bg-surface`、`--glass-color-*` 等），支持在 SCSS `with` 或运行时 CSS 变量中做单点精确替换。
- 组件样式只消费第二层 CSS 变量；`color` 属性通过在使用处 `color-mix(in srgb, var(--glass-accent) var(--glass-tint-*) ...)` 与强调色比例令牌组合，既支持基础层/第二层派生，又保留运行时 `color` prop 覆盖。
- 自动验证命令：`pnpm test:tokens`（`scripts/verify-tokens.mjs` 断言两层派生与替换规则）。

### 2. 组件清单（参考 Element Plus 对照）

| 目录 / 组件 | Element Plus 参考 | 关键 Props（除公共 `size`、`glassTheme`、`color`） | 核心 Emits / Slots |
|---|---|---|---|
| `GlassButton` | ElButton | `type`、`disabled`、`loading`、`round` | `click`；默认插槽 |
| `GlassInput` | ElInput | `modelValue`、`type`、`placeholder`、`clearable`、`disabled`、`maxlength` | `update:modelValue`、`input`、`change`、`clear`、`focus`、`blur`；`prefix`/`suffix` 插槽 |
| `GlassSwitch` | ElSwitch | `modelValue`、`disabled` | `update:modelValue`、`change` |
| `GlassSelect` | ElSelect | `modelValue`、`options`、`placeholder`、`clearable`、`disabled` | `update:modelValue`、`change`、`clear`、`visibleChange` |
| `GlassSlider` | ElSlider | `modelValue`、`min`、`max`、`step`、`disabled` | `update:modelValue`、`change` |
| `GlassTag` | ElTag | `type`、`round`、`closable`、`disabled` | `close`；默认插槽 |
| `GlassCard` | ElCard | `header`、`shadow`（`always`/`hover`/`never`） | `header`、`footer`、默认插槽 |
| `GlassAlert` | ElAlert | `type`（含 `error`）、`title`、`description`、`closable` | `close` |
| `GlassTabs` | ElTabs | `modelValue`、`items`（`{label,name,disabled?}[]`） | `update:modelValue`、`tabChange` |
| `GlassDialog` | ElDialog | `modelValue`、`title`、`width`、`closeOnClickModal`、`closeOnPressEscape`、`showClose` | `update:modelValue`、`close`、`closed`；默认/`footer` 插槽 |

取舍：下拉选项与 Tab 项采用数据 prop（`options` / `items`）而非多子组件注册，接口单一、TS 类型清晰、Storybook Controls 可直接编辑 JSON；弹窗用 `<Teleport to="body">` 并配合 `useScrollLock` 锁定背景滚动。

### 3. 目录结构
```
glass-ui/
├─ .storybook/               # main.ts (defineMain)、preview.ts (definePreview + 黑白主题工具栏装饰器)
├─ src/
│  ├─ styles/                # _tokens.scss、_mixins.scss、index.scss
│  ├─ composables/           # useGlassConfig.ts（provide/inject 全局配置 + 本地覆盖）
│  ├─ components/            # config-provider / button / input / switch / select / slider / tag / card / alert / tabs / dialog
│  │  └─ <name>/             # GlassXxx.vue、types.ts、index.ts、GlassXxx.stories.ts
│  ├─ types.ts               # GlassTheme、ComponentSize、GlassType 等公共类型
│  ├─ index.ts               # 全部导出与 Vue 插件 install(app)
│  └─ App.vue                # 黑白双玻璃总览演示页（pnpm dev）
```

## 三、执行步骤与验证命令

1. 配置与 SCSS 基础层 + `GlassConfigProvider` → verify: 后续类型检查通过。
2. 批次一：`GlassButton`、`GlassInput`、`GlassSwitch` 及 Stories → verify: 类型检查通过。
3. 批次二：`GlassSelect`、`GlassSlider`、`GlassTag` 及 Stories → verify: 类型检查通过。
4. 批次三：`GlassCard`、`GlassAlert`、`GlassTabs`、`GlassDialog` 及 Stories、`src/index.ts`、`src/App.vue` → verify: `pnpm exec vue-tsc --noEmit` 零错误。
5. 构建与实机验证 → verify: `pnpm build`、`pnpm build-storybook` 通过；Chrome DevTools 打开 Storybook 检查计算样式 `backdrop-filter` 生效、黑白玻璃切换正常、控制台无 error。
