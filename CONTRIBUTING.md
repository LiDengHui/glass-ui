# 参与贡献

- [提交规范](./docs/guide/commit-convention.md)
- [代码书写规范](./docs/guide/code-style.md)
- [版本发布规范](./docs/guide/release.md)
- [架构规则](./ARCHITECTURE.md)
- [测试体系](./docs/guide/testing.md)

## 快速开始

```bash
pnpm install
pnpm hooks:install
pnpm storybook
```

提交前钩子会自动执行架构检查、相似代码检查、Token 断言、类型检查与单元/SSR 测试；提交信息需符合 Conventional Commits。
