# GlassInfiniteScroll 无限滚动

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/infinite-scroll` · Storybook：`数据展示/GlassInfiniteScroll 无限滚动`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassInfiniteScroll` 组件。

## 实时预览

<ComponentPreview name="infinite-scroll" />

## 基础用法

```vue
<GlassInfiniteScroll />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `height` | `string \| number` | `undefined` | 滚动容器高度（数字按 px 处理） |
| `distance` | `number` | `60` | 距离底部多少 px 时触发加载 |
| `disabled` | `boolean` | `false` | 是否禁用加载 |
| `loading` | `boolean` | `false` | 是否正在加载 |
| `finished` | `boolean` | `false` | 是否已加载完毕 |
| `immediate` | `boolean` | `false` | 挂载后若内容不足一屏是否立即触发加载 |
| `loadingText` | `string` | `undefined` | 加载中文案，默认使用 i18n infiniteScroll.loading |
| `finishedText` | `string` | `undefined` | 完成文案，默认使用 i18n infiniteScroll.finished |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `load` | — | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
