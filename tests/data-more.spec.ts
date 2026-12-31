import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import GlassTable from '../packages/glass-ui/src/components/table/GlassTable.vue'
import GlassTree from '../packages/glass-ui/src/components/tree/GlassTree.vue'
import GlassTreeSelect from '../packages/glass-ui/src/components/tree-select/GlassTreeSelect.vue'
import GlassPagination from '../packages/glass-ui/src/components/pagination/GlassPagination.vue'
import GlassBreadcrumb from '../packages/glass-ui/src/components/breadcrumb/GlassBreadcrumb.vue'
import GlassSteps from '../packages/glass-ui/src/components/steps/GlassSteps.vue'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
})

describe('数据与导航组件增强行为', () => {
  it('Table 支持空态文案、空态插槽、自定义单元格、行点击与排序切换', async () => {
    const empty = track(mountGlass(GlassTable, { columns: [{ prop: 'name', label: '名称' }] }))
    await empty.tick()
    expect(empty.host.querySelector('.gu-table__empty')?.textContent).toBe('暂无数据')

    const emptySlot = track(mountGlass(GlassTable, { columns: [{ prop: 'name', label: '名称' }] }, {
      slots: { empty: () => h('span', { class: 'empty-custom' }, '自定义空态') },
    }))
    await emptySlot.tick()
    expect(emptySlot.host.querySelector('.empty-custom')?.textContent).toBe('自定义空态')

    let rowClick: unknown[] = []
    const sorts: unknown[] = []
    const m = track(mountGlass(GlassTable, {
      columns: [{ prop: 'name', label: '名称', sortable: true }],
      data: [
        { id: 1, name: 'B' },
        { id: 2, name: 'A' },
      ],
      rowKey: 'id',
      onRowClick: (row: Record<string, unknown>, index: number) => { rowClick = [row, index] },
      onSortChange: (payload: unknown) => { sorts.push(payload) },
    }, {
      slots: {
        'cell-name': ({ value }: { value: string }) => h('strong', { class: 'cell-custom' }, `${value}!`),
      },
    }))
    await m.tick()
    expect(m.host.querySelector('.cell-custom')?.textContent).toBe('B!')
    fireClick(m.host.querySelector('.gu-table__row'))
    expect(rowClick[0]).toMatchObject({ name: 'B' })
    expect(rowClick[1]).toBe(0)

    const first = () => m.host.querySelector('.gu-table__td')?.textContent?.trim()
    const sortButton = m.host.querySelector<HTMLButtonElement>('.gu-table__sort')!
    fireClick(sortButton)
    await wait()
    await m.tick()
    expect(first()).toBe('A!')
    expect(sortButton.closest('th')?.getAttribute('aria-sort')).toBe('ascending')
    expect(sorts[0]).toEqual({ prop: 'name', order: 'asc' })

    fireClick(sortButton)
    await wait()
    await m.tick()
    expect(first()).toBe('B!')
    expect(sorts[1]).toEqual({ prop: 'name', order: 'desc' })

    fireClick(sortButton)
    await wait()
    await m.tick()
    expect(first()).toBe('B!')
    expect(sorts[2]).toEqual({ prop: '', order: '' })
    expect(sortButton.closest('th')?.getAttribute('aria-sort')).toBeNull()
  })

  it('Table 支持自定义 childrenKey 与 defaultExpandAll', async () => {
    const m = track(mountGlass(GlassTable, {
      columns: [{ prop: 'name', label: '名称' }],
      rowKey: 'id',
      childrenKey: 'nodes',
      defaultExpandAll: true,
      data: [
        {
          id: 'root',
          name: '根',
          nodes: [
            { id: 'c1', name: '子1' },
            { id: 'c2', name: '子2' },
          ],
        },
      ],
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-table__row').length).toBe(3)
    fireClick(m.host.querySelector('.gu-table__expand'))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-table__row').length).toBe(1)
  })

  it('Tree 支持默认展开、节点插槽、事件、禁用节点与空状态', async () => {
    const data = [
      {
        label: '华东',
        value: 'east',
        children: [
          { label: '上海', value: 'sh' },
          { label: '杭州', value: 'hz' },
        ],
      },
      { label: '华北', value: 'north', disabled: true },
    ]
    const expandEvents: Array<[string, boolean]> = []
    let clicked = ''
    const m = track(mountGlass(GlassTree, {
      data,
      modelValue: '',
      defaultExpandedKeys: ['east'],
      onNodeExpand: (node: { value: string | number }, expanded: boolean) => {
        expandEvents.push([String(node.value), expanded])
      },
      onNodeClick: (node: { value: string | number }) => { clicked = String(node.value) },
    }, {
      slots: {
        node: ({ node }: { node: { label: string } }) => h('span', { class: 'tree-node' }, `[${node.label}]`),
      },
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.tree-node').length).toBe(4)
    expect(m.host.querySelector('.tree-node')?.textContent).toBe('[华东]')
    const toggle = m.host.querySelector<HTMLButtonElement>('.gu-tree__toggle:not(.gu-tree__toggle--placeholder)')!
    fireClick(toggle)
    await m.tick()
    expect(expandEvents[0]).toEqual(['east', false])
    expect(m.host.querySelectorAll('.gu-tree__node').length).toBe(2)
    fireClick(toggle)
    await m.tick()
    expect(expandEvents[1]).toEqual(['east', true])

    const labels = m.host.querySelectorAll<HTMLButtonElement>('.gu-tree__label')
    fireClick(labels[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('sh')
    expect(clicked).toBe('sh')

    const north = Array.from(m.host.querySelectorAll<HTMLButtonElement>('.gu-tree__label'))
      .find((label) => label.textContent?.includes('华北'))!
    fireClick(north)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('sh')

    const empty = track(mountGlass(GlassTree, { data: [], emptyText: '没有节点' }))
    await empty.tick()
    expect(empty.host.querySelector('.gu-tree__empty')?.textContent).toBe('没有节点')
  })

  it('Tree 复选模式跳过禁用节点并支持父节点半选', async () => {
    const m = track(mountGlass(GlassTree, {
      data: [
        {
          label: 'A',
          value: 'a',
          children: [
            { label: 'A1', value: 'a1' },
            { label: 'A2', value: 'a2', disabled: true },
          ],
        },
      ],
      modelValue: [],
      showCheckbox: true,
      defaultExpandAll: true,
    }))
    await m.tick()
    const boxes = m.host.querySelectorAll<HTMLInputElement>('.gu-tree__checkbox')
    expect(boxes[2].disabled).toBe(true)
    boxes[0].click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['a1'])
  })

  it('TreeSelect 支持多选标签移除、清空、占位符、禁用与 visible-change', async () => {
    const data = [
      {
        label: '华东',
        value: 'east',
        children: [
          { label: '上海', value: 'sh' },
          { label: '杭州', value: 'hz' },
        ],
      },
    ]
    const changes: unknown[] = []
    const visibleChanges: boolean[] = []
    let cleared = 0
    const m = track(mountGlass(GlassTreeSelect, {
      data,
      modelValue: ['sh', 'hz'],
      multiple: true,
      clearable: true,
      placeholder: '选择区域',
      onChange: (value: unknown) => { changes.push(value) },
      onClear: () => { cleared += 1 },
      'onVisible-change': (value: boolean) => { visibleChanges.push(value) },
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-tree-select__chip').length).toBe(2)
    fireClick(m.host.querySelector('.gu-tree-select__chip-close'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['hz'])
    expect(changes[0]).toEqual(['hz'])
    fireClick(m.host.querySelector('.gu-tree-select__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual([])
    expect(cleared).toBe(1)

    fireClick(m.host.querySelector('.gu-tree-select__trigger'))
    await wait(40)
    expect(visibleChanges).toContain(true)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wait(40)
    expect(visibleChanges).toContain(false)

    const disabled = track(mountGlass(GlassTreeSelect, { data, modelValue: '', disabled: true, placeholder: '禁用选择' }))
    await disabled.tick()
    const trigger = disabled.host.querySelector<HTMLElement>('.gu-tree-select__trigger')!
    expect(trigger.getAttribute('tabindex')).toBe('-1')
    expect(disabled.host.querySelector('.gu-tree-select__label')?.textContent).toBe('禁用选择')
    fireClick(trigger)
    await wait()
    expect(document.querySelector('.gu-tree-select__panel')).toBeNull()
  })

  it('Pagination 支持省略号跳转、上下页、禁用与单页场景', async () => {
    const changes: number[] = []
    const m = track(mountGlass(GlassPagination, {
      total: 1000,
      pageSize: 10,
      currentPage: 5,
      pagerCount: 7,
      onCurrentChange: (value: number) => { changes.push(value) },
    }, { vModelKey: 'currentPage' }))
    await m.tick()
    expect(m.host.querySelector('.gu-pagination__total')?.textContent).toBe('共 1000 条')
    const more = m.host.querySelectorAll<HTMLButtonElement>('.gu-pagination__btn.is-more')
    expect(more.length).toBe(2)
    fireClick(more[0])
    await wait()
    await m.tick()
    expect(m.props.currentPage).toBe(2)
    expect(changes[0]).toBe(2)

    const buttons = Array.from(m.host.querySelectorAll<HTMLButtonElement>('.gu-pagination__btn'))
    fireClick(buttons[buttons.length - 1])
    await wait()
    await m.tick()
    expect(m.props.currentPage).toBe(3)

    const single = track(mountGlass(GlassPagination, { total: 0 }))
    await single.tick()
    const singleButtons = single.host.querySelectorAll<HTMLButtonElement>('.gu-pagination__btn')
    expect(singleButtons.length).toBe(3)
    expect(singleButtons[0].disabled).toBe(true)
    expect(singleButtons[2].disabled).toBe(true)

    const disabled = track(mountGlass(GlassPagination, { total: 100, disabled: true }))
    await disabled.tick()
    expect(disabled.host.querySelector('.gu-pagination')?.classList.contains('is-disabled')).toBe(true)
  })

  it('Breadcrumb 支持禁用项阻止点击、分隔符与当前页 aria', async () => {
    const events: Array<[string, number]> = []
    const m = track(mountGlass(GlassBreadcrumb, {
      items: [
        { label: '首页', href: '#home' },
        { label: '禁用', disabled: true },
        { label: '当前' },
      ],
      separator: '>',
      onItemClick: (item: { label: string }, index: number) => { events.push([item.label, index]) },
    }))
    await m.tick()
    const items = m.host.querySelectorAll<HTMLElement>('.gu-breadcrumb__item')
    expect(items.length).toBe(3)
    expect(m.host.querySelectorAll('.gu-breadcrumb__separator').length).toBe(2)
    expect(m.host.querySelector('.gu-breadcrumb__separator')?.textContent?.trim()).toBe('>')
    expect(items[2].getAttribute('aria-current')).toBe('page')
    fireClick(items[1])
    expect(events.length).toBe(0)
    fireClick(items[2])
    expect(events[0]).toEqual(['当前', 2])
    fireClick(items[0])
    expect(events[1]).toEqual(['首页', 0])
  })

  it('Steps 支持垂直方向、状态样式、禁用步骤与静态/可点击切换', async () => {
    const changes: number[] = []
    const m = track(mountGlass(GlassSteps, {
      active: 1,
      status: 'error',
      direction: 'vertical',
      clickable: true,
      items: [
        { title: 'A', icon: 'ep:search' },
        { title: 'B' },
        { title: 'C', description: '说明', disabled: true },
      ],
      onChange: (index: number) => { changes.push(index) },
    }))
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-steps')!
    expect(root.classList.contains('is-vertical')).toBe(true)
    const markers = m.host.querySelectorAll<HTMLButtonElement>('.gu-step__marker')
    expect(markers[0].querySelector('.gu-icon')).not.toBeNull()
    expect(m.host.querySelectorAll('.gu-step')[1].classList.contains('is-error')).toBe(true)
    fireClick(markers[2])
    expect(changes.length).toBe(0)
    fireClick(markers[0])
    expect(changes).toEqual([0])

    const staticSteps = track(mountGlass(GlassSteps, {
      active: 0,
      items: [{ title: 'A' }, { title: 'B' }],
    }))
    await staticSteps.tick()
    expect(staticSteps.host.querySelectorAll('button.gu-step__marker').length).toBe(0)
    expect(staticSteps.host.querySelectorAll('span.gu-step__marker').length).toBe(2)
  })
})
