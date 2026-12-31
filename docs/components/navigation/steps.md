# GlassSteps 步骤条

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/steps` · Storybook：`导航组件/GlassSteps 步骤条`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSteps` 组件。

## 实时预览

<ComponentPreview name="steps" />

## 基础用法

```vue
<GlassSteps :items="items" :active="1" clickable @change="onStepChange" />

<script setup lang="ts">
const items = [
  { title: '填写信息', description: '输入设备型号与通道' },
  { title: '校验配置', description: '校验参数合法性' },
  { title: '提交完成', description: '写入设备并生效' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `active` | `number` | `0` | 当前激活步骤索引，从 0 开始 |
| `items` | `GlassStepItem[]` | `() => []` | 步骤数据 |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| `clickable` | `boolean` | `false` | 是否允许点击步骤 |
| `status` | `GlassStepsStatus` | `'process'` | 当前激活步骤的状态 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `change` | `index: number` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
