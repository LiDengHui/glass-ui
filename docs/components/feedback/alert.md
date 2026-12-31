# GlassAlert 警告

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/alert` · Storybook：`反馈组件/GlassAlert 警告`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassAlert` 组件。

## 实时预览

<ComponentPreview name="alert" />

## 基础用法

```vue
<GlassAlert type="warning" title="配置提示" description="请先选择通信通道" closable @close="onClose" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `undefined` | 是否显示（支持 v-model 控制显隐或外部重新打开；默认显示） |
| `title` | `string` | `undefined` | 标题 |
| `description` | `string` | `''` | 辅助描述文本 |
| `type` | `GlassAlertType` | `'info'` | 警告类型，参考 Element Plus Alert type |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 自定义主题颜色（覆盖 type 颜色） |
| `closable` | `boolean` | `true` | 是否可关闭 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: boolean] close: [event: MouseEvent` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
