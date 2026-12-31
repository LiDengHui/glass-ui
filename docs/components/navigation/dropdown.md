# GlassDropdown 下拉菜单

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/dropdown` · Storybook：`导航组件/GlassDropdown 下拉菜单`

基于两层 SCSS Token 与黑白双毛玻璃材质的 `GlassDropdown` 组件。

## 实时预览

<ComponentPreview name="dropdown" />

## 基础用法

```vue
<GlassDropdown :items="items" @command="onCommand">
  <GlassButton type="info">更多操作 ▾</GlassButton>
</GlassDropdown>

<script setup lang="ts">
const items = [
  { label: '查看详情', command: 'view' },
  { label: '编辑配置', command: 'edit' },
  { label: '删除设备', command: 'delete', divided: true },
]
</script>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `GlassDropdownItem[]` | `() => []` | 菜单项数据 |
| `trigger` | `GlassDropdownTrigger` | `'click'` | 触发方式 |
| `placement` | `GlassDropdownPlacement` | `'bottom-start'` | 弹出位置 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `visible` | `boolean` | `false` | 是否可见（支持 v-model:visible） |
| `teleportTo` | `string` | `undefined` | Teleport 目标选择器，默认 body |
| `size` | `ComponentSize` | `undefined` | 尺寸：large / default / small |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：light / dark |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:visible` | `value: boolean] command: [command: string \| number] 'visible-change': [value: boolean` | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认内容 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。
