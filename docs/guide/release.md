# 版本发布规范

组件库发布包为 **`@dhlx/glass-ui`**，发布到 npm 公共 registry。版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)，变更记录维护在根目录 [`CHANGELOG.md`](https://github.com/LiDengHui/glass-ui/blob/main/CHANGELOG.md)。

## 1. 版本号规则

- `MAJOR`：不兼容的 API 变更（删除/重命名导出、修改 props 语义、调整 peer 依赖范围等）。
- `MINOR`：向后兼容的新组件、新 props、新能力。
- `PATCH`：向后兼容的 bug 修复、样式修正、文档修正。
- 预发布版本使用 `0.2.0-beta.0`、`0.2.0-rc.0` 形式，并在 CHANGELOG 标注。

当前版本：`0.1.0`。

## 2. 发布前检查

1. 确认当前分支与工作区状态：

   ```bash
   git status
   git switch main
   git pull
   ```

2. 更新版本号与 CHANGELOG：
   - 修改 `packages/glass-ui/package.json` 的 `version`；
   - 在 `CHANGELOG.md` 增加对应版本条目（Added / Changed / Fixed / Breaking Changes）。

3. 执行完整发布门禁：

   ```bash
   pnpm release:check
   ```

   该命令依次执行：架构检查、相似代码检查、Token 断言、单元 + SSR 覆盖率、类型检查、库构建与发布包校验。

4. 生成并检查 tarball：

   ```bash
   pnpm release:pack
   ```

   产物位于 `release/dhlx-glass-ui-<version>.tgz`。可执行 `tar -tzf release/dhlx-glass-ui-<version>.tgz | head -50` 检查文件清单，确认包含 `dist/index.js`、`dist/index.d.ts`、`dist/style.css`、各组件入口、`src`、`README.md` 与 `LICENSE`。

## 3. npm 登录与发布

首次发布或登录过期时：

```bash
npm login
npm whoami
```

确认登录账号拥有 `@dhlx` scope（或由组织管理员授权）后发布：

```bash
pnpm release:publish
```

等价于执行 `pnpm release:check` 后：

```bash
pnpm --filter @dhlx/glass-ui publish --access public
```

发布后验证：

```bash
npm view @dhlx/glass-ui version dist.tarball
npm view @dhlx/glass-ui peerDependencies
```

### GitHub Actions 发布流水线

仓库提供 `.github/workflows/publish.yml`，推送 `v<version>` 标签或手动触发 `workflow_dispatch` 时执行：

1. `pnpm install --frozen-lockfile`
2. `pnpm release:check`
3. `pnpm --filter @dhlx/glass-ui publish --access public --no-git-checks`

需在 GitHub 仓库 **Settings → Secrets and variables → Actions** 配置 `NPM_TOKEN`（npm Automation token，或具备 `@dhlx` scope 发布权限的 token）。

## 4. Git 标签

发布成功后打标签并推送：

```bash
git add packages/glass-ui/package.json CHANGELOG.md
git commit -m "chore(release): 发布 @dhlx/glass-ui@0.1.0"
git tag v0.1.0
git push origin main --tags
```

标签命名与版本号一致，使用 `v<version>`。推送 `v*` 标签会触发 `.github/workflows/publish.yml` 发布流水线。

## 5. 回滚与撤回

- 发布内容有问题但 API 兼容：修复后发布新的 PATCH 版本。
- 需要提示用户停止使用：`npm deprecate @dhlx/glass-ui@<version> "原因与替代版本"`。
- npm 发布 72 小时内且无下游依赖时可申请 unpublish；超过 72 小时优先 deprecate + 新版本修复。
- 禁止复用已发布版本号，任何修复都递增版本。

## 6. 包配置约定

`packages/glass-ui/package.json` 必须保持：

- `name: "@dhlx/glass-ui"`，`publishConfig.access: "public"`；
- `peerDependencies` 声明 `vue` 与 `@vueuse/core`，不把 Vue 打入产物；
- `exports` 提供 `.`、`./style.css`、`./components/*`、`./src/styles/index.scss`、`./package.json`；
- `files` 包含 `dist`、`src`、`README.md`、`LICENSE`；
- `pnpm release:check` 与 `pnpm release:pack` 均通过。

## 7. 组件说明书与 GitHub Pages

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

## 8. 当前状态

仓库已完成 npm 发布配置、本地 tarball 校验与 GitHub Actions 发布流水线配置；发布由 `v<version>` 标签触发，需在仓库 Secrets 中配置 `NPM_TOKEN`。
