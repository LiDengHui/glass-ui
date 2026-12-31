# GlassMessage 消息提示

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/message` · Storybook：`反馈组件/GlassMessage 消息提示`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassMessage` 组件。

## 实时预览

<ComponentPreview name="message" />

## 基础用法

```vue
import { showMessage } from '@dhlx/glass-ui'

const handle = showMessage({
  message: '保存成功',
  type: 'success',
  duration: 3000,
})
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `message` | `string` | `''` | 消息文案 |
| `type` | `GlassMessageType` | `'info'` | 消息类型 |
| `showClose` | `boolean` | `true` | 是否显示关闭按钮 |
| `duration` | `number` | `3000` | 自动关闭时长（毫秒），0 表示不自动关闭 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `close` | — | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 同目录导出

- `GlassMessage`
- `closeAllMessages`
- `showMessage`
- `closeMessage`
- `messages`
- `resetMessages`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
