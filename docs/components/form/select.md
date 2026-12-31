# GlassSelect 选择器

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/select` · Storybook：`表单组件/GlassSelect 选择器`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassSelect` 组件。

## 实时预览

<ComponentPreview name="select" />

## 基础用法

```vue
<GlassSelect v-model="value" :options="options" clearable placeholder="请选择" />
<!-- 多选模式：v-model 绑定数组 -->
<GlassSelect v-model="values" :options="options" multiple clearable placeholder="请选择多个" />

<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
const values = ref([])
const options = [
  { label: '单通道', value: 'single' },
  { label: '双通道', value: 'dual' },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `GlassSelectModelValue` | `''` | 选中值（支持 v-model；multiple 模式下为数组） |
| `options` | `GlassSelectOption[]` | `() => []` | 选项列表 |
| `multiple` | `boolean` | `false` | 是否多选 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 选中高亮颜色 |
| `placeholder` | `string` | `undefined` | 占位提示 |
| `clearable` | `boolean` | `false` | 是否可清空 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `validateEvent` | `boolean` | `true` | 是否在 change 时触发表单校验 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassSelectModelValue] change: [value: GlassSelectModelValue] clear: [] 'visible-change': [visible: boolean` | — |

### Slots

暂无具名或默认插槽说明，详见 Storybook 示例。

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
