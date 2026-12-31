# GlassCollapse 折叠面板

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/collapse` · Storybook：`数据展示/GlassCollapse 折叠面板`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassCollapse` 组件。

## 实时预览

<ComponentPreview name="collapse" />

## 基础用法

```vue
<GlassCollapse v-model="active" :items="items" accordion />

<script setup lang="ts">
import { ref } from 'vue'
const active = ref(['1'])
const items = [
  { name: '1', title: '基础说明', content: '面板内容' },
  { name: '2', title: '高级说明', content: '面板内容' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `Array<string \| number>` | `() => []` | 当前展开的面板 name 数组（支持 v-model） |
| `items` | `GlassCollapseItem[]` | `() => []` | 折叠面板数据 |
| `accordion` | `boolean` | `false` | 是否手风琴模式（同时只展开一个） |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: Array<string \| number>] change: [value: Array<string \| number>` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `\`item-${item.name}\`` | 具名插槽 ``item-${item.name}`` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
