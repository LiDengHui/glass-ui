# GlassTable 表格

> 分组：数据展示 · 目录：`packages/glass-ui/src/components/table` · Storybook：`数据展示/GlassTable 表格`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTable` 组件。

## 实时预览

<ComponentPreview name="table" />

## 基础用法

```vue
<GlassTable :data="rows" :columns="columns" stripe border />
<!-- 多选 + 树形表格（Tree Table） -->
<GlassTable
  v-model:selected-keys="selectedKeys"
  :data="treeRows"
  :columns="treeColumns"
  row-key="id"
  children-key="children"
  selection
  default-expand-all
/>

<script setup lang="ts">
const columns = [
  { prop: 'name', label: '设备名称', sortable: true },
  { prop: 'channel', label: '通道', align: 'center' },
]
const rows = [
  { name: '配网终端 A', channel: '双通道' },
  { name: '配网终端 B', channel: '单通道' },
]
const treeColumns = [{ prop: 'name', label: '区域 / 设备' }]
const treeRows = [
  { id: 'east', name: '华东区域', children: [{ id: 'sh', name: '上海' }] },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `Array<Record<string, unknown>>` | `() => []` | 行数据；行内可含 children 树形数据 |
| `columns` | `GlassTableColumn[]` | `() => []` | 列配置 |
| `rowKey` | `string` | `'id'` | 行唯一键字段路径（selection / 树形展开使用） |
| `childrenKey` | `string` | `'children'` | 树形子节点字段名 |
| `defaultExpandAll` | `boolean` | `false` | 是否默认展开全部树形节点 |
| `selection` | `boolean` | `false` | 是否显示多选列 |
| `selectedKeys` | `Array<string \| number>` | `() => []` | 已选行的 key 数组（支持 v-model:selectedKeys） |
| `stripe` | `boolean` | `false` | 是否斑马纹 |
| `border` | `boolean` | `false` | 是否显示纵向边框 |
| `emptyText` | `string` | `undefined` | 空数据文案，默认走 i18n common.empty |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `sort-change` | `payload: GlassTableSortChange] 'update:selectedKeys': [keys: Array<string \| number>] 'selection-change': [rows: Array<Record<string, unknown>>] 'row-click': [row: Record<string, unknown>, index: number, event: MouseEvent` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `\`cell-${column.prop}\`` | 具名插槽 ``cell-${column.prop}`` |
| `empty` | 具名插槽 `empty` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
