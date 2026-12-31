# GlassInput 输入框

> 分组：表单组件 · 目录：`packages/glass-ui/src/components/input` · Storybook：`表单组件/GlassInput 输入框`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassInput` 组件。

## 实时预览

<ComponentPreview name="input" />

## 基础用法

```vue
<GlassInput v-model="value" clearable placeholder="请输入内容" @blur="onBlur" />
<!-- 图标、插槽与组合输入 -->
<GlassInput v-model="value" prefix-icon="ep:search" suffix-icon="ep:setting">
  <template #prepend>指令</template>
  <template #prefix><GlassIcon icon="ep:message" /></template>
  <template #suffix><GlassIcon icon="ep:view" /></template>
  <template #append>查询</template>
</GlassInput>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 绑定值（支持 v-model） |
| `type` | `'text' \| 'password'` | `'text'` | 原生输入类型或密码框 |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light 白色毛玻璃 / dark 黑色毛玻璃 |
| `color` | `string` | `undefined` | 聚焦时的强调颜色 |
| `placeholder` | `string` | `undefined` | 占位提示 |
| `clearable` | `boolean` | `false` | 是否可清空 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `maxlength` | `number` | `undefined` | 最大输入长度 |
| `validateEvent` | `boolean` | `true` | 是否在 change / blur 时触发表单校验 |
| `prefixIcon` | `string` | `undefined` | 前缀图标（Iconify 图标名，例如 ep:search） |
| `suffixIcon` | `string` | `undefined` | 后缀图标（Iconify 图标名，例如 ep:search） |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: string] input: [value: string] change: [value: string] clear: [] focus: [event: FocusEvent] blur: [event: FocusEvent` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `prepend` | 具名插槽 `prepend` |
| `append` | 具名插槽 `append` |
| `prefix` | 具名插槽 `prefix` |
| `suffix` | 具名插槽 `suffix` |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
