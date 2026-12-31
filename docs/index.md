# Glass UI 文档

Glass UI 是一个基于 **Vue `3.6.0-rc.21` + Vite 7 + VueUse + SCSS + Storybook 11** 的黑白毛玻璃组件库，参考 Element Plus 的组件 API 与官网文档组织方式。

- 全量组件统一支持 `size`、`glassTheme`、`color`，并提供 `GlassConfigProvider` 做全局配置。
- 黑白两套毛玻璃材质：28px backdrop 模糊（下拉 35px）、噪点磨砂、流光渐变、四边内高光。
- 颜色、字号、行高、边距、尺寸、圆角、动效全部走两层 SCSS Token（基础层 + 精确层）。
- 内置 `zh-CN` / `en-US` 国际化，英文词典动态分包加载，支持远程词典与局部词条合并。
- 仓库采用 **pnpm workspace monorepo**：`packages/glass-ui` 是可发布的组件库，`apps/theme-customizer` 是独立主题定制器应用，`apps/share` 承载各 app 共享的配置与样式，根目录承载演示站、Storybook、测试、文档与脚本。

## 指南

| 文档 | 说明 |
| --- | --- |
| [安装与构建](./guide/installation.md) | 依赖要求、仓库内命令、构建组件库 |
| [快速开始](./guide/quickstart.md) | 全量引入、按需使用、Vapor 互操作插件 |
| [Monorepo 结构](./guide/monorepo.md) | 工作区目录、脚本与发布产物 |
| [按需使用](./guide/on-demand.md) | 命名导入、按组件路径导入、样式引入 |
| [主题定制](./guide/theming.md) | 两层 SCSS Token 与运行时 CSS 变量 |
| [图标](./guide/icons.md) | Iconify `ep` 图标集与 `GlassIcon`、Input 插槽 |
| [测试体系](./guide/testing.md) | 单元测试、SSR、Playwright E2E、axe 无障碍与覆盖率门禁 |
| [国际化](./guide/i18n.md) | 切换语言、远程词典、ConfigProvider 局部语言 |
| [架构与规则](./guide/architecture.md) | 组件规范、Vapor 规则、门禁命令 |
| [提交规范](./guide/commit-convention.md) | Conventional Commits、Git 钩子与提交拦截 |
| [代码书写规范](./guide/code-style.md) | Vue/TS/SCSS/i18n/测试与代码风格约定 |
| [版本发布规范](./guide/release.md) | Semver、发布检查、npm 发布、标签与回滚 |

## 组件

完整组件列表与 API 文档见 [组件总览](./components/index.md)。

- 基础组件：Button（`icon`）、Divider、Icon（Iconify `ep` 图标集）、Link、Space
- 表单组件：Checkbox、Form、Input（`prepend`/`append`/`prefix`/`suffix` 插槽、`prefixIcon`/`suffixIcon`）、InputNumber、Radio、Rate、Select（支持 `multiple` 多选）、Slider、Switch、TreeSelect（树形选择）
- 数据展示：Avatar、Badge、Calendar、Card、Carousel、Collapse、Empty、Image、InfiniteScroll、Progress、Skeleton、Table（多选行 / 树形表格）、Tag、Timeline、Tree（树形控件）
- 导航组件：Backtop、Breadcrumb、Dropdown、Pagination、Segmented、Steps、Tabs
- 反馈组件：Alert、Dialog、Drawer、Loading、Message、Notification、Popconfirm、Popover、Result、Tooltip
- 全局配置：ConfigProvider

## 资源

- 在线说明书：`https://lidengthui.github.io/glass-ui/`（VitePress，`gh-pages` 分支）
- [项目 README](https://github.com/LiDengHui/glass-ui/blob/main/README.md)：仓库总览与快速命令
- [ARCHITECTURE.md](https://github.com/LiDengHui/glass-ui/blob/main/ARCHITECTURE.md)：架构规则唯一真源
- [TOKENS.md](https://github.com/LiDengHui/glass-ui/blob/main/TOKENS.md)：两层 SCSS Token 参数手册
- [ROADMAP.md](https://github.com/LiDengHui/glass-ui/blob/main/ROADMAP.md)：后续能力规划
- 主题定制器：独立项目 `apps/theme-customizer`，执行 `pnpm dev:theme` 后访问 `http://localhost:6007/`；左侧常驻参数控件与抽屉内 JSON 属性配置双向同步，实时预览全部组件并下载 `glass-theme.css`（见 [主题定制](./guide/theming.md)）
- 测试体系：单元测试（Vitest，118 个）+ SSR（55 个）+ E2E（Playwright，36 个）+ 无障碍审计（axe-core），见 [测试体系](./guide/testing.md)
- Storybook：仓库根目录执行 `pnpm storybook`，地址 `http://localhost:6006/`
- 文档生成：`pnpm docs:gen` 会重新扫描组件 `types.ts` 与 Storybook meta，生成 `docs/components/` 下每个组件的 API 文档与总览。

## 文档约定

- 每篇组件文档独立成文件，按 `docs/components/<分组>/<组件目录>.md` 拆分，避免单文件过大。
- 组件文档中的 Props / Events / Slots 来自源码 `types.ts`、`withDefaults` 与模板插槽的自动提取；修改组件 API 后重新执行 `pnpm docs:gen` 保持同步。
- 指南类文档按主题拆分（安装、快速开始、Monorepo、按需使用、主题、国际化、架构），一篇只讲一个主题。
