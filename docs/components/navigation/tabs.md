# GlassTabs 标签页

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/tabs` · Storybook：`导航组件/GlassTabs 标签页`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTabs` 组件。

## 实时预览

<ComponentPreview name="tabs" />

## 基础用法

```vue
<GlassTabs v-model="active" :items="items" @tab-change="onTabChange" />

<script setup lang="ts">
import { ref } from 'vue'
const active = ref('device')
const items = [
  { label: '设备', name: 'device' },
  { label: '通道', name: 'channel' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 当前激活的标签 name（支持 v-model） |
| `items` | `GlassTabItem[]` | `() => []` | 标签页数据 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 激活标签强调颜色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `name: string] tabChange: [name: string` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
