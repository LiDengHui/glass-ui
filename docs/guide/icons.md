# 图标

Glass UI 的图标体系统一使用 [Iconify Design](https://iconify.design/) 的 **`ep`（Element Plus）图标集**，通过本地离线图标数据渲染，不依赖运行时网络请求。

## GlassIcon 组件

```vue
<GlassIcon icon="ep:search" />
<GlassIcon icon="ep:loading" spin color="#a855f7" size="large" />
```

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `icon` | `string` | Iconify 图标名，默认 `ep` 集，可写 `ep:search` 或省略前缀写 `search` |
| `size` | `'large' \| 'default' \| 'small'` | 按 `em` 缩放（1.25em / 1em / 0.85em），跟随父级字号 |
| `color` | `string` | 图标颜色，默认跟随 `currentColor` |
| `spin` | `boolean` | 旋转动画（加载态） |

实现方式：使用 SVG 作为 CSS `mask-image`，背景色 `currentColor`，因此天然继承文字颜色与主题，SSR、Vue 3.6 Vapor 与 VDOM 环境均可渲染，离线环境也不会请求 Iconify API。

## 内置图标清单

`packages/glass-ui/src/icons/data.ts` 由 `@iconify-json/ep` 生成，当前内置 52 个常用图标：

- 操作：`close`、`circle-close`、`check`、`plus`、`minus`、`search`、`edit`、`delete`、`download`、`upload`、`refresh`、`setting`、`filter`、`copy-document`、`link`、`more`、`more-filled`
- 方向：`arrow-down`、`arrow-up`、`arrow-left`、`arrow-right`、`caret-right`、`caret-bottom`、`caret-top`、`top`、`sort`、`sort-up`、`sort-down`
- 状态：`circle-check`、`circle-check-filled`、`circle-close-filled`、`warning`、`warning-filled`、`info-filled`、`success-filled`、`loading`
- 其他：`view`、`hide`、`box`、`folder`、`folder-opened`、`document`、`star`、`star-filled`、`user`、`bell`、`message`、`calendar`、`picture`、`files`、`menu`、`grid`

## 组件中的使用

- `GlassInput`：`prefixIcon` / `suffixIcon` 属性，清空按钮使用 `ep:circle-close`，密码显隐使用 `ep:view` / `ep:hide`；同时支持 `prepend` / `append` / `prefix` / `suffix` 插槽。
- `GlassButton`：`icon` 属性（Iconify 图标名），加载态使用 CSS 圆环 spinner。
- `GlassSelect`、`GlassTreeSelect`、`GlassDropdown`、`GlassTable`、`GlassTree`、`GlassPagination`、`GlassCollapse`、`GlassSteps`、`GlassAlert`、`GlassMessage`、`GlassNotification`、`GlassDialog`、`GlassDrawer`、`GlassResult`、`GlassEmpty`、`GlassBacktop`、`GlassLoading`、`GlassRate`、`GlassTag`、`GlassFormItem` 等组件的操作图标全部统一为 `GlassIcon`。

## 新增或更新图标

1. 在 `scripts/generate-icons.mjs` 的 `names` 列表中添加 Iconify `ep` 图标名（可在 https://icon-sets.iconify.design/ep/ 查询）。
2. 执行 `pnpm icons:gen` 重新生成 `packages/glass-ui/src/icons/data.ts`。
3. 在组件中使用 `<GlassIcon icon="ep:xxx" />`（Vapor 组件同样可用）。
