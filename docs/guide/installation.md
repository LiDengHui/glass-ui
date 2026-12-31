# 安装与构建

## 环境要求

| 依赖 | 版本 |
| --- | --- |
| Node.js | 20+（推荐 22） |
| pnpm | 9+（当前工作区使用 pnpm 12 验证） |
| Vue | 精确锁定 `3.6.0-rc.21` |
| Vite | 7.x |
| Sass | 1.x（仅使用 `@use` / `@forward`） |
| Storybook | 11.x（CSF Factories） |

组件库以 `vue@3.6.0-rc.21` 为基线，第三方依赖若声明 `vue: "3.x"` 或 `>=x.y.z` 的 peer 会因预发布号被拒绝，新增依赖前先执行 `pnpm peers check`。

## 仓库内运行

```bash
pnpm install
pnpm dev             # 演示站（Vite）
pnpm dev:theme       # 独立主题定制器（端口 6007）
pnpm storybook       # Storybook 组件文档（http://localhost:6006）
pnpm test            # 客户端单测 + 纯 Node SSR 测试
pnpm test:client     # 仅客户端测试
pnpm test:ssr        # 仅 SSR 测试
pnpm test:coverage   # 单元测试 + 覆盖率门禁 + SSR
pnpm test:e2e        # Playwright 真实浏览器 E2E（复用/启动 6006 Storybook）
pnpm docs:dev        # VitePress 组件说明书本地开发（/glass-ui/）
pnpm docs:build      # 构建组件说明书站点
pnpm docs:deploy     # 构建并发布组件说明书到 gh-pages
pnpm test:all        # 单元 + SSR + E2E 全量
pnpm check:arch      # 架构红线检查
pnpm test:tokens     # 两层 SCSS Token 断言
pnpm build           # 构建演示站 SPA
pnpm build:theme     # 构建独立主题定制器
pnpm build-storybook # 构建 Storybook 静态站
pnpm build:lib       # 构建组件库 ESM 模块 + .d.ts + style.css
pnpm docs:gen        # 重新生成 docs/components 组件文档
pnpm icons:gen       # 从 @iconify-json/ep 重新生成图标数据
```

## 构建组件库

```bash
pnpm build:lib
```

产物输出到 `packages/glass-ui/dist`：

```
packages/glass-ui/dist/
├─ index.js                 # 全量入口（ESM，按模块拆分）
├─ index.d.ts               # 类型声明
├─ style.css                # 全局 Token 与全部组件样式
├─ components/
│  └─ button/index.js       # 按组件入口（按需使用）
├─ composables/             # useGlassModel / useGlassConfig / useFormItem ...
├─ i18n/                    # 中英词典与动态加载器
└─ utils/                   # 路径读取、浮层定位工具
```

组件库 `package.json` 的 `exports` 已暴露：

- `@dhlx/glass-ui`：全量 ESM 入口（支持 tree-shaking）
- `@dhlx/glass-ui/components/<目录>`：按组件入口，例如 `@dhlx/glass-ui/components/button`
- `@dhlx/glass-ui/style.css`：全局样式（Token、材质 mixin 编译结果与组件样式）
- `@dhlx/glass-ui/src/styles/index.scss`：SCSS 源码入口（供 `@use ... with (...)` 编译期定制）

## 作为依赖安装

发布到私有 registry 后按常规安装：

```bash
pnpm add @dhlx/glass-ui
pnpm add -D vue@3.6.0-rc.21 @vueuse/core
```

本地联调可在业务项目中通过 `file:` 指向构建后的包目录：

```json
{
  "dependencies": {
    "glass-ui": "file:../glass-ui/packages/glass-ui"
  }
}
```

业务方为 VDOM 应用（`createApp`）时，引入 Vapor 组件（Button / Tag / Switch）前需要安装 `vaporInteropPlugin`，详见 [快速开始](./quickstart.md)。
