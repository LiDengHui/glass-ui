# GlassLink 链接

> 分组：基础组件 · 目录：`packages/glass-ui/src/components/link` · Storybook：`基础组件/GlassLink 链接`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassLink` 组件。

## 实时预览

<ComponentPreview name="link" />

## 基础用法

```vue
<GlassLink type="primary" href="#detail" underline>查看详情</GlassLink>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `GlassType` | `'primary'` | 链接类型，参考 Element Plus type |
| `underline` | `boolean` | `true` | 是否显示下划线 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `href` | `string` | `undefined` | 原生链接地址 |
| `target` | `string` | `undefined` | 原生 target |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `click` | `event: MouseEvent` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
