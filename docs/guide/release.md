# 版本发布规范

组件库发布包为 **`@dhlx/glass-ui`**，发布到 npm 公共 registry。版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)，变更记录维护在根目录 [`CHANGELOG.md`](https://github.com/LiDengHui/glass-ui/blob/main/CHANGELOG.md)。

## 1. 版本号规则

- `MAJOR`：不兼容的 API 变更（删除/重命名导出、修改 props 语义、调整 peer 依赖范围等）。
- `MINOR`：向后兼容的新组件、新 props、新能力。
- `PATCH`：向后兼容的 bug 修复、样式修正、文档修正。
- 预发布版本使用 `0.6.1-beta.0`、`0.6.1-rc.0` 形式，并在 CHANGELOG 标注。

当前版本：`0.6.0`。

## 2. 发布入口

发布统一走 **GitHub Actions 线上发布**：推送 `v<version>` 标签触发 `.github/workflows/publish.yml`，依次执行版本解析、发布门禁、npm 发布与 GitHub Release 创建。本地只负责改版本号、跑门禁与打标签，不直接向 npm 发布。

流水线行为：

1. 读取 `packages/glass-ui/package.json` 的版本；标签触发时校验标签名必须等于 `v<version>`。
2. 查询 npm 是否已存在该版本：已存在则跳过安装、门禁与发布，只补建 GitHub Release（用于给历史版本补标签）；不存在则继续。
3. 执行 `pnpm install --frozen-lockfile` 与 `pnpm release:check`。
4. 校验 `NPM_TOKEN` 存在且可用后执行 `pnpm --filter @dhlx/glass-ui publish --access public --no-git-checks`。
5. 标签触发时按 `CHANGELOG.md` 中该版本的条目创建 GitHub Release。

## 3. 发布步骤

1. 确认分支与工作区状态：

   ```bash
   git status
   git switch main
   git pull
   ```

2. 同步修改三处版本信息，三者必须一致（不一致时 `pnpm release:check` 的 `verify-package` 会失败）：
   - `packages/glass-ui/package.json` 的 `version`；
   - `CHANGELOG.md` 顶部新增对应版本条目（Added / Changed / Fixed / Breaking Changes）；
   - 本文件「版本号规则」中的当前版本。

3. 执行本地门禁：

   ```bash
   pnpm release:check
   ```

   该命令依次执行：架构检查、相似代码检查、Token 断言、单元 + SSR 覆盖率、类型检查、库构建与发布包校验。

4. 可选生成 tarball 自检：

   ```bash
   pnpm release:pack
   ```

   产物位于 `release/dhlx-glass-ui-<version>.tgz`。可执行 `tar -tzf release/dhlx-glass-ui-<version>.tgz | head -50` 检查文件清单，确认包含 `dist/index.js`、`dist/index.d.ts`、`dist/style.css`、各组件入口、`src`、`README.md` 与 `LICENSE`。

5. 提交并推送主分支：

   ```bash
   git add packages/glass-ui/package.json CHANGELOG.md docs/guide/release.md
   git commit -m "chore(release): 发布 @dhlx/glass-ui@0.6.0"
   git push origin main
   ```

6. 打标签并推送，触发线上发布：

   ```bash
   git tag v0.6.0
   git push origin v0.6.0
   ```

## 4. npm 认证配置

流水线发布依赖 GitHub 仓库 **Settings → Secrets and variables → Actions** 中的 `NPM_TOKEN`，必须是能发布 `@dhlx` scope 的 npm token（Automation token，或具备 publish 与 bypass-2FA 权限的 granular token）。

本地排障时可检查 npm 登录（仅用于查看与手工应急，常规发布无需本地登录）：

```bash
npm login
npm whoami
```

流水线不可用时的手工应急发布（不改变 `version`、`CHANGELOG.md`、本文件三处一致的要求）：

```bash
pnpm release:publish
```

## 5. 发布后验证

```bash
npm view @dhlx/glass-ui version dist-tags
npm view @dhlx/glass-ui peerDependencies
```

并确认 GitHub 仓库 Releases 页面出现对应 `v<version>` 发布记录。

## 6. Git 标签

- 标签命名与版本号一致，使用 `v<version>`，打在发布提交上。
- 推送 `v*` 标签会触发 `.github/workflows/publish.yml`：npm 上不存在的版本执行发布，已存在的版本自动跳过 npm 发布并补建 GitHub Release。
- 已发布版本可由标签记录补推标签，用于补齐 GitHub 历史；不会重复发布 npm。

## 7. 回滚与撤回

- 发布内容有问题但 API 兼容：修复后发布新的 PATCH 版本。
- 需要提示用户停止使用：`npm deprecate @dhlx/glass-ui@<version> "原因与替代版本"`。
- npm 发布 72 小时内且无下游依赖时可申请 unpublish；超过 72 小时优先 deprecate + 新版本修复。
- 禁止复用已发布版本号，任何修复都递增版本。

## 8. 包配置约定

`packages/glass-ui/package.json` 必须保持：

- `name: "@dhlx/glass-ui"`，`publishConfig.access: "public"`；
- 包含 `repository`、`homepage`、`bugs` 字段，指向 `LiDengHui/glass-ui` 仓库；
- `peerDependencies` 声明 `vue` 与 `@vueuse/core`，不把 Vue 打入产物；
- `exports` 提供 `.`、`./style.css`、`./components/*`、`./src/styles/index.scss`、`./package.json`；
- `files` 包含 `dist`、`src`、`README.md`、`LICENSE`；
- `pnpm release:check` 与 `pnpm release:pack` 均通过。

## 9. 组件说明书与 GitHub Pages

组件说明书使用 **VitePress** 从 `docs/` 构建，静态产物发布到 `gh-pages` 分支：

```bash
pnpm docs:dev       # 本地开发，http://localhost:5173/glass-ui/
pnpm docs:build     # 构建到 docs/.vitepress/dist
pnpm docs:preview   # 本地预览构建产物
pnpm docs:deploy    # 构建并推送到 gh-pages 分支
```

- 站点地址：`https://LiDengHui.github.io/glass-ui/`
- `VITEPRESS_BASE` 默认 `/glass-ui/`，与 GitHub Pages 项目路径一致。
- 推送 `main` 后，`.github/workflows/pages.yml` 会自动构建并更新 `gh-pages` 分支。
- GitHub 仓库首次启用 Pages 时，在 **Settings → Pages** 选择 **Deploy from a branch**，分支选 `gh-pages`、目录选 `/ (root)`。

## 10. 当前状态

发布统一由推送 `v<version>` 标签触发的 GitHub Actions 流水线完成；仓库 Secrets 需配置 `NPM_TOKEN`。本地 npm 登录不再是发布必要条件。
