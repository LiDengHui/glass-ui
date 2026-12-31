# 提交规范

仓库使用 **Conventional Commits** 约定，并通过 Git 钩子自动拦截不合规提交。

## 1. 提交信息格式

```text
<type>(<scope>): <subject>

<body>

<footer>
```

- `type`：必填，见下表。
- `scope`：可选，小写，表示影响的模块或组件，例如 `button`、`theme-customizer`、`docs`、`release`。
- `subject`：必填，一句话说明本次改动，中文或英文均可，首行不超过 100 个字符。
- `body`：可选，说明改动原因、方案取舍与影响范围。
- `footer`：可选，关联 issue 或声明破坏性变更，例如 `BREAKING CHANGE: ...`。

## 2. type 取值

| type | 用途 |
| --- | --- |
| `feat` | 新功能、新组件、新能力 |
| `fix` | 修复 bug、回归或错误行为 |
| `docs` | 仅文档改动 |
| `style` | 不影响行为的格式、样式排版调整 |
| `refactor` | 不改变外部行为的重构 |
| `perf` | 性能优化 |
| `test` | 测试用例、测试工具调整 |
| `build` | 构建配置、依赖、打包调整 |
| `ci` | CI 配置、流水线脚本 |
| `chore` | 其他维护性改动 |
| `revert` | 回滚既有提交 |

## 3. 示例

```text
feat(button): 增加图标按钮加载态
fix(dialog): 修复 ESC 关闭时未判断顶层弹窗
docs(guide): 补充 npm 发布流程
refactor(theme-customizer): 将配置面板收进 Drawer
test(calendar): 补充月份切换与日期选择用例
chore(release): 发布 @dhlx/glass-ui@0.1.0
```

破坏性变更：

```text
feat(select)!: 调整 modelValue 空值类型

BREAKING CHANGE: 清空选择时不再写入空字符串，改为保持原值类型。
```

## 4. 提交拦截

仓库通过 `.githooks/` 与 `core.hooksPath` 启用两个钩子：

- `commit-msg`：调用 `scripts/verify-commit-msg.mjs` 校验提交信息格式；`Merge`、`Revert`、`fixup!`、`squash!` 提交放行。
- `pre-commit`：调用 `scripts/pre-commit.mjs` 执行代码门禁：
  - `node scripts/check-architecture.mjs`
  - `node scripts/check-duplicates.mjs`
  - `node scripts/verify-tokens.mjs`
  - `pnpm exec vue-tsc --noEmit`
  - `pnpm test`（单元 + SSR）
  - 仅文档/配置改动时自动跳过代码门禁。

首次克隆后执行 `pnpm install` 会自动安装钩子；也可手动执行：

```bash
pnpm hooks:install
```

仅在紧急情况下使用 `git commit --no-verify` 绕过钩子，并在提交说明或 PR 中注明原因。

## 5. 分支命名

- 功能：`feat/<用户名>/<功能描述>`，例如 `feat/lidenghui/carousel-autoplay`
- 修复：`fix/<用户名>/<问题描述>`
- 其他：`chore/`、`docs/`、`refactor/` 等前缀同理
- 版本化目录（目录名匹配 `.*-v\d+$`）在描述前加版本前缀，例如 `feat/lidenghui/v1-login-fix`

提交前保持工作区干净，一次提交只包含一个主题；行为变更与无关重构分开提交。
