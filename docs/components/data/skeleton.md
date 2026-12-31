# GlassSkeleton 骨架屏

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/skeleton` · Storybook：`数据展示/GlassSkeleton 骨架屏`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSkeleton` 组件。

## 实时预览

<ComponentPreview name="skeleton" />

## 基础用法

```vue
<GlassSkeleton :rows="3" avatar title :loading="loading">
  <p>加载完成后的真实内容</p>
</GlassSkeleton>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `rows` | `number` | `3` | 行数 |
| `animated` | `boolean` | `true` | 是否播放微光动画 |
| `avatar` | `boolean` | `false` | 是否显示头像占位 |
| `title` | `boolean` | `false` | 是否显示标题占位 |
| `loading` | `boolean` | `true` | 加载态；false 时渲染默认插槽内容 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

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
