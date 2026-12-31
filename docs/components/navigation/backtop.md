# GlassBacktop 回到顶部

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/backtop` · Storybook：`导航组件/GlassBacktop 回到顶部`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassBacktop` 组件。

## 实时预览

<ComponentPreview name="backtop" />

## 基础用法

```vue
<GlassBacktop :visibility-height="200" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visibilityHeight` | `number` | `200` | 滚动高度达到该值时显示按钮 |
| `right` | `number \| string` | `undefined` | 距右侧距离（数字按 px 处理） |
| `bottom` | `number \| string` | `undefined` | 距底部距离（数字按 px 处理） |
| `target` | `string` | `undefined` | 滚动容器选择器，默认使用 window |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

暂无事件。

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
