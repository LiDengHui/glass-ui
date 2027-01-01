# GlassCalendar 日历

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/calendar` · Storybook：`数据展示/GlassCalendar 日历`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassCalendar` 组件。

## 实时预览

<ComponentPreview name="calendar" />

## 基础用法

```vue
<GlassCalendar />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `Date \| null` | `null` | 当前选中日期（支持 v-model） |
| `firstDayOfWeek` | `GlassCalendarFirstDay` | `1` | 每周起始日，0 为周日，1 为周一 |
| `showToday` | `boolean` | `true` | 是否显示「今天」按钮 |
| `disabledDate` | `(date: Date) => boolean` | `undefined` | 禁用日期判断：返回 true 表示该日期不可选 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: Date] change: [value: Date` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
