# GlassTree 树形控件

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/tree` · Storybook：`数据展示/GlassTree 树形控件`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTree` 组件。

## 实时预览

<ComponentPreview name="tree" />

## 基础用法

```vue
<GlassTree v-model="selected" :data="data" default-expand-all />
<!-- 复选框多选 -->
<GlassTree v-model="checkedKeys" :data="data" show-checkbox default-expand-all />

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('sh')
const checkedKeys = ref(['sh', 'hz'])
const data = [
  { label: '华东区域', value: 'east', children: [{ label: '上海', value: 'sh' }, { label: '杭州', value: 'hz' }] },
  { label: '华北区域', value: 'north', children: [{ label: '北京', value: 'bj' }] },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `GlassTreeNode[]` | `() => []` | 树节点数据 |
| `modelValue` | `GlassTreeValue` | `''` | 选中值（支持 v-model；showCheckbox 时为数组） |
| `showCheckbox` | `boolean` | `false` | 是否显示复选框（多选） |
| `defaultExpandAll` | `boolean` | `false` | 是否默认展开全部节点 |
| `defaultExpandedKeys` | `Array<string \| number>` | `undefined` | 默认展开的节点 value 列表 |
| `expandOnClickNode` | `boolean` | `true` | 点击节点文字时是否展开/收起 |
| `bordered` | `boolean` | `true` | 是否显示玻璃容器边框 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 是否在 change 时触发表单校验 |
| `emptyText` | `string` | `undefined` | 空数据文案，默认走 i18n |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassTreeValue] change: [value: GlassTreeValue] 'node-click': [node: GlassTreeNode, event: MouseEvent] check: [value: Array<string \| number>] 'node-expand': [node: GlassTreeNode, expanded: boolean` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `node` | 具名插槽 `node` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
