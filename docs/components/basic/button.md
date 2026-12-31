# GlassButton 按钮

> 分组：基础组件 · 目录：`packages/glass-ui/src/components/button` · Storybook：`基础组件/GlassButton 按钮`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassButton` 组件。

## 实时预览

<ComponentPreview name="button" />

## 基础用法

```vue
<GlassButton type="primary" @click="onClick">确定按钮</GlassButton>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `GlassType` | `'primary'` | 按钮类型，参考 Element Plus type |
| `icon` | `string` | `undefined` | 左侧图标（Iconify 图标名，例如 ep:search） |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 自定义主题强调色（覆盖 type 颜色） |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `loading` | `boolean` | `false` | 是否加载中 |
| `round` | `boolean` | `false` | 是否圆角胶囊按钮 |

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
