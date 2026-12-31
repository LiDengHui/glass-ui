# GlassProgress 进度条

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/progress` · Storybook：`数据展示/GlassProgress 进度条`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassProgress` 组件。

## 实时预览

<ComponentPreview name="progress" />

## 基础用法

```vue
<GlassProgress :percentage="62" status="success" />
<GlassProgress :percentage="62" type="circle" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `percentage` | `number` | `0` | 百分比 0 - 100 |
| `type` | `'line' \| 'circle'` | `'line'` | 进度条类型 |
| `status` | `GlassProgressStatus` | `undefined` | 进度状态颜色 |
| `showText` | `boolean` | `true` | 是否显示百分比文字 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义进度颜色 |

### Events

暂无事件。

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
