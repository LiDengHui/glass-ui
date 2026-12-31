# GlassPopconfirm 气泡确认框

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/popconfirm` · Storybook：`反馈组件/GlassPopconfirm 气泡确认框`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassPopconfirm` 组件。

## 实时预览

<ComponentPreview name="popconfirm" />

## 基础用法

```vue
<GlassPopconfirm />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 确认框标题 |
| `content` | `string` | `''` | 确认内容 |
| `confirmText` | `string` | `undefined` | 确认按钮文案，默认使用 i18n common.confirm |
| `cancelText` | `string` | `undefined` | 取消按钮文案，默认使用 i18n common.cancel |
| `confirmType` | `GlassType` | `'primary'` | 确认按钮类型 |
| `showCancel` | `boolean` | `true` | 是否显示取消按钮 |
| `trigger` | `GlassPopoverTrigger` | `'click'` | 触发方式 |
| `placement` | `GlassPopoverPlacement` | `'bottom'` | 弹出位置 |
| `width` | `string \| number` | `260` | 浮层宽度（数字按 px 处理） |
| `offset` | `number` | `10` | 与触发元素的间距（px） |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `visible` | `boolean` | `false` | 是否可见（支持 v-model:visible） |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:visible` | `value: boolean] confirm: [] cancel: [] open: [] close: [` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `title` | 具名插槽 `title` |
| `default` | 默认内容 |
| `content` | 具名插槽 `content` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
