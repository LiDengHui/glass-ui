# Changelog

本文件记录 `@dhlx/glass-ui` 的版本变更，格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [0.6.0] - 2027-01-01

### Changed

- 发布流程改为 GitHub Actions 线上发布：推送 `v*` 标签触发门禁、npm 发布与 GitHub Release 创建，npm 上已存在的版本自动跳过发布。
- 补充 `@dhlx/glass-ui` 包元数据：`repository`、`homepage`、`bugs` 字段。
- 发布前校验新增版本一致性检查：`packages/glass-ui/package.json`、`CHANGELOG.md` 与 `docs/guide/release.md` 当前版本必须一致。

## [0.5.0] - 2027-01-01

### Added

- 新增 `GlassScrollbar` 滚动条组件：自定义毛玻璃滚动条，支持 `always` / `hover` / `scroll` 显示时机、垂直与水平双向、拖动滑块、点击轨道跳转、`minThumbSize` 最小滑块尺寸，并暴露 `scrollTo` / `scrollToTop` / `scrollToBottom` / `setScrollTop` / `setScrollLeft` / `update` 方法。
- 文档站与主题定制器预览区补充 `GlassScrollbar` 实时预览。

## [0.4.0] - 2027-01-01

### Added

- 新增 `GlassTextarea` 文本域组件，支持自适应高度、字数统计与清空。
- 新增 `GlassDatePicker` 日期选择器组件，复用内嵌日历面板，支持 `v-model` 日期字符串、清空与禁用日期。
- 新增 `GlassTimePicker` 时间选择器组件，支持时/分（可选秒）选择与「此刻」快捷填充。
- `GlassCalendar` 新增 `disabledDate` 属性，用于禁用不可选日期。
- `GlassIcon` 新增图标注册 API：`createGlassIconMask`、`registerGlassIcons`、`unregisterGlassIcons`、`resolveGlassIcon`，可注册自有图标名。
- `GlassMenu` 新增 `item-suffix` 插槽（作用域 `{ item, level }`），可在菜单项右侧追加内容，子菜单递归生效。
- `GlassInputNumber` 新增 `clearable` 属性，`modelValue` 支持 `null` 空值并新增 `clear` 事件。
- `GlassSlider` 支持 Home / End / PageUp / PageDown / 方向键键盘调节。

### Changed

- 提取表单字段公共样式与选择器状态 composable（`useGlassPicker`），统一输入类组件的外壳与清空按钮样式。
- 文档站补充 `GlassTextarea`、`GlassDatePicker`、`GlassTimePicker` 实时预览与组件文档。

## [0.3.0] - 2027-01-01

### Added

- 新增多级 `GlassMenu` 导航菜单组件，支持垂直/水平模式、点击/悬停触发、手风琴、禁用与任意层级子菜单。
- 主题定制器预览区补充 `GlassMenu` 导航菜单。

## [0.2.0] - 2026-12-31

### Added

- Tabs 支持胶囊、下划线与卡片样式，并支持动态增删标签页。
- Calendar 支持年月快速选择与更紧凑的日历布局。
- 新增液态玻璃滚动条令牌与 `glass-scrollbar` mixin，Select、TreeSelect、Table、InfiniteScroll 与弹层滚动区统一接入。
- `GlassDrawer` 新增 `fullscreen` 属性，支持铺满视口显示。
- 文档站组件页补充多组实时预览示例。

### Changed

- 按 macOS 液态玻璃方向重做步骤条节点状态与配色，统一组件圆角层级与边缘高光。
- 优化单选按钮、进度条与滑块的强调色通透度。
- `GlassDialog` 与 `GlassDrawer` 全屏模式下铺满视口并去除四周缝隙，footer 固定在面板底部。
- 优化主题定制器下拉浮层定位、预览默认尺寸与代码面板滚动条。
- 组件预览跟随文档站与主题定制器的深浅色主题。

### Fixed

- 修复 Breadcrumb 与正文表格受宿主样式影响导致的错位与白底问题。
- 修复 VitePress 与构建插件兼容问题及预览区白色外边框问题。

## [0.1.0] - 2026-12-31

### Added

- 初始化 Glass UI 组件库：48 个组件目录、两层 SCSS Token、亮/暗毛玻璃主题与 i18n。
- 支持全量入口与 `@dhlx/glass-ui/components/<目录>` 按需入口。
- 提供独立主题定制器、Storybook 文档、Vitest 单元测试、SSR 测试与 Playwright E2E。
- 初始化 Git 仓库、提交钩子、提交规范、代码书写规范与 npm 发布流程。
- 新增 GitHub Actions npm 发布流水线，推送 `v*` 标签自动发布 `@dhlx/glass-ui`。
