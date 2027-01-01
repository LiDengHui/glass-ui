# 架构与规则

完整架构规则以仓库根目录 [ARCHITECTURE.md](https://github.com/LiDengHui/glass-ui/blob/main/ARCHITECTURE.md) 为唯一真源，本页是面向使用者的摘要。

## 源码分层

- **基础层 Token**：`packages/glass-ui/src/styles/_base.scss`，定义基数（`$font-base`、`$space-to-font`、`$control-to-font`）、倍数（`$font-ratio`、`$space-ratio`、`$control-ratio`）、基础色板 `$glass-palette` 与黑白主题输入 `$themes`。
- **精确层 Token**：`packages/glass-ui/src/styles/_derived.scss`，由第一层乘以倍数 / 倍数平方 / 除以倍数派生，全部带 `!default`，输出 `--glass-*` CSS 变量。
- **材质 mixin**：`packages/glass-ui/src/styles/_mixins.scss`，提供 `glass-surface`、`glass-dropdown-surface`、`glass-scrollbar`、`glass-focus-ring`、`glass-disabled`、`glass-modal-*`、`glass-notice-*`、`glass-select-*` 等共享材质与控件 mixin。
- **组件**：`packages/glass-ui/src/components/<目录>/` 固定四件套（`.vue`、`types.ts`、`index.ts`、`.stories.ts`），当前共 52 个组件目录。
- **图标**：统一使用 `GlassIcon` 渲染 Iconify 的 `ep` 图标集（本地离线数据 `packages/glass-ui/src/icons/data.ts` 由 `pnpm icons:gen` 从 `@iconify-json/ep` 生成），组件中禁止新增 Unicode 符号图标或内联 SVG 图标（`GlassProgress` 环形进度 SVG 除外）。
- **组合导出**：`checkbox` 导出 `GlassCheckbox` / `GlassCheckboxGroup`；`radio` 导出 `GlassRadio` / `GlassRadioGroup`；`form` 导出 `GlassForm` / `GlassFormItem`；`message` 与 `notification` 导出组件与命令式服务函数；`tree` 与 `tree-select` 共享 `GlassTreeNode` 与 `utils/tree.ts`；`table` 通过 `childrenKey` 提供树形表格（TreeTable）并通过 `selection` / `v-model:selectedKeys` 提供多选。
- **公共 composable**：`useGlassConfig`（主题/尺寸/颜色继承）、`useGlassModel`（受控/非受控双模式 v-model）、`useFormItem`（表单校验注入与 `useGlassFormControl` 统一控件接入）、`useOverlayStack`（多弹窗 Esc 栈）、`useGlassOverlay`（弹窗/抽屉滚动锁、Esc 与遮罩关闭）、`useGlassPopper`（浮层定位、外部点击、滚动/resize 与 Esc）、`useGlassTimer`（延迟关闭计时器）。

## 组件契约

- 每个组件默认支持 `size?: ComponentSize`、`glassTheme?: GlassTheme`、`color?: string`，在 `withDefaults` 中默认 `undefined`，交给 `useGlassConfig` 解析，从而继承 `GlassConfigProvider`。
- 所有 `.vue` 统一使用 `<script setup lang="ts">`（Vapor 组件为 `<script setup vapor lang="ts">`），禁止 Options API、`defineComponent()` 与普通 `<script>` + `setup()` 写法；逻辑复用提取到 `composables/` 或目录内 `context.ts` / `state.ts`。
- 非 Teleport 组件根节点只挂 `localThemeClass` / `localSizeClass`（仅显式传参时覆盖）；Teleport 组件在浮层根节点挂解析后的 `themeClass` / `sizeClass`。
- `v-model` 统一使用 `useGlassModel`；表单控件（Input / InputNumber / Select / Switch / Checkbox / Radio / Slider / Rate / Tree / TreeSelect）通过 `useGlassFormControl` 统一接入 `disabled` 继承、`validateEvent` 与校验触发，并通过 FormItem 的 label id 建立 `aria-labelledby` 关联。
- 组件内置文案走 `useI18n().t()`，禁止硬编码中文。

## Vapor 与 Vue 3.6 规则

- Vapor 组件清单：`GlassButton`、`GlassTag`、`GlassSwitch` 使用 `<script setup vapor>`；`GlassIcon` 保持 VDOM，Vapor 组件内部使用 `GlassIconVapor.vue`，避免 Vapor 依赖扩散到所有含图标的 VDOM 组件。新增 Vapor 组件必须补齐三模式测试（VDOM interop、纯 `createVaporApp`、纯 Node SSR）后才可切换。
- 广泛使用 `useId()`（Select ARIA、Dialog/Drawer 标题关联、FormItem label 关联）、`useTemplateRef()`（Select、Slider、Tooltip、Popover、Dropdown）、`onWatcherCleanup()`（useOverlayStack）、`<Teleport defer>`（Dialog、Drawer、Tooltip、Popover、Dropdown）。
- 业务方 VDOM 应用消费 Vapor 组件前安装 `vaporInteropPlugin`；库主入口不静态导入该插件，以免破坏 Node CJS SSR。

## 质量门禁

每次修改后全部门禁须通过：

```bash
pnpm check:duplicates  # 相似代码检查：组件库 0%；apps 层重复抽取到 apps/share
pnpm check:arch        # 52 个组件目录四件套/全部次级 SFC/样式/Story/Vapor 清单检查
pnpm test:tokens       # 两层 Token 派生与覆盖断言（含 SCSS ↔ themeTokens.ts 契约）
pnpm test:coverage     # 单元测试（118 个，v8 覆盖率门禁）+ 纯 Node SSR（55 个）
pnpm test:e2e          # Playwright 真实浏览器行为 + 全组件冒烟 + axe 无障碍（含独立主题定制器）
pnpm exec vue-tsc --noEmit
pnpm build             # 演示站
pnpm build:theme       # 独立主题定制器
pnpm build-storybook   # Storybook 静态构建
pnpm build:lib         # 组件库 ESM + .d.ts + style.css
```

涉及可见 UI/样式变更时还需用独立 Chrome 打开 Storybook 验证计算样式与交互，控制台不应出现 error。修改组件 Props/Events 后执行 `pnpm docs:gen` 同步文档。测试规范与新增组件清单见 [测试体系](./testing.md)。
