# GlassTreeSelect 树形选择

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/tree-select` · Storybook：`表单组件/GlassTreeSelect 树形选择`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassTreeSelect` 组件。

## 实时预览

<ComponentPreview name="tree-select" />

## 基础用法

```vue
<GlassTreeSelect v-model="value" :data="data" clearable placeholder="请选择区域" />
<!-- 多选 -->
<GlassTreeSelect v-model="values" :data="data" multiple clearable placeholder="请选择多个区域" />

<script setup lang="ts">
import { ref } from 'vue'
const value = ref('sh')
const values = ref(['sh', 'hz'])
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
| `modelValue` | `GlassTreeSelectValue` | `''` | 选中值（支持 v-model；multiple 时为数组） |
| `data` | `GlassTreeNode[]` | `() => []` | 树节点数据 |
| `multiple` | `boolean` | `false` | 是否多选（树节点复选框） |
| `placeholder` | `string` | `undefined` | 占位提示 |
| `clearable` | `boolean` | `false` | 是否可清空 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 是否在 change 时触发表单校验 |
| `defaultExpandAll` | `boolean` | `false` | 是否默认展开全部节点 |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassTreeSelectValue] change: [value: GlassTreeSelectValue] clear: [] 'visible-change': [visible: boolean` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
