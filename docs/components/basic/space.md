# GlassSpace 间距

> 分组：基础组件 · 目录：`packages/glass-ui/src/components/space` · Storybook：`基础组件/GlassSpace 间距`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSpace` 组件。

## 实时预览

<ComponentPreview name="space" />

## 基础用法

```vue
<GlassSpace size="default" wrap justify="between">
  <GlassButton>A</GlassButton>
  <GlassButton>B</GlassButton>
</GlassSpace>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| `wrap` | `boolean` | `false` | 是否自动换行 |
| `justify` | `'start' \| 'center' \| 'end' \| 'between'` | `'start'` | 主轴对齐方式 |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'center'` | 交叉轴对齐方式 |
| `size` | `ComponentSize` | `undefined` | 间距尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 强调色 |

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
