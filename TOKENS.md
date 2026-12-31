# 两层 SCSS 参数体系（基础层 / 精确层）

设计系统所有颜色、字号、行高、边距、尺寸、圆角统一由两层参数控制，后续自定义只需通过 SCSS 修参即可控制整体样式（也可在运行时覆盖第二层 CSS 变量做精确替换）。

## 1. 两层结构与数学关系

- **第一层：基础层** → `packages/glass-ui/src/styles/_base.scss`
  只定义基数、比例倍数、基础色板和黑白主题的基础输入，是全局风格的唯一源头。
  - 核心变量：`$font-base`（基准字号 14px）、`$font-ratio`（1.2）、`$leading-base` / `$leading-ratio`、`$space-to-font`（空间基数 = 字号 × 0.5）、`$space-ratio`（1.5）、`$control-to-font`（控件基数 = 字号 × 2.5）、`$control-ratio`（1.25）、`$radius-ratio`、`$alpha-base` / `$alpha-ratio`、`$tint-base` / `$tint-ratio`、`$glass-palette`（基础色板）、`$themes`（黑白两套主题基础色/透明度）。
  - **派生规则**：第二层 = 第一层基数 `× 倍数`、`× 倍数²`（大档），或 `÷ 倍数`（小档，等价于乘倍数的倒数）。例如基准字号 14px、`$font-ratio: 1.2` 时：
    - 小字 `font-sm = base ÷ ratio = 11.67px`
    - 正文 `font-md = base = 14px`
    - 标题 `font-lg = base × ratio = 16.8px`
    - 大标题 `font-xl = base × ratio² = 20.16px`
  - 边距由字体控制：`--glass-space-base = font-base × 0.5`（7px），`space-md = space-base × ratio`（10.5px），`space-lg = space-base × ratio²`（15.75px）。所以**字体变大时，字号、边距、控件高度、圆角会按各自倍数一起变大，行高倍数保持不变**。

- **第二层：精确层** → `packages/glass-ui/src/styles/_derived.scss`
  用 Sass `math.pow` / `math.div` / `color.change` 把第一层算成具体值，输出为 CSS 自定义属性（`--glass-font-*`、`--glass-space-*`、`--glass-padding-x`、`--glass-control-height`、`--glass-bg-surface`、`--glass-color-*` 等）。所有第二层 SCSS 变量都带 `!default`，组件样式只引用第二层 CSS 变量。

> 为什么第二层在 Sass 编译期算成具体值：CSS 自定义属性里的 `var()` 会在声明它的元素上提前解析，如果把 `calc(var(--base) * var(--ratio))` 放在 `:root` 再让子容器改 `--base`，子容器是改不动的。在 Sass 层用 `math.pow` 算成确定值，才能保证「改第一层 SCSS 全部重算、改第二层 SCSS 单点替换」严格成立。组件内的 `color` 强调色覆盖则在使用处直接混合 `var(--glass-accent)`，不受影响。

## 2. 两种自定义方式

### 方式 A：修改第一层 → 统一替换整体风格
直接编辑 `packages/glass-ui/src/styles/_base.scss`，或在业务入口 SCSS 中覆盖：

```scss
// 业务自定义入口 example-theme.scss
@use 'sass:map';

@use '../packages/glass-ui/src/styles/index.scss' with (
  // 改这一个基数：字体、行高步长、边距、按钮/输入框高度、圆角全部联动
  $font-base: 16px,
  // 改基础色板：所有 type="primary" 按钮、Tag、Tabs、Alert 强调色一起换
  $glass-palette: (
    'blue': #7c3aed,       // 品牌主色改为紫色
    'green': #22c55e,
    'amber': #f59e0b,
    'red': #ef4444,
    'gray': #64748b,
    'white': #ffffff,
    'paper-light': #ffffff,
    'paper-dark': #0f172a,
    'ink-light': #1e293b,
    'ink-dark': #f8fafc,
    'overlay': #020617,
  ),
);
```

若只想改某一个基础色而保留其余色板默认项，用 `sass:map` 合并后再传入 `with (...)`（注意 `with` 配置 map 是整体替换）。

### 方式 B：修改第二层 → 精确替换某一个参数
只改某一项，其他仍按第一层派生的规则不受影响：

- **改 SCSS 第二层变量**：在 `_derived.scss` 中直接改，或通过 `with` 精确传入，例如：
  ```scss
  @use '../packages/glass-ui/src/styles/index.scss' with (
    $font-md: 16px,      // 只把正文字号改为 16px，边距仍是基础层算出的 15.75px
    $space-lg: 20px,     // 精确改 default 档位内边距基数
    $color-primary: #ff6b6b,
    $card-pad-x: 1.25,   // 精确改卡片横向内边距相对 --glass-padding-x 的倍数
  );
  ```
- **运行时精确改 CSS 变量**：覆盖第二层 CSS 变量即可（只影响指定容器子树）：
  ```css
  .my-compact-zone {
    --glass-padding-x: 10px;
    --glass-font-size: 12px;
    --glass-bg-surface: rgba(255, 255, 255, 0.3);
  }
  ```
  注意：运行时覆盖请改**第二层 CSS 变量**（如 `--glass-font-md`、`--glass-padding-x`、`--glass-space-lg`），不要去运行时改第一层 `--glass-base-font`（第一层值已在编译期烘焙进第二层值中）。

## 3. 常用精确层变量速查

| 类别 | 变量名（CSS 自定义属性） | 默认来源公式 |
|---|---|---|
| 字号 | `--glass-font-sm` / `md` / `lg` / `xl` | `base ÷ r` / `base` / `base × r` / `base × r²` |
| 行高倍数 | `--glass-leading-tight` / `body` / `relaxed` | `leading-base ÷ ratio` / `base` / `base × ratio` |
| 间距 | `--glass-space-xs` / `sm` / `md` / `lg` / `xl` | `space-base` 除以或乘 `space-ratio`（1, 2, 3 次方） |
| 尺寸档位 | `.glass-size-small/default/large` 上的 `--glass-control-height`、`--glass-font-size`、`--glass-padding-x`、`--glass-gap`、`--glass-radius` | 分别由 control/font/space/radius 精确层基数 × 档位倍数得出 |
| 强调色混合比例 | `--glass-tint-xs` / `sm` / `md` / `lg` | `$tint-base`（16%）的 `÷1.4`、`×1`、`×1.4`、`×1.4²` |
| 主题颜色 | `--glass-bg-surface`、`--glass-bg-surface-hover`、`--glass-bg-dropdown`、`--glass-bg-notice`、`--glass-border-color`、`--glass-divider-color`、`--glass-inset-top`、`--glass-inset-bottom`、`--glass-text-color`、`--glass-text-secondary`、`--glass-shadow-elevation` | 由 `$themes` 中对应主题的底色/字色 + alpha 比例因子计算（`--glass-bg-dropdown` 为半透明下拉磨砂底色，`--glass-divider-color` 为组件内部分隔线，`--glass-inset-top` / `--glass-inset-bottom` 为顶部镜面高光与底部折射反光） |
| 磨砂材质 | `--glass-blur`（默认 28px）、`--glass-blur-dropdown`（35px）、`--glass-saturation`、`--glass-noise-opacity`、`--glass-sheen-gradient` | `--glass-blur` = `space-base × $blur-factor`；下拉模糊 = `--glass-blur × $panel-blur-ratio`；流光/噪点强度在 `$themes` 的 `sheen-*-alpha` / `noise-alpha` 配置 |
| 组件独立参数 | `--glass-input-width`、`--glass-card-width`、`--glass-tag-height-ratio`、`--glass-card-pad-x` 等 | `_derived.scss` 中对应同名 SCSS 变量 |
| 圆角层级 | 外层容器与标准控件 `--glass-radius`；内部条目 `--glass-item-radius-ratio`（默认 0.7）；微型元素 `--glass-radius-sm`；胶囊/圆形 `--glass-radius-pill` / `50%` | 外层与控件统一基础圆角并按尺寸档位联动；内部条目 = `--glass-radius × $item-radius-ratio` |
| 滚动条 | `--glass-scrollbar-size`（默认 10.5px）；`--glass-scrollbar-thumb` / `-hover` / `-active` | 尺寸 = `$space-md`（跟随空间基数）；滑块颜色 = 当前主题文字色 × `$scrollbar-thumb-*` 不透明度（默认 0.3 / 0.46 / 0.6） |

## 4. 验证

运行两层派生规则的自动化断言脚本：

```bash
pnpm test:tokens
```

它会验证：第一层 `$font-base` 改动按比例传导到字号/边距/控件高度/圆角；第二层 `$font-md`、`$space-lg` 单点修改互不干扰；第一层色板替换同步到语义色；黑白主题背景色 alpha 分别按基础值派生。
