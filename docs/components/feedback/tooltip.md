# GlassTooltip 文字提示

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/tooltip` · Storybook：`反馈组件/GlassTooltip 文字提示`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTooltip` 组件。

## 实时预览

<ComponentPreview name="tooltip" />

## 基础用法

```vue
<GlassTooltip content="这是一条毛玻璃提示" placement="top">
  <GlassButton type="info">悬停查看提示</GlassButton>
</GlassTooltip>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string` | `''` | 提示文案 |
| `placement` | `GlassTooltipPlacement` | `'top'` | 弹出位置 |
| `trigger` | `GlassTooltipTrigger` | `'hover'` | 触发方式 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `showDelay` | `number` | `0` | 显示延迟（毫秒） |
| `hideDelay` | `number` | `100` | 隐藏延迟（毫秒） |
| `offset` | `number` | `10` | 与触发元素的间距（px） |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

暂无事件。

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |
| `content` | 具名插槽 `content` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
