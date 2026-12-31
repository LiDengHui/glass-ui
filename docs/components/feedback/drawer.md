# GlassDrawer 抽屉

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/drawer` · Storybook：`反馈组件/GlassDrawer 抽屉`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassDrawer` 组件。

## 实时预览

<ComponentPreview name="drawer" />

## 基础用法

```vue
<GlassDrawer v-model="visible" title="设备详情" side="right" :drawer-size="420">
  抽屉内容
  <template #footer="{ close }">
    <GlassButton @click="close">关闭</GlassButton>
  </template>
</GlassDrawer>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 是否显示抽屉（支持 v-model） |
| `title` | `string` | `undefined` | 抽屉标题 |
| `side` | `GlassDrawerSide` | `'right'` | 弹出方向 |
| `drawerSize` | `string \| number` | `undefined` | 抽屉尺寸：左右方向为宽度，上下方向为高度；数字按 px 处理 |
| `closeOnClickModal` | `boolean` | `true` | 点击遮罩是否关闭 |
| `closeOnPressEscape` | `boolean` | `true` | 按 ESC 是否关闭 |
| `showClose` | `boolean` | `true` | 是否显示关闭按钮 |
| `fullscreen` | `boolean` | `false` | 是否全屏显示（铺满视口、无圆角与边距） |
| `lockScroll` | `boolean` | `true` | 打开时是否锁定页面滚动 |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: boolean] open: [] close: [] closed: [` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `footer` | 具名插槽 `footer` |
| `header` | 具名插槽 `header` |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
