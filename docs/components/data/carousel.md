# GlassCarousel 走马灯

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/carousel` · Storybook：`数据展示/GlassCarousel 走马灯`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassCarousel` 组件。

## 实时预览

<ComponentPreview name="carousel" />

## 基础用法

```vue
<GlassCarousel />
```

## API

### Props

#### GlassCarouselProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 当前激活项索引（支持 v-model） |
| `height` | `string` | `undefined` | 轮播区域高度（CSS 长度） |
| `autoplay` | `boolean` | `true` | 是否自动轮播 |
| `interval` | `number` | `3000` | 自动轮播间隔（毫秒） |
| `loop` | `boolean` | `true` | 是否循环播放 |
| `arrow` | `GlassCarouselArrow` | `'hover'` | 箭头显示方式 |
| `indicatorPosition` | `GlassCarouselIndicatorPosition` | `'inside'` | 指示器位置 |
| `pauseOnHover` | `boolean` | `true` | 鼠标悬停时暂停自动轮播 |
| `trigger` | `GlassCarouselTrigger` | `'click'` | 指示器触发方式 |
| `direction` | `GlassCarouselDirection` | `'horizontal'` | 轮播方向 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

#### GlassCarouselItemProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number` | — | 轮播项标识 |
| `label` | `string` | — | 指示器提示文案 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: number] change: [current: number, prev: number` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 同目录导出

- `GlassCarousel`
- `GlassCarouselItem`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
