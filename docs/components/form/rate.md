# GlassRate 评分

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/rate` · Storybook：`表单组件/GlassRate 评分`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassRate` 组件。

## 实时预览

<ComponentPreview name="rate" />

## 基础用法

```vue
<GlassRate v-model="score" :max="5" allow-half show-score clearable />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 评分值（支持 v-model） |
| `max` | `number` | `5` | 最大星数 |
| `allowHalf` | `boolean` | `false` | 是否允许半星 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 是否在 change 时触发表单校验 |
| `showScore` | `boolean` | `false` | 是否显示当前分值 |
| `clearable` | `boolean` | `false` | 再次点击相同分值是否清空 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: number] change: [value: number` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
