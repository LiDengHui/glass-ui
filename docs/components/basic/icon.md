# GlassIcon 图标

> 分组：基础组件 · 目录：`packages/glass-ui/src/components/icon` · Storybook：`基础组件/GlassIcon 图标`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassIcon` 组件。

## 实时预览

<ComponentPreview name="icon" />

## 基础用法

```vue
<GlassIcon icon="ep:search" />
<GlassIcon icon="ep:loading" spin color="#a855f7" size="large" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icon` | `string` | — | Iconify 图标名（ep 图标集，可写 'ep:close' 或 'close'） |
| `size` | `ComponentSize` | — | 尺寸：large / default / small（按 em 缩放，跟随父级字号） |
| `glassTheme` | `GlassTheme` | — | 毛玻璃风格：light / dark |
| `color` | `string` | — | 图标颜色（默认跟随 currentColor） |
| `spin` | `boolean` | — | 是否旋转（加载态） |

### Events

暂无事件。

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 同目录导出

- `GlassIcon`
- `createGlassIconMask`
- `registerGlassIcons`
- `resolveGlassIcon`
- `unregisterGlassIcons`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
