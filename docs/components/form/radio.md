# GlassRadio 单选框

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/radio` · Storybook：`表单组件/GlassRadio 单选框`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassRadio` 组件。

## 实时预览

<ComponentPreview name="radio" />

## 基础用法

```vue
<GlassRadioGroup v-model="selected" direction="horizontal">
  <GlassRadio value="a" label="选项 A" />
  <GlassRadio value="b" label="选项 B" />
</GlassRadioGroup>
```

## API

### Props

#### GlassRadioProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `GlassRadioValue` | `''` | 独立使用时的绑定值（支持 v-model） |
| `value` | `GlassRadioValue` | `true` | 在 RadioGroup 中的选项值 |
| `label` | `string` | `''` | 标签文案 |
| `name` | `string` | `undefined` | 原生 name |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 变化时是否触发 FormItem 校验 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

#### GlassRadioGroupProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `GlassRadioValue` | — | 选中值（支持 v-model） |
| `disabled` | `boolean` | — | 统一禁用 |
| `direction` | `'horizontal' \| 'vertical'` | — | 排列方向 |
| `name` | `string` | — | 原生 radio name |
| `size` | `ComponentSize` | — | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | — | 毛玻璃风格：light / dark |
| `color` | `string` | — | 自定义强调色 |

### Events

#### GlassRadioEmits

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassRadioValue] change: [value: GlassRadioValue` | — |

#### GlassRadioGroupEmits

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassRadioValue] change: [value: GlassRadioValue` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 同目录导出

- `GlassRadio`
- `GlassRadioGroup`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
