import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, reactive, ref, vaporInteropPlugin } from 'vue'
import GlassCheckbox from '../packages/glass-ui/src/components/checkbox/GlassCheckbox.vue'
import GlassCheckboxGroup from '../packages/glass-ui/src/components/checkbox/GlassCheckboxGroup.vue'
import GlassRadio from '../packages/glass-ui/src/components/radio/GlassRadio.vue'
import GlassRadioGroup from '../packages/glass-ui/src/components/radio/GlassRadioGroup.vue'
import GlassInput from '../packages/glass-ui/src/components/input/GlassInput.vue'
import GlassInputNumber from '../packages/glass-ui/src/components/input-number/GlassInputNumber.vue'
import GlassForm from '../packages/glass-ui/src/components/form/GlassForm.vue'
import GlassFormItem from '../packages/glass-ui/src/components/form/GlassFormItem.vue'
import GlassCollapse from '../packages/glass-ui/src/components/collapse/GlassCollapse.vue'
import GlassSegmented from '../packages/glass-ui/src/components/segmented/GlassSegmented.vue'
import GlassTable from '../packages/glass-ui/src/components/table/GlassTable.vue'
import GlassSelect from '../packages/glass-ui/src/components/select/GlassSelect.vue'
import GlassTree from '../packages/glass-ui/src/components/tree/GlassTree.vue'
import GlassTreeSelect from '../packages/glass-ui/src/components/tree-select/GlassTreeSelect.vue'
import GlassIcon from '../packages/glass-ui/src/components/icon/GlassIcon.vue'
import GlassPagination from '../packages/glass-ui/src/components/pagination/GlassPagination.vue'
import GlassBreadcrumb from '../packages/glass-ui/src/components/breadcrumb/GlassBreadcrumb.vue'
import GlassSteps from '../packages/glass-ui/src/components/steps/GlassSteps.vue'
import GlassDrawer from '../packages/glass-ui/src/components/drawer/GlassDrawer.vue'
import GlassTooltip from '../packages/glass-ui/src/components/tooltip/GlassTooltip.vue'
import GlassPopover from '../packages/glass-ui/src/components/popover/GlassPopover.vue'
import GlassDropdown from '../packages/glass-ui/src/components/dropdown/GlassDropdown.vue'
import { showMessage, closeAllMessages, resetMessages } from '../packages/glass-ui/src/components/message'
import { showNotification, closeAllNotifications, resetNotifications } from '../packages/glass-ui/src/components/notification'
import type { GlassFormExpose, GlassFormRule } from '../packages/glass-ui/src/components/form'
import { mountGlass, fireClick, type MountedGlass } from './utils/mount'

const cleanups: Array<() => void> = []
function track(m: MountedGlass) {
  cleanups.push(m.unmount)
  return m
}
const wait = (ms = 20) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  while (cleanups.length) cleanups.pop()!()
  resetMessages()
  resetNotifications()
  closeAllMessages()
  closeAllNotifications()
  document.body.style.overflow = ''
})

describe('新组件：表单联动', () => {
  it('CheckboxGroup 勾选与取消同步数组值', async () => {
    const m = track(mountGlass(GlassCheckboxGroup, { modelValue: ['a'] }, {
      slots: {
        default: () => [
          h(GlassCheckbox, { value: 'a', label: 'A' }),
          h(GlassCheckbox, { value: 'b', label: 'B' }),
        ],
      },
    }))
    await m.tick()
    const inputs = m.host.querySelectorAll<HTMLInputElement>('.gu-checkbox__input')
    inputs[1].click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['a', 'b'])
    inputs[0].click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['b'])
  })

  it('RadioGroup 切换选中值', async () => {
    const m = track(mountGlass(GlassRadioGroup, { modelValue: 'a' }, {
      slots: {
        default: () => [
          h(GlassRadio, { value: 'a', label: 'A' }),
          h(GlassRadio, { value: 'b', label: 'B' }),
        ],
      },
    }))
    await m.tick()
    const inputs = m.host.querySelectorAll<HTMLInputElement>('.gu-radio__input')
    inputs[1].click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('b')
  })

  it('InputNumber 步进按钮计算并限制最大最小值', async () => {
    const m = track(mountGlass(GlassInputNumber, { modelValue: 5, min: 0, max: 10, step: 2 }))
    await m.tick()
    const buttons = m.host.querySelectorAll<HTMLButtonElement>('.gu-input-number__btn')
    fireClick(buttons[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(7)
    fireClick(buttons[1])
    await wait()
    await m.tick()
    fireClick(buttons[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(10)
    expect(buttons[1].disabled).toBe(true)
  })

  it('Form 支持必填/长度/字段规则校验与 resetFields，Input blur 自动触发校验', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const model = reactive<{ name: string }>({ name: '' })
    const rules: Record<string, GlassFormRule[]> = {
      name: [{ required: true }, { min: 3, message: '至少3个字符' }],
    }
    const formRef = ref<GlassFormExpose | null>(null)
    const app = createApp({
      setup() {
        return () =>
          h(GlassForm, { ref: (el: unknown) => { formRef.value = el as GlassFormExpose | null }, model, rules }, {
            default: () =>
              h(GlassFormItem, { prop: 'name', label: '名称', rules: [{ max: 5, message: '最多5个字符' }] }, {
                default: () =>
                  h(GlassInput, {
                    modelValue: model.name,
                    'onUpdate:modelValue': (v: string) => { model.name = v },
                  }),
              }),
          })
      },
    })
    app.use(vaporInteropPlugin)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })
    await nextTick()

    expect(await formRef.value!.validate()).toBe(false)
    await nextTick()
    expect(host.querySelector('.gu-form-item__error')?.textContent).toContain('此项为必填项')

    model.name = 'ab'
    expect(await formRef.value!.validate()).toBe(false)
    await nextTick()
    expect(host.querySelector('.gu-form-item__error')?.textContent).toContain('至少3个字符')

    model.name = 'abcdef'
    expect(await formRef.value!.validate()).toBe(false)
    await nextTick()
    expect(host.querySelector('.gu-form-item__error')?.textContent).toContain('最多5个字符')

    model.name = 'abcd'
    expect(await formRef.value!.validate()).toBe(true)
    await nextTick()
    expect(host.querySelector('.gu-form-item__error')).toBeNull()

    model.name = ''
    const input = host.querySelector('input') as HTMLInputElement
    input.dispatchEvent(new FocusEvent('blur', { bubbles: true }))
    await wait()
    await nextTick()
    expect(host.querySelector('.gu-form-item__error')?.textContent).toContain('此项为必填项')

    model.name = 'abcd'
    formRef.value!.resetFields()
    await nextTick()
    expect(model.name).toBe('')
    expect(host.querySelector('.gu-form-item__error')).toBeNull()
  })
})

describe('新组件：交互与数据', () => {
  it('Collapse 手风琴模式只保留一个展开项', async () => {
    const m = track(mountGlass(GlassCollapse, {
      modelValue: ['1'],
      accordion: true,
      items: [
        { name: '1', title: 'A', content: 'a' },
        { name: '2', title: 'B', content: 'b' },
      ],
    }))
    await m.tick()
    const headers = m.host.querySelectorAll<HTMLButtonElement>('.gu-collapse__header')
    fireClick(headers[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['2'])
  })

  it('Segmented 点击选项切换值并发出 change', async () => {
    let changed: string | number | undefined
    const m = track(mountGlass(GlassSegmented, {
      modelValue: 'day',
      options: [
        { label: '日', value: 'day' },
        { label: '周', value: 'week' },
      ],
      onChange: (value: string | number) => { changed = value },
    }))
    await m.tick()
    fireClick(m.host.querySelectorAll<HTMLButtonElement>('.gu-segmented__item')[1])
    await wait()
    await m.tick()
    expect(changed).toBe('week')
    expect(m.props.modelValue).toBe('week')
  })

  it('Table 点击表头排序并发出 sort-change', async () => {
    let sortInfo: { prop: string; order: string } | undefined
    const m = track(mountGlass(GlassTable, {
      columns: [{ prop: 'name', label: '名称', sortable: true }],
      data: [{ name: 'B' }, { name: 'A' }],
      onSortChange: (payload: { prop: string; order: string }) => { sortInfo = payload },
    }))
    await m.tick()
    const firstCell = () => m.host.querySelector('.gu-table__td')?.textContent?.trim()
    expect(firstCell()).toBe('B')
    fireClick(m.host.querySelector('.gu-table__sort'))
    await wait()
    await m.tick()
    expect(firstCell()).toBe('A')
    expect(sortInfo).toEqual({ prop: 'name', order: 'asc' })
  })

  it('Pagination 点击页码更新 currentPage 并发出 current-change', async () => {
    let changed: number | undefined
    const m = track(mountGlass(GlassPagination, {
      total: 50,
      currentPage: 1,
      pageSize: 10,
      onCurrentChange: (value: number) => { changed = value },
    }, { vModelKey: 'currentPage' }))
    await m.tick()
    const pageTwo = Array.from(m.host.querySelectorAll<HTMLButtonElement>('.gu-pagination__btn'))
      .find((btn) => btn.textContent?.trim() === '2')!
    fireClick(pageTwo)
    await wait()
    await m.tick()
    expect(changed).toBe(2)
    expect(m.props.currentPage).toBe(2)
  })

  it('Breadcrumb 点击项发出 item-click，Steps 可点击切换并发出 change', async () => {
    let clickedLabel = ''
    const bread = track(mountGlass(GlassBreadcrumb, {
      items: [{ label: '首页', href: '#home', disabled: true }, { label: '当前页' }],
      onItemClick: (item: { label: string }) => { clickedLabel = item.label },
    }))
    await bread.tick()
    fireClick(bread.host.querySelector('.gu-breadcrumb__item.is-current'))
    expect(clickedLabel).toBe('当前页')

    let stepIndex: number | undefined
    const steps = track(mountGlass(GlassSteps, {
      items: [{ title: 'A' }, { title: 'B' }],
      active: 0,
      clickable: true,
      onChange: (index: number) => { stepIndex = index },
    }))
    await steps.tick()
    fireClick(steps.host.querySelectorAll<HTMLButtonElement>('.gu-step__marker')[1])
    expect(stepIndex).toBe(1)
  })

  it('Drawer 关闭后释放滚动锁', async () => {
    const m = track(mountGlass(GlassDrawer, { modelValue: true, title: '抽屉' }))
    await m.tick()
    await wait(40)
    await m.tick()
    expect(document.querySelector('.gu-drawer')).not.toBeNull()
    expect(document.body.style.overflow).toBe('hidden')
    fireClick(document.querySelector('.gu-drawer__close'))
    await wait(380)
    expect(document.querySelector('.gu-drawer')).toBeNull()
    expect(document.body.style.overflow).not.toBe('hidden')
  })

  it('Tooltip 悬停显示、移出隐藏', async () => {
    const m = track(mountGlass(GlassTooltip, { content: '悬浮提示文本', hideDelay: 0 }, {
      slots: { default: () => h('button', { class: 'tip-trigger' }, 'H') },
    }))
    await m.tick()
    const trigger = m.host.querySelector('.gu-tooltip__trigger')!
    trigger.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')?.textContent).toContain('悬浮提示文本')
    trigger.dispatchEvent(new MouseEvent('mouseleave'))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-tooltip')).toBeNull()
  })

  it('Popover 点击打开、Esc 关闭', async () => {
    const m = track(mountGlass(GlassPopover, { title: '标题', content: '内容', trigger: 'click' }, {
      slots: { default: () => h('button', { class: 'pop-trigger' }, 'open') },
    }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-popover__trigger'))
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-popover')?.textContent).toContain('内容')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-popover')).toBeNull()
  })

  it('Dropdown 点击展开，点击菜单项发出 command 并关闭', async () => {
    let command: string | number | undefined
    const m = track(mountGlass(GlassDropdown, {
      items: [
        { label: '查看', command: 'view' },
        { label: '删除', command: 'delete' },
      ],
      onCommand: (value: string | number) => { command = value },
    }, {
      slots: { default: () => h('button', { class: 'dd-trigger' }, '菜单') },
    }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-dropdown'))
    await nextTick()
    await wait()
    await nextTick()
    const firstItem = document.querySelector<HTMLButtonElement>('.gu-dropdown__item')
    expect(firstItem?.textContent).toContain('查看')
    fireClick(firstItem)
    await wait()
    await nextTick()
    expect(command).toBe('view')
    expect(document.querySelector('.gu-dropdown__panel')).toBeNull()
  })

  it('Input 支持 prepend/append/prefix/suffix 插槽与 Iconify 图标', async () => {
    const m = track(mountGlass(GlassInput, { modelValue: 'abc', clearable: true, prefixIcon: 'ep:search' }, {
      slots: {
        prepend: () => h('span', { class: 'slot-prepend' }, '前'),
        append: () => h('span', { class: 'slot-append' }, '后'),
        prefix: () => h('span', { class: 'slot-prefix' }, 'P'),
        suffix: () => h('span', { class: 'slot-suffix' }, 'S'),
      },
    }))
    await m.tick()
    expect(m.host.querySelector('.gu-input-group__prepend .slot-prepend')).not.toBeNull()
    expect(m.host.querySelector('.gu-input-group__append .slot-append')).not.toBeNull()
    expect(m.host.querySelector('.gu-input__prefix .slot-prefix')).not.toBeNull()
    expect(m.host.querySelector('.gu-input__suffix .slot-suffix')).not.toBeNull()
    expect(m.host.querySelectorAll('.gu-icon').length).toBeGreaterThan(0)
  })

  it('GlassIcon 使用 Iconify ep 图标集生成遮罩', async () => {
    const m = track(mountGlass(GlassIcon, { icon: 'ep:search' }))
    await m.tick()
    const icon = m.host.querySelector<HTMLElement>('.gu-icon')!
    expect(icon.classList.contains('is-empty')).toBe(false)
    expect(icon.style.getPropertyValue('--glass-icon-mask')).toContain('data:image/svg+xml')
  })

  it('Select multiple 模式切换多选、保留面板并展示/移除标签', async () => {
    const m = track(mountGlass(GlassSelect, {
      modelValue: ['a'],
      multiple: true,
      options: [
        { label: 'A', value: 'a' },
        { label: 'B', value: 'b' },
      ],
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-select__tag').length).toBe(1)
    fireClick(m.host.querySelector('.gu-select__trigger'))
    await m.tick()
    const options = m.host.querySelectorAll<HTMLElement>('.gu-select__option')
    expect(options.length).toBe(2)
    fireClick(options[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['a', 'b'])
    expect(m.host.querySelectorAll('.gu-select__tag').length).toBe(2)
    expect(m.host.querySelector('.gu-select__dropdown')).not.toBeNull()
    fireClick(m.host.querySelector('.gu-select__tag-close'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['b'])
  })

  it('Tree 支持单选、展开收起与复选框级联选中', async () => {
    const treeData = [
      {
        label: '华东',
        value: 'east',
        children: [
          { label: '上海', value: 'sh' },
          { label: '杭州', value: 'hz' },
        ],
      },
      { label: '华北', value: 'north', children: [{ label: '北京', value: 'bj' }] },
    ]
    const single = track(mountGlass(GlassTree, { data: treeData, modelValue: '', defaultExpandAll: true }))
    await single.tick()
    const labels = single.host.querySelectorAll<HTMLButtonElement>('.gu-tree__label')
    fireClick(labels[1])
    await wait()
    await single.tick()
    expect(single.props.modelValue).toBe('sh')
    const toggle = single.host.querySelector<HTMLButtonElement>('.gu-tree__toggle:not(.gu-tree__toggle--placeholder)')!
    fireClick(toggle)
    await single.tick()
    expect(single.host.querySelectorAll('.gu-tree__node').length).toBe(3)

    const checkable = track(mountGlass(GlassTree, {
      data: treeData,
      modelValue: ['sh'],
      showCheckbox: true,
      defaultExpandAll: true,
    }))
    await checkable.tick()
    const boxes = checkable.host.querySelectorAll<HTMLInputElement>('.gu-tree__checkbox')
    expect(boxes[0].indeterminate).toBe(true)
    boxes[0].click()
    await wait()
    await checkable.tick()
    expect(checkable.props.modelValue).toEqual(['sh', 'hz'])
    boxes[0].click()
    await wait()
    await checkable.tick()
    expect(checkable.props.modelValue).toEqual([])
  })

  it('TreeSelect 展开面板选择节点、回显标签与清空', async () => {
    const treeData = [
      {
        label: '华东',
        value: 'east',
        children: [
          { label: '上海', value: 'sh' },
          { label: '杭州', value: 'hz' },
        ],
      },
    ]
    const m = track(mountGlass(GlassTreeSelect, {
      data: treeData,
      modelValue: '',
      defaultExpandAll: true,
      clearable: true,
    }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-tree-select__trigger'))
    await nextTick()
    await wait()
    await nextTick()
    const panel = document.querySelector('.gu-tree-select__panel')
    expect(panel).not.toBeNull()
    const nodeLabels = panel!.querySelectorAll<HTMLButtonElement>('.gu-tree__label')
    fireClick(nodeLabels[1])
    await wait()
    await nextTick()
    expect(m.props.modelValue).toBe('sh')
    expect(document.querySelector('.gu-tree-select__panel')).toBeNull()
    expect(m.host.querySelector('.gu-tree-select__label')?.textContent).toContain('上海')
    fireClick(m.host.querySelector('.gu-tree-select__clear'))
    await wait()
    await nextTick()
    expect(m.props.modelValue).toBe('')
  })

  it('Table 支持多选勾选、全选与样式插槽', async () => {
    let selectedRows: Array<Record<string, unknown>> = []
    const m = track(mountGlass(GlassTable, {
      columns: [{ prop: 'name', label: '名称' }],
      data: [
        { id: 1, name: '设备A' },
        { id: 2, name: '设备B' },
      ],
      rowKey: 'id',
      selection: true,
      selectedKeys: [],
      onSelectionChange: (rows: Array<Record<string, unknown>>) => { selectedRows = rows },
    }, { vModelKey: 'selectedKeys' }))
    await m.tick()
    const checks = m.host.querySelectorAll<HTMLInputElement>('.gu-table__check')
    expect(checks.length).toBe(3)
    checks[1].click()
    await wait()
    await m.tick()
    expect(m.props.selectedKeys).toEqual([1])
    expect(selectedRows.map((row) => row.name)).toEqual(['设备A'])
    checks[0].click()
    await wait()
    await m.tick()
    expect(m.props.selectedKeys).toEqual([1, 2])
  })

  it('Table 支持树形数据（TreeTable）展开与收起', async () => {
    const m = track(mountGlass(GlassTable, {
      columns: [{ prop: 'name', label: '名称' }],
      rowKey: 'id',
      childrenKey: 'children',
      data: [
        {
          id: 'east',
          name: '华东区域',
          children: [
            { id: 'sh', name: '上海' },
            { id: 'hz', name: '杭州' },
          ],
        },
      ],
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-table__row').length).toBe(1)
    fireClick(m.host.querySelector('.gu-table__expand'))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-table__row').length).toBe(3)
    expect(m.host.textContent).toContain('上海')
    fireClick(m.host.querySelector('.gu-table__expand'))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-table__row').length).toBe(1)
  })

  it('showMessage / showNotification 命令式调用渲染并被关闭', async () => {
    const messageHandle = showMessage({ message: '命令式消息', duration: 0 })
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-message')?.textContent).toContain('命令式消息')
    fireClick(document.querySelector('.gu-message__close'))
    await wait(60)
    await nextTick()
    expect(document.querySelector('.gu-message')).toBeNull()
    messageHandle.close()

    showNotification({ title: '命令式通知', message: '通知正文', duration: 0 })
    await nextTick()
    await wait()
    await nextTick()
    expect(document.querySelector('.gu-notification')?.textContent).toContain('通知正文')
    fireClick(document.querySelector('.gu-notification__close'))
    await wait(60)
    await nextTick()
    expect(document.querySelector('.gu-notification')).toBeNull()
  })
})
