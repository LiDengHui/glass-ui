import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassTable from './GlassTable.vue'
import GlassTag from '../tag/GlassTag.vue'
import ModelDemo from '../../storybook/ModelDemo.vue'
import type { GlassTableColumn } from './types'

const columns: GlassTableColumn[] = [
  { prop: 'name', label: '设备名称', sortable: true },
  { prop: 'model', label: '型号' },
  { prop: 'channel', label: '通道', align: 'center' },
  { prop: 'status', label: '状态', align: 'right' },
]

const data = [
  { id: 1, name: '配网终端 A', model: 'GLASS-UI-01', channel: '双通道', status: '在线' },
  { id: 2, name: '配网终端 B', model: 'GLASS-UI-02', channel: '单通道', status: '离线' },
  { id: 3, name: '配网终端 C', model: 'GLASS-UI-03', channel: '双通道', status: '在线' },
]

const treeColumns: GlassTableColumn[] = [
  { prop: 'name', label: '区域 / 设备', sortable: true },
  { prop: 'model', label: '型号' },
  { prop: 'status', label: '状态', align: 'right' },
]

const treeData = [
  {
    id: 'east',
    name: '华东区域',
    model: '—',
    status: '2 台在线',
    children: [
      { id: 'sh', name: '上海配网终端 A', model: 'GLASS-UI-01', status: '在线' },
      { id: 'hz', name: '杭州配网终端 B', model: 'GLASS-UI-02', status: '离线' },
    ],
  },
  {
    id: 'north',
    name: '华北区域',
    model: '—',
    status: '1 台在线',
    children: [
      { id: 'bj', name: '北京配网终端 C', model: 'GLASS-UI-03', status: '在线' },
    ],
  },
]

const meta = preview.meta({
  title: '数据展示/GlassTable 表格',
  component: GlassTable,
  tags: ['autodocs'],
  args: {
    data,
    columns,
    rowKey: 'id',
    childrenKey: 'children',
    defaultExpandAll: false,
    selection: false,
    selectedKeys: [],
    stripe: false,
    border: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => () => h('div', { style: 'width:620px;max-width:100%;' }, [h(GlassTable, args)]),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;flex-direction:column;gap:18px;width:620px;max-width:100%;' }, [
      h(GlassTable, { data, columns, rowKey: 'id', size: 'small' }),
      h(GlassTable, { data, columns, rowKey: 'id', size: 'default' }),
      h(GlassTable, { data, columns, rowKey: 'id', size: 'large' }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light', stripe: true },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(255,255,255,0.2);width:640px;max-width:100%;' }, [
    h(GlassTable, args),
  ]),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark', border: true, stripe: true },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);width:640px;max-width:100%;' }, [
    h(GlassTable, args),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark', data },
  render: (args) => () => h('div', { style: 'padding:14px;border-radius:10px;background:rgba(12,17,30,0.5);width:640px;max-width:100%;' }, [
    h(GlassTable, args, {
      'cell-status': ({ value }: { value: string }) =>
        h(GlassTag, { type: value === '在线' ? 'success' : 'info', size: 'small', round: true }, { default: () => value }),
    }),
  ]),
})

export const Sortable = meta.story({
  render: () => {
    const order = ref('')
    return () => h('div', { style: 'width:620px;max-width:100%;display:flex;flex-direction:column;gap:10px;' }, [
      h(GlassTable, {
        data,
        columns,
        rowKey: 'id',
        stripe: true,
        border: true,
        onSortChange: ({ prop, order: next }: { prop: string; order: string }) => {
          order.value = prop ? `${prop}: ${next || 'none'}` : 'none'
        },
      }),
      h('span', { style: 'font-size:12px;opacity:0.75;' }, `当前排序：${order.value || '无'}`),
    ])
  },
})

export const Selection = meta.story({
  render: () => () =>
    h(ModelDemo, {
      component: GlassTable,
      initial: [1],
      valueKey: 'selectedKeys',
      data,
      columns,
      rowKey: 'id',
      selection: true,
      stripe: true,
    }),
})

export const TreeTable = meta.story({
  render: () => () =>
    h(ModelDemo, {
      component: GlassTable,
      initial: [],
      valueKey: 'selectedKeys',
      data: treeData,
      columns: treeColumns,
      rowKey: 'id',
      childrenKey: 'children',
      defaultExpandAll: true,
      selection: true,
      border: true,
    }),
})
