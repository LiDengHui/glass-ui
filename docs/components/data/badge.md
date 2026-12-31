# GlassBadge 徽标

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/badge` · Storybook：`数据展示/GlassBadge 徽标`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassBadge` 组件。

## 实时预览

<ComponentPreview name="badge" />

## 基础用法

```vue
<GlassBadge :value="12" type="danger">
  <GlassAvatar>GU</GlassAvatar>
</GlassBadge>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| number` | `undefined` | 徽标内容，数字超过 max 显示为 max+ |
| `max` | `number` | `99` | 数字上限 |
| `isDot` | `boolean` | `false` | 是否只显示圆点 |
| `hidden` | `boolean` | `false` | 是否隐藏徽标 |
| `type` | `GlassType` | `'danger'` | 徽标类型颜色 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义徽标颜色（覆盖 type） |

### Events

暂无事件。

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
