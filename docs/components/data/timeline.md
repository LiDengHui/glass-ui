# GlassTimeline 时间线

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/timeline` · Storybook：`数据展示/GlassTimeline 时间线`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTimeline` 组件。

## 实时预览

<ComponentPreview name="timeline" />

## 基础用法

```vue
<GlassTimeline />
```

## API

### Props

#### GlassTimelineProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `reverse` | `boolean` | `false` | 是否倒序排列 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

#### GlassTimelineItemProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `timestamp` | `string` | — | 时间戳文案 |
| `hideTimestamp` | `boolean` | — | 是否隐藏时间戳 |
| `placement` | `GlassTimelinePlacement` | — | 时间戳位置 |
| `type` | `GlassType` | — | 节点语义类型 |
| `hollow` | `boolean` | — | 是否空心节点 |
| `nodeSize` | `GlassTimelineNodeSize` | — | 节点尺寸 |
| `icon` | `string` | — | 节点图标（GlassIcon 图标名） |
| `size` | `ComponentSize` | — | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | — | 毛玻璃风格：light / dark |
| `color` | `string` | — | 自定义强调色（同时作为节点颜色） |

### Events

暂无事件。

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 同目录导出

- `GlassTimeline`
- `GlassTimelineItem`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
