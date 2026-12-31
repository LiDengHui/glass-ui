# GlassSegmented 分段控制器

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/segmented` · Storybook：`导航组件/GlassSegmented 分段控制器`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSegmented` 组件。

## 实时预览

<ComponentPreview name="segmented" />

## 基础用法

```vue
<GlassSegmented v-model="mode" :options="options" block />

<script setup lang="ts">
import { ref } from 'vue'
const mode = ref('day')
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前值（支持 v-model） |
| `options` | `GlassSegmentedOption[]` | `() => []` | 选项列表 |
| `block` | `boolean` | `false` | 是否撑满容器 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: string \| number] change: [value: string \| number` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
