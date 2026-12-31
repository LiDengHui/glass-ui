import { defineComponent, h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassMenu from './GlassMenu.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassMenuItem } from './types'

const items: GlassMenuItem[] = [
  {
    key: 'dashboard',
    label: '工作台',
    icon: 'ep:grid',
  },
  {
    key: 'devices',
    label: '设备管理',
    icon: 'ep:box',
    children: [
      { key: 'device-list', label: '设备列表', icon: 'ep:document' },
      {
        key: 'device-group',
        label: '分组配置',
        icon: 'ep:folder',
        children: [
          { key: 'group-east', label: '华东分组' },
          { key: 'group-north', label: '华北分组' },
          { key: 'group-disabled', label: '已归档分组', disabled: true },
        ],
      },
      { key: 'firmware', label: '固件升级', divided: true },
    ],
  },
  {
    key: 'system',
    label: '系统设置',
    icon: 'ep:setting',
    children: [
      { key: 'users', label: '用户与权限', icon: 'ep:user' },
      { key: 'notifications', label: '通知渠道', icon: 'ep:bell' },
      { key: 'locked', label: '高级配置（禁用）', disabled: true },
    ],
  },
  {
    key: 'docs',
    label: '文档中心',
    icon: 'ep:files',
    divided: true,
  },
]

const meta = preview.meta({
  title: '导航组件/GlassMenu 导航菜单',
  component: GlassMenu,
  tags: ['autodocs'],
  args: {
    items,
    modelValue: 'device-list',
    defaultOpenKeys: ['devices', 'device-group'],
    mode: 'vertical',
    trigger: 'click',
    accordion: false,
    disabled: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'width:260px;' }, [
    h(ModelDemo, { component: GlassMenu, initial: args.modelValue, ...args }),
  ]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;' }, [
      h('div', { style: 'width:220px;' }, [
        h(ModelDemo, { component: GlassMenu, initial: 'device-list', items, defaultOpenKeys: ['devices'], size: 'small' }),
      ]),
      h('div', { style: 'width:240px;' }, [
        h(ModelDemo, { component: GlassMenu, initial: 'device-list', items, defaultOpenKeys: ['devices', 'device-group'], size: 'default' }),
      ]),
      h('div', { style: 'width:260px;' }, [
        h(ModelDemo, { component: GlassMenu, initial: 'device-list', items, defaultOpenKeys: ['devices'], size: 'large' }),
      ]),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', defaultOpenKeys: ['devices'] },
  render: (args) => () => h('div', { style: 'width:260px;' }, [
    h(ModelDemo, { component: GlassMenu, initial: args.modelValue, ...args }),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', defaultOpenKeys: ['devices', 'device-group'] },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'width:260px;' }, [h(ModelDemo, { component: GlassMenu, initial: args.modelValue, ...args })]),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', defaultOpenKeys: ['devices'] },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:10px;background:rgba(12,17,30,0.5);display:inline-block;' }, [
    h('div', { style: 'width:260px;' }, [h(ModelDemo, { component: GlassMenu, initial: args.modelValue, ...args })]),
  ]),
})

export const Horizontal = meta.story({
  render: () => () => h('div', { style: 'width:100%;' }, [
    h(ModelDemo, {
      component: GlassMenu,
      initial: 'device-list',
      items,
      mode: 'horizontal',
      trigger: 'hover',
    }),
  ]),
})

export const Accordion = meta.story({
  render: () => () => h('div', { style: 'width:260px;' }, [
    h(ModelDemo, {
      component: GlassMenu,
      initial: 'device-list',
      items,
      accordion: true,
      defaultOpenKeys: ['devices'],
    }),
  ]),
})

const InteractiveMenu = defineComponent({
  setup() {
    const selected = ref<string | number>('device-list')
    return () =>
      h('div', { style: 'display:flex;gap:18px;align-items:flex-start;' }, [
        h('div', { style: 'width:260px;' }, [
          h(GlassMenu, {
            items,
            modelValue: selected.value,
            'onUpdate:modelValue': (value: string | number) => {
              selected.value = value
            },
            defaultOpenKeys: ['devices', 'device-group'],
            onSelect: (key: string | number) => {
              selected.value = key
            },
          }),
        ]),
        h('span', { style: 'font-size:12px;opacity:0.75;' }, `当前选中：${selected.value || '无'}`),
      ])
  },
})

export const Interactive = meta.story({
  render: () => () => h(InteractiveMenu),
})
