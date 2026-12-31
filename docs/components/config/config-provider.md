# GlassConfigProvider 全局配置

> 分组：全局配置 · 目录：`packages/glass-ui/src/components/config-provider`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassConfigProvider` 组件。

## 实时预览

<ComponentPreview name="config-provider" />

## 基础用法

```vue
<GlassConfigProvider theme="dark" size="default" color="#409eff" locale="zh-CN">
  <GlassButton type="primary">全局黑玻按钮</GlassButton>
</GlassConfigProvider>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `theme` | `GlassTheme size?: ComponentSize color?: string` | `undefined` | — |
| `locale` | `GlassLocale` | `undefined` | 局部语言覆盖（默认继承外层 ConfigProvider 或全局语言），如 'zh-CN'、'en-US' 或已注册词典的自定义标识 |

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
