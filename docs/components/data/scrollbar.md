# GlassScrollbar 滚动条

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/scrollbar` · Storybook：`数据展示/GlassScrollbar 滚动条`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassScrollbar` 组件。

## 实时预览

<ComponentPreview name="scrollbar" />

## 基础用法

```vue
<GlassScrollbar height="240" @scroll="onScroll">
  <p v-for="i in 20" :key="i">设备记录 {{ i }}</p>
</GlassScrollbar>
<!-- 悬停显示、横向滚动与自定义滑块的用法 -->
<GlassScrollbar :height="200" visibility="hover" :min-thumb-size="36">
  <div style="width: 640px">横向可滚动内容</div>
</GlassScrollbar>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `height` | `string \| number` | `undefined` | 滚动容器高度（数字按 px 处理），省略时撑满父容器 |
| `maxHeight` | `string \| number` | `undefined` | 滚动容器最大高度（数字按 px 处理） |
| `visibility` | `GlassScrollbarVisibility` | `'always'` | 滚动条显示时机：always 常显 / hover 悬停显示 / scroll 滚动时显示 |
| `minThumbSize` | `number` | `28` | 滑块最小尺寸（垂直为高度、水平为宽度，单位 px） |
| `focusable` | `boolean` | `true` | 内容区是否可键盘聚焦以支持方向键滚动 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `scroll` | `payload: GlassScrollbarScrollPayload` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
