# GlassInputNumber 数字输入框

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/input-number` · Storybook：`表单组件/GlassInputNumber 数字输入框`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassInputNumber` 组件。

## 实时预览

<ComponentPreview name="input-number" />

## 基础用法

```vue
<GlassInputNumber v-model="count" :min="0" :max="99" :step="1" clearable />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number \| null` | `null` | 数值（支持 v-model，null 表示空值） |
| `min` | `number` | `undefined` | 最小值 |
| `max` | `number` | `undefined` | 最大值 |
| `step` | `number` | `1` | 步进值 |
| `precision` | `number` | `undefined` | 小数精度 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `controls` | `boolean` | `true` | 是否显示加减按钮 |
| `clearable` | `boolean` | `false` | 是否可清空为空值 |
| `placeholder` | `string` | `''` | 占位提示 |
| `validateEvent` | `boolean` | `true` | 变化时是否触发 FormItem 校验 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: number \| null] change: [value: number \| null] clear: [] focus: [event: FocusEvent] blur: [event: FocusEvent` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
