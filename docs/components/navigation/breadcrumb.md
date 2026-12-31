# GlassBreadcrumb 面包屑

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/breadcrumb` · Storybook：`导航组件/GlassBreadcrumb 面包屑`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassBreadcrumb` 组件。

## 实时预览

<ComponentPreview name="breadcrumb" />

## 基础用法

```vue
<GlassBreadcrumb :items="items" separator="/" />

<script setup lang="ts">
const items = [
  { label: '首页', href: '#home' },
  { label: '设备管理', href: '#devices' },
  { label: '配网终端 A' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `GlassBreadcrumbItem[]` | `() => []` | 面包屑项 |
| `separator` | `string` | `'/'` | 分隔符 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `item-click` | `item: GlassBreadcrumbItem, index: number, event: MouseEvent` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
