# GlassImage 图片

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/image` · Storybook：`数据展示/GlassImage 图片`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassImage` 组件。

## 实时预览

<ComponentPreview name="image" />

## 基础用法

```vue
<GlassImage />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | `''` | 图片地址 |
| `alt` | `string` | `''` | 替代文本 |
| `fit` | `GlassImageFit` | `'fill'` | 图片填充方式 |
| `width` | `string \| number` | `undefined` | 宽度（数字按 px 处理） |
| `height` | `string \| number` | `undefined` | 高度（数字按 px 处理） |
| `lazy` | `boolean` | `false` | 是否开启懒加载 |
| `preview` | `boolean` | `true` | 是否开启点击预览 |
| `previewSrcList` | `string[]` | `() => []` | 预览图片列表，默认使用 src |
| `initialIndex` | `number` | `0` | 初始预览索引 |
| `hideOnClickModal` | `boolean` | `true` | 点击遮罩是否关闭预览 |
| `previewTeleportTo` | `string` | `undefined` | 预览 Teleport 目标，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `load` | `event: Event] error: [event: Event] previewOpen: [index: number] previewClose: [` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `error` | 具名插槽 `error` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
