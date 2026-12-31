# GlassForm 表单

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/form` · Storybook：`表单组件/GlassForm 表单`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassForm` 组件。

## 实时预览

<ComponentPreview name="form" />

## 基础用法

```vue
<GlassForm ref="formRef" :model="model" :rules="rules" label-width="84px">
  <GlassFormItem prop="name" label="设备名称">
    <GlassInput v-model="model.name" clearable />
  </GlassFormItem>
  <GlassFormItem prop="channel" label="通信通道">
    <GlassSelect v-model="model.channel" :options="options" />
  </GlassFormItem>
  <GlassButton @click="submit">提交</GlassButton>
</GlassForm>

<script setup lang="ts">
import { reactive, ref } from 'vue'
const formRef = ref()
const model = reactive({ name: '', channel: '' })
const rules = {
  name: [{ required: true, trigger: 'blur' }, { min: 3, max: 16, trigger: 'blur' }],
  channel: [{ required: true, trigger: 'change' }],
}
const options = [{ label: '单通道', value: 'single' }, { label: '双通道', value: 'dual' }]
async function submit() {
  if (await formRef.value?.validate()) { /* 提交逻辑 */ }
}
</script>
```

## API

### Props

#### GlassFormProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `model` | `Record<string, unknown>` | `() => ({})` | 表单数据对象 |
| `rules` | `Record<string, GlassFormRule[]>` | `() => ({})` | 表单级校验规则（按字段 prop 映射） |
| `labelWidth` | `string` | `undefined` | 标签宽度，如 90px |
| `labelPosition` | `'left' \| 'right' \| 'top'` | `'right'` | 标签位置 |
| `disabled` | `boolean` | `false` | 是否统一禁用子项 |
| `showMessage` | `boolean` | `true` | 是否显示校验错误信息 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

#### GlassFormItemProps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `prop` | `string` | — | 字段路径，支持 a.b[0] |
| `label` | `string` | — | 标签文案 |
| `labelWidth` | `string` | — | 标签宽度，如 90px |
| `required` | `boolean` | — | 是否必填（覆盖规则里的 required 推断） |
| `rules` | `GlassFormRule[]` | — | 字段级校验规则 |
| `error` | `string` | — | 外部传入的错误信息（优先展示） |
| `showMessage` | `boolean` | — | 是否显示校验错误信息 |
| `size` | `ComponentSize` | — | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | — | 毛玻璃风格：light / dark |
| `color` | `string` | — | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `validate` | `prop: string, isValid: boolean, message: string` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 同目录导出

- `GlassForm`
- `GlassFormItem`

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
