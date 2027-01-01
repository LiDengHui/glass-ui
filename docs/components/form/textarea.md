# GlassTextarea 文本域

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/textarea` · Storybook：`表单组件/GlassTextarea 文本域`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTextarea` 组件。

## 实时预览

<ComponentPreview name="textarea" />

## 基础用法

```vue
<GlassTextarea v-model="text" :rows="4" autosize show-word-limit :maxlength="200" clearable placeholder="请输入备注内容" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 绑定值（支持 v-model） |
| `rows` | `number` | `3` | 文本域行数 |
| `autosize` | `boolean` | `false` | 是否按内容高度自适应（开启后忽略 resize） |
| `maxlength` | `number` | `undefined` | 最大输入长度 |
| `showWordLimit` | `boolean` | `false` | 是否显示字数统计（配合 maxlength 时显示 已输 / 上限） |
| `placeholder` | `string` | `undefined` | 占位提示 |
| `clearable` | `boolean` | `false` | 是否可清空 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `resize` | `GlassTextareaResize` | `'vertical'` | 原生拖拽缩放方向 |
| `validateEvent` | `boolean` | `true` | 是否在 input / blur 时触发表单校验 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: string] input: [value: string] change: [value: string] clear: [] focus: [event: FocusEvent] blur: [event: FocusEvent` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
