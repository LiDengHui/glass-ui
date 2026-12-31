# GlassSlider 滑块

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/slider` · Storybook：`表单组件/GlassSlider 滑块`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSlider` 组件。

## 实时预览

<ComponentPreview name="slider" />

## 基础用法

```vue
<GlassSlider v-model="value" :min="0" :max="100" :step="5" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 当前值（支持 v-model） |
| `min` | `number` | `0` | 最小值 |
| `max` | `number` | `100` | 最大值 |
| `step` | `number` | `1` | 步长 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 滑条与滑块强调颜色 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 是否在 change 时触发表单校验 |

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
