# GlassMenu 导航菜单

> 分组：导航组件 · 目录：`packages/glass-ui/src/components/menu` · Storybook：`导航组件/GlassMenu 导航菜单`

支持任意层级嵌套、垂直/水平模式与点击/悬停触发的毛玻璃导航菜单组件。

## 实时预览

<ComponentPreview name="menu" />

## 基础用法

```vue
<GlassMenu
  v-model="selected"
  :items="items"
  :default-open-keys="['devices']"
  @select="onSelect"
/>

<script setup lang="ts">
import { ref } from 'vue'
import type { GlassMenuKey, GlassMenuItem } from '@dhlx/glass-ui'

const selected = ref<GlassMenuKey>('device-list')
const items: GlassMenuItem[] = [
  { key: 'dashboard', label: '工作台', icon: 'ep:grid' },
  {
    key: 'devices',
    label: '设备管理',
    icon: 'ep:box',
    children: [
      { key: 'device-list', label: '设备列表', icon: 'ep:document' },
      {
        key: 'device-group',
        label: '分组配置',
        children: [
          { key: 'group-east', label: '华东分组' },
          { key: 'group-north', label: '华北分组' },
        ],
      },
    ],
  },
  { key: 'firmware', label: '固件升级', icon: 'ep:upload', divided: true },
]

function onSelect(key: GlassMenuKey) {
  selected.value = key
}
</script>
```

## 水平多级菜单

```vue
<GlassMenu
  :items="items"
  mode="horizontal"
  trigger="hover"
  :default-open-keys="['devices']"
/>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `GlassMenuItem[]` | `() => []` | 菜单项数据，支持任意层级 `children` |
| `modelValue` | `GlassMenuKey` | `''` | 当前选中项 key（支持 `v-model`） |
| `openKeys` | `GlassMenuKey[]` | `undefined` | 展开的子菜单 key 列表（支持 `v-model:open-keys`） |
| `defaultOpenKeys` | `GlassMenuKey[]` | `() => []` | 默认展开的子菜单 key 列表（非受控） |
| `mode` | `GlassMenuMode` | `'vertical'` | 排列方向：`vertical` / `horizontal` |
| `trigger` | `GlassMenuTrigger` | `'click'` | 子菜单触发方式：`click` / `hover` |
| `accordion` | `boolean` | `false` | 手风琴模式，同一层级只展开一个子菜单 |
| `disabled` | `boolean` | `false` | 是否整体禁用 |
| `size` | `ComponentSize` | `undefined` | 尺寸：`large` / `default` / `small` |
| `glassTheme` | `GlassTheme` | `undefined` | 毛玻璃风格：`light` / `dark` |
| `color` | `string` | `undefined` | 自定义强调色 |

### Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `update:modelValue` | `value: GlassMenuKey` | 选中项变化时触发 |
| `update:openKeys` | `value: GlassMenuKey[]` | 展开项变化时触发 |
| `select` | `(key: GlassMenuKey, item: GlassMenuItem)` | 点击叶子菜单项时触发 |
| `open-change` | `openKeys: GlassMenuKey[]` | 展开项变化时触发 |

### Slots

| 插槽 | 作用域参数 | 说明 |
| --- | --- | --- |
| `item-suffix` | `{ item, level }` | 在菜单项右侧追加内容，`item` 为当前菜单项，`level` 为当前层级（根级为 0），子菜单递归生效 |

### 通用说明

- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。
- 菜单项支持 `icon`、`disabled`、`divided`、`children`；`children` 非空即视为子菜单。
- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。
- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`、`Horizontal`、`Accordion`、`Interactive`。
