# 主题定制

Glass UI 的所有视觉参数都来自两层 SCSS Token，组件样式只消费第二层输出的 `--glass-*` CSS 变量。完整参数清单见仓库根目录 [TOKENS.md](https://github.com/LiDengHui/glass-ui/blob/main/TOKENS.md)。

## 可视化主题定制器（独立项目）

主题定制器是 monorepo 下的独立 Vite 应用 `apps/theme-customizer`，不放在 Storybook 或演示站中。启动：

```bash
pnpm dev:theme      # 开发服务器 http://127.0.0.1:6007/
pnpm build:theme    # 构建到 apps/theme-customizer/dist
pnpm preview:theme  # 预览构建产物
```

页面布局与能力：

- **左侧参数面板（常驻）**：桌面端固定在左侧并保持粘性定位，内部可滚动；顶部「快速预设」提供 13 种完整风格（经典蓝、液态玻璃、曜夜玻璃、云母、Material You、极简墨、流光、工坊、碳素、极夜、暗夜、拿铁、暖纸，分别参考 Element Plus、Apple visionOS / iOS Dark、Microsoft Fluent 2、Google Material 3、Linear、Stripe、GitHub Primer、IBM Carbon、Nord、Dracula、Catppuccin Mocha、Solarized Light），点击后同步应用色板、圆角、模糊、透明度与明暗主题；语义色（`primary` / `success` / `warning` / `danger` / `info`）与表面/文字色均支持取色器 + 十六进制输入框；`$font-base`、`$font-ratio`、`$leading-base` 及倍数、`$space-to-font`、`$space-ratio`、`$control-to-font`、`$control-ratio`、`$radius-to-space`、`$radius-ratio`、`$border-base`、`$border-ratio`、`$blur-factor`、`$panel-blur-ratio`、浅/深色玻璃不透明度等通过滑块实时调整；下方「自定义 CSS 变量」支持直接书写 `--glass-accent: #ff6b6b;` 等声明。
- **属性配置与导出抽屉**：点击左侧「属性配置与导出」按钮，从右侧打开 `GlassDrawer` 抽屉；抽屉内以可编辑 JSON 展示 `{ palette, metrics, customCss }`，与左侧控件修改的是**同一份属性配置**并实时双向同步；同时提供预览主题/尺寸切换、重置、复制与下载。支持直接修改 JSON 颜色、字号、尺寸、自定义 CSS 变量，非法 JSON 或非法值会显示错误提示并禁用导出按钮。
- **实时预览（全部组件）**：预览区展示全部 53 个组件目录（Button、Icon、Link、Tag、Badge、Avatar、Space、Divider、Progress、Input、Textarea、InputNumber、DatePicker、TimePicker、Select、TreeSelect、Switch、Slider、Checkbox/Group、Radio/Group、Rate、Form/FormItem、Card、Collapse、Tree、Skeleton、Empty、Result、Table、Pagination、Tabs、Segmented、Breadcrumb、Steps、Dropdown、Menu、Backtop、Alert、Tooltip、Popover、Popconfirm、Dialog、Drawer、Carousel、Timeline、Calendar、Image、InfiniteScroll、Scrollbar、Message、Notification、Loading、ConfigProvider），支持切换浅色/深色主题与 `small` / `default` / `large` 尺寸；Dialog/Drawer/Tooltip/Popover/Popconfirm/Image/Dropdown/TreeSelect 通过 `teleportTo="#glass-theme-preview-scope"` 在预览作用域内渲染，浮层同样继承当前主题。
- **一键导出**：点击 **下载 glass-theme.css** 下载可直接使用的 CSS 文件，或 **复制 CSS** 复制完整变量代码；页面内同时提供导出 CSS 预览。

### 使用导出的 CSS

导出的 `glass-theme.css` 只包含可覆盖的 CSS 变量（两层派生结果、浅/深主题与三档尺寸），在业务项目中放在组件库样式之后引入即可：

```ts
import '@dhlx/glass-ui/style.css'
import './glass-theme.css'
```

```html
<link rel="stylesheet" href="@dhlx/glass-ui/style.css" />
<link rel="stylesheet" href="glass-theme.css" />
```

文件中包含：

- `:root`：基础层/精确层变量、默认尺寸档位与浅色主题变量
- `.glass-theme-light` 与 `.glass-theme-dark`：两套毛玻璃主题变量（`GlassConfigProvider` / `glassTheme` 切换时自动生效）
- `.glass-size-small` 与 `.glass-size-large`：三档尺寸联动变量

## 滚动条

组件库内置纯 CSS 液态玻璃滚动条：透明轨道、内缩胶囊滑块、随浅/深主题自动取色，不接管原生滚动，无 JavaScript 监听。组件自身的滚动容器（Select / TreeSelect 下拉、InfiniteScroll、Table 横向滚动、Dialog / Drawer 内容区）已自动应用；业务方任意容器可加 `.glass-scrollbar` 工具类：

```html
<div class="my-panel glass-scrollbar">...</div>
```

```css
/* 或按需覆盖滚动条令牌 */
:root {
  --glass-scrollbar-size: 10.5px;
  --glass-scrollbar-thumb: rgba(24, 33, 61, 0.3);
  --glass-scrollbar-thumb-hover: rgba(24, 33, 61, 0.46);
  --glass-scrollbar-thumb-active: rgba(24, 33, 61, 0.6);
}
```

Chromium / Safari 使用 `::-webkit-scrollbar-*` 绘制胶囊滑块与透明轨道；Firefox 等不支持该伪元素的浏览器回退到标准 `scrollbar-width: thin` + `scrollbar-color`（仅能控制粗细与颜色）。

需要常显/悬停显示、自动横竖双向或拖动滑块时，使用 `GlassScrollbar` 组件包裹滚动内容（组件隐藏原生滚动条并绘制自定义滑块）：

```vue
<GlassScrollbar height="240" visibility="hover" :min-thumb-size="36" @scroll="onScroll">
  <p v-for="i in 20" :key="i">设备记录 {{ i }}</p>
</GlassScrollbar>
```
- 自定义变量覆盖块（`:root, .glass-theme-light, .glass-theme-dark`），写在页面文本框中的变量会追加到这里

生成逻辑位于 `packages/glass-ui/src/theme/themeTokens.ts`（由 `glass-ui` 入口导出 `buildThemeCss`、`DEFAULT_THEME_CONFIG`、`parseCssVariables` 及 `ThemeConfig` 等类型），与 `_base.scss` / `_derived.scss` 的两层派生公式保持一致（`tests/theme.spec.ts` 断言生成结果）；需要编译期强制替换源码 Token 时仍可使用下文的 SCSS `@use ... with` 方案。

## 运行时切换

### 1. 组件级属性

每个组件都支持：

```vue
<GlassButton glass-theme="dark" size="large" color="#a855f7">自定义按钮</GlassButton>
```

- `glassTheme`：`'light' | 'dark'`，默认继承容器或 ConfigProvider
- `size`：`'large' | 'default' | 'small'`
- `color`：强调色，写入 `--glass-accent`

### 2. 全局配置

```vue
<GlassConfigProvider theme="dark" size="large" color="#10b981" locale="en-US">
  <App />
</GlassConfigProvider>
```

也可在应用入口通过插件选项注入：`app.use(GlassUI, { theme: 'dark', size: 'large', color: '#10b981' })`。嵌套的 `GlassConfigProvider` 会按字段继承外层配置。

### 3. 运行时覆盖 CSS 变量

第二层的每个 Token 都是 CSS 变量，可直接在容器上覆盖：

```css
.compact-zone {
  --glass-font-size: 13px;
  --glass-blur: 20px;
  --glass-radius: 8px;
}
```

## 编译期定制：两层 SCSS Token

### 第一层：基础层（统一替换）

修改 `packages/glass-ui/src/styles/_base.scss` 中的基数、倍数与基础色板，字号、间距、控件高度、圆角会按倍数联动。

```scss
@use '@dhlx/glass-ui/src/styles/index.scss' with (
  $font-base: 16px,       // 字号、边距、控件尺寸、圆角按比例联动
  $font-ratio: 1.25,      // 字号与圆角倍数
  $space-ratio: 1.5,      // 间距倍数
  $blur-factor: 5,        // 毛玻璃模糊 = space-base * blur-factor
  $glass-palette: (
    'blue': #2563eb,
    'green': #16a34a,
    'amber': #d97706,
    'red': #dc2626,
    'gray': #6b7280,
    'white': #ffffff,
    'paper-light': #ffffff,
    'paper-dark': #0c111e,
    'ink-light': #18213d,
    'ink-dark': #f3f6ff,
    'overlay': #0a0f1e,
  )
);
```

### 第二层：精确层（单项替换）

只覆盖某一个精确值，其他仍由第一层派生：

```scss
@use '@dhlx/glass-ui/src/styles/index.scss' with (
  $font-md: 15px,         // 只改正文基准字号
  $drawer-width: 520px,   // 只改抽屉默认宽度
  $progress-height-ratio: 0.16
);
```

主要精确层分组：

- 字号：`$font-xs` / `$font-sm` / `$font-md` / `$font-lg` / `$font-xl` / `$font-xxl`
- 行高：`$leading-tight` / `$leading-body` / `$leading-relaxed` / `$leading-solid`
- 间距：`$space-xs` ～ `$space-xl`
- 控件：`$control-sm` / `$control-md` / `$control-lg`
- 圆角：`$radius-sm` / `$radius-md` / `$radius-lg` / `$radius-xl` / `$radius-pill`；层级规则：卡片、弹窗、通知、消息、分段控制器等外层容器与标准控件统一用 `--glass-radius`，菜单项、选项、标签、分页按钮等内部条目用 `--glass-item-radius-ratio`（默认 0.7），复选框、骨架屏等微型元素用 `--glass-radius-sm`，胶囊与圆形用 `--glass-radius-pill` / `50%`
- 强调色混合比例：`$tint-xs` ～ `$tint-lg`
- 动效：`$motion-fast` / `$motion-normal` / `$motion-slow` / `$motion-spin` / `$motion-ease`
- 层级：`$z-dropdown` / `$z-dialog` / `$z-popper` / `$z-message` / `$z-notification` / `$z-backtop`
- 组件尺寸与比例：`$drawer-width` / `$tooltip-max-width` / `$table-cell-pad-y` 等，详见 `TOKENS.md`

### 黑白毛玻璃主题参数

`_base.scss` 中 `$themes` 定义两套主题的表面底色、文字色、透明度比例、饱和度、边框高光、内部分隔线、噪点、下拉与遮罩浓度等；默认材质对齐 Apple macOS 液态玻璃（细亮外框、顶部镜面高光、底部折射反光、高饱和背景透射）。修改其中一项即可同时影响所有消费该主题的组件。

## 规则约束

- 自定义组件样式时只消费第二层 `--glass-*` 变量与 `mixins.scss`（`glass-surface`、`glass-dropdown-surface`、`glass-focus-ring`、`glass-disabled`）。
- 禁止在组件 `<style>` 中硬编码 hex / rgba / px / 动画时长 / z-index 数值，`pnpm check:arch` 会拦截。
- 不要在 `:root` 写跨层 `var()` 乘法链；跨层计算在 Sass 编译期完成。
