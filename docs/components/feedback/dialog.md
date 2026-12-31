# GlassDialog 对话框

> 分组：反馈组件 · 目录：`packages/glass-ui/src/components/dialog` · Storybook：`反馈组件/GlassDialog 对话框`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassDialog` 组件。

## 实时预览

<ComponentPreview name="dialog" />

## 基础用法

```vue
<GlassButton @click="visible = true">打开弹窗</GlassButton>
<GlassDialog v-model="visible" title="确认操作" :width="480">
  弹窗内容
  <template #footer="{ close }">
    <GlassButton type="info" @click="close">取消</GlassButton>
    <GlassButton @click="close">确定</GlassButton>
  </template>
</GlassDialog>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 是否显示弹窗（支持 v-model） |
| `title` | `string` | `undefined` | 弹窗标题 |
| `width` | `string \| number` | `520` | 弹窗宽度，数字按 px 处理 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 强调颜色（关闭按钮悬停、内边距色点） |
| `closeOnClickModal` | `boolean` | `true` | 点击遮罩是否关闭弹窗，参考 Element Plus close-on-click-modal |
| `closeOnPressEscape` | `boolean` | `true` | 按 ESC 是否关闭弹窗，参考 Element Plus close-on-press-escape |
| `showClose` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `fullscreen` | `boolean` | `false` | 是否全屏显示（铺满视口、无圆角与边距，footer 固定在底部） |
| `lockScroll` | `boolean` | `true` | 打开时是否锁定页面滚动 |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body（预览场景可指向自定义容器） |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: boolean] close: [] closed: [] open: [` | — |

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
