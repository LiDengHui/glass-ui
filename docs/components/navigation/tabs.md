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

## 动态增删标签页

```vue
<GlassTabs
  v-model="active"
  v-model:items="items"
  closable
  addable
  :create-tab="(index) => ({ label: `标签页 ${index}`, name: `tab-${index}` })"
/>

<script setup lang="ts">
import { ref } from 'vue'
const active = ref('device')
const items = ref([
  { label: '设备', name: 'device' },
  { label: '通道', name: 'channel', closable: false },
])
</script>
```

- `type` 支持三种样式：`pill` 胶囊（默认）、`line` 下划线、`card` 卡片。
- `closable` 显示关闭按钮，单个标签可用 `closable: false` 关闭该能力。
- `addable` 在列表末尾显示新增按钮；未传 `create-tab` 时自动生成「标签页 N」。
- 使用 `#add="{ add }"` 插槽可自定义新增按钮内容或触发逻辑。

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 当前激活的标签 name（支持 v-model） |
| `items` | `GlassTabItem[]` | `() => []` | 标签页数据（支持 v-model:items） |
| `type` | `'pill' \| 'line' \| 'card'` | `'pill'` | 标签样式：胶囊 / 下划线 / 卡片 |
| `closable` | `boolean` | `false` | 是否显示关闭按钮 |
| `addable` | `boolean` | `false` | 是否显示新增标签按钮 |
| `createTab` | `(index: number) => GlassTabItem` | `undefined` | 自定义新增标签内容 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 激活标签强调颜色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `name: string` | 激活标签变化 |
| `update:items` | `items: GlassTabItem[]` | 标签列表变化 |
| `tabChange` | `name: string` | 切换激活标签 |
| `tabAdd` | `item: GlassTabItem` | 新增标签后触发 |
| `tabRemove` | `item: GlassTabItem` | 关闭标签后触发 |

### Slots

| 插槽 | 作用域参数 | 说明 |
| --- | --- | --- |
| `add` | `{ add, items }` | 自定义新增标签按钮内容，`add` 为默认新增逻辑 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
