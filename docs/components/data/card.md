# GlassCard 卡片

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/card` · Storybook：`数据展示/GlassCard 卡片`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassCard` 组件。

## 实时预览

<ComponentPreview name="card" />

## 基础用法

```vue
<GlassCard header="设备信息">
  <p>型号 GLASS-UI-01 · 双通道</p>
  <template #footer>底部操作区</template>
</GlassCard>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `header` | `string` | `''` | 卡片标题（也可使用 header 插槽） |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small（控制内边距与字号） |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 标题前强调色条颜色 |
| `shadow` | `'always' \| 'hover' \| 'never'` | `'always'` | 阴影显示时机，参考 Element Plus Card shadow |

### Events

暂无事件。

### Slots

| 插槽 | 说明 |
| --- | --- |
| `header` | 具名插槽 `header` |
| `footer` | 具名插槽 `footer` |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
