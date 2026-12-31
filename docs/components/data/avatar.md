# GlassAvatar 头像

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/avatar` · Storybook：`数据展示/GlassAvatar 头像`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassAvatar` 组件。

## 实时预览

<ComponentPreview name="avatar" />

## 基础用法

```vue
<GlassAvatar shape="circle" alt="用户头像">GU</GlassAvatar>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | `undefined` | 图片地址 |
| `alt` | `string` | `'avatar'` | 图片替代文本 |
| `shape` | `'circle' \| 'square'` | `'circle'` | 形状 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

暂无事件。

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
