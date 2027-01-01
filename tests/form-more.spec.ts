import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, reactive, ref } from 'vue'
import { vaporInteropPlugin } from 'vue'
import GlassInput from '../packages/glass-ui/src/components/input/GlassInput.vue'
import GlassInputNumber from '../packages/glass-ui/src/components/input-number/GlassInputNumber.vue'
import GlassSelect from '../packages/glass-ui/src/components/select/GlassSelect.vue'
import GlassSwitch from '../packages/glass-ui/src/components/switch/GlassSwitch.vue'
import GlassSlider from '../packages/glass-ui/src/components/slider/GlassSlider.vue'
import GlassCheckbox from '../packages/glass-ui/src/components/checkbox/GlassCheckbox.vue'
import GlassRadio from '../packages/glass-ui/src/components/radio/GlassRadio.vue'
import GlassRate from '../packages/glass-ui/src/components/rate/GlassRate.vue'
import GlassForm from '../packages/glass-ui/src/components/form/GlassForm.vue'
import GlassFormItem from '../packages/glass-ui/src/components/form/GlassFormItem.vue'
import GlassTree from '../packages/glass-ui/src/components/tree/GlassTree.vue'
import GlassTreeSelect from '../packages/glass-ui/src/components/tree-select/GlassTreeSelect.vue'
import GlassCollapse from '../packages/glass-ui/src/components/collapse/GlassCollapse.vue'
import GlassSegmented from '../packages/glass-ui/src/components/segmented/GlassSegmented.vue'
import GlassTabs from '../packages/glass-ui/src/components/tabs/GlassTabs.vue'
import type { GlassTabItem } from '../packages/glass-ui/src/components/tabs'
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
})

describe('表单组件增强行为', () => {
  it('Input 支持密码显隐切换、maxlength 与图标无障碍标签', async () => {
    const m = track(mountGlass(GlassInput, { modelValue: 'secret', type: 'password', maxlength: 12 }))
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-input__inner')!
    expect(input.type).toBe('password')
    expect(input.maxLength).toBe(12)
    const toggle = m.host.querySelector<HTMLButtonElement>('.gu-input__icon-btn')!
    expect(toggle.getAttribute('aria-label')).toBe('显示密码')
    fireClick(toggle)
    await m.tick()
    expect(input.type).toBe('text')
    expect(toggle.getAttribute('aria-label')).toBe('隐藏密码')
    fireClick(toggle)
    await m.tick()
    expect(input.type).toBe('password')
  })

  it('InputNumber 支持精度、步进、手动输入与失焦钳制', async () => {
    const m = track(mountGlass(GlassInputNumber, { modelValue: 5, min: 0, max: 10, step: 0.5, precision: 1 }))
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-input-number__input')!
    const buttons = m.host.querySelectorAll<HTMLButtonElement>('.gu-input-number__btn')
    expect(input.value).toBe('5.0')
    fireClick(buttons[1])
    await wait()
    await m.tick()
    expect(input.value).toBe('5.5')
    expect(m.props.modelValue).toBe(5.5)

    input.value = '200'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await m.tick()
    input.dispatchEvent(new FocusEvent('blur', { bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(10)
    expect(input.value).toBe('10.0')
    expect(buttons[1].disabled).toBe(true)

    input.value = ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new FocusEvent('blur', { bubbles: true }))
    await wait()
    await m.tick()
    expect(input.value).toBe('10.0')
  })

  it('Slider Home / End / PageUp / PageDown 键盘控制并钳制范围', async () => {
    const changes: number[] = []
    const m = track(
      mountGlass(GlassSlider, {
        modelValue: 40,
        min: 0,
        max: 100,
        step: 5,
        onChange: (value: number) => changes.push(value),
      }),
    )
    await m.tick()
    const thumb = m.host.querySelector<HTMLElement>('.gu-slider__thumb')!
    const press = async (key: string) => {
      thumb.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      await m.tick()
    }
    await press('Home')
    expect(thumb.getAttribute('aria-valuenow')).toBe('0')
    await press('End')
    expect(thumb.getAttribute('aria-valuenow')).toBe('100')
    await press('PageDown')
    expect(thumb.getAttribute('aria-valuenow')).toBe('50')
    await press('PageUp')
    expect(thumb.getAttribute('aria-valuenow')).toBe('100')
    await press('PageUp')
    expect(thumb.getAttribute('aria-valuenow')).toBe('100')
    await press('Tab')
    expect(changes).toEqual([0, 100, 50, 100, 100])
  })

  it('InputNumber 支持 clearable 清空为 null、空值步进与受控同步', async () => {
    const changes: Array<number | null> = []
    let cleared = 0
    const m = track(
      mountGlass(GlassInputNumber, {
        modelValue: 6,
        min: 2,
        max: 20,
        clearable: true,
        onChange: (value: number | null) => changes.push(value),
        onClear: () => { cleared += 1 },
      }),
    )
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-input-number__input')!
    expect(m.host.querySelector('.gu-input-number__clear')).not.toBeNull()
    fireClick(m.host.querySelector('.gu-input-number__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBeNull()
    expect(input.value).toBe('')
    expect(changes[0]).toBeNull()
    expect(cleared).toBe(1)
    expect(m.host.querySelector('.gu-input-number__clear')).toBeNull()

    const buttons = m.host.querySelectorAll<HTMLButtonElement>('.gu-input-number__btn')
    expect(buttons[0].disabled).toBe(false)
    expect(buttons[1].disabled).toBe(false)
    fireClick(buttons[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(3)

    input.value = ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new FocusEvent('blur', { bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBeNull()
    expect(input.value).toBe('')

    const plain = track(mountGlass(GlassInputNumber, { modelValue: null, min: 5, step: 2 }))
    await plain.tick()
    const plainButtons = plain.host.querySelectorAll<HTMLButtonElement>('.gu-input-number__btn')
    fireClick(plainButtons[1])
    await wait()
    await plain.tick()
    expect(plain.props.modelValue).toBe(7)
    plain.props.modelValue = null
    await plain.tick()
    await wait()
    await plain.tick()
    expect(plain.host.querySelector<HTMLInputElement>('.gu-input-number__input')!.value).toBe('')
  })

  it('Select 键盘导航选择、Esc 关闭、清空与禁用态', async () => {
    let changed: unknown
    const options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
      { label: 'C', value: 'c', disabled: true },
    ]
    const m = track(mountGlass(GlassSelect, {
      modelValue: 'a',
      options,
      clearable: true,
      onChange: (value: unknown) => { changed = value },
    }))
    await m.tick()
    const trigger = m.host.querySelector<HTMLElement>('.gu-select__trigger')!
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await m.tick()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await m.tick()
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('b')
    expect(changed).toBe('b')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await m.tick()
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await m.tick()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    fireClick(m.host.querySelector('.gu-select__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('')
    expect(changed).toBe('')

    const disabled = track(mountGlass(GlassSelect, { modelValue: 'a', options, disabled: true }))
    await disabled.tick()
    const disabledTrigger = disabled.host.querySelector<HTMLElement>('.gu-select__trigger')!
    expect(disabledTrigger.getAttribute('tabindex')).toBe('-1')
    fireClick(disabledTrigger)
    await disabled.tick()
    expect(disabled.host.querySelector('.gu-select__dropdown')).toBeNull()
  })

  it('Select multiple 清空后重置为空数组', async () => {
    const m = track(mountGlass(GlassSelect, {
      modelValue: ['a', 'b'],
      multiple: true,
      clearable: true,
      options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-select__tag').length).toBe(2)
    fireClick(m.host.querySelector('.gu-select__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual([])
  })

  it('Switch 禁用态不触发切换', async () => {
    const m = track(mountGlass(GlassSwitch, { modelValue: false, disabled: true }))
    await m.tick()
    const button = m.host.querySelector<HTMLButtonElement>('.gu-switch')!
    expect(button.disabled).toBe(true)
    fireClick(button)
    await wait()
    expect(m.props.modelValue).toBe(false)
  })

  it('Slider 拖拽计算数值、发出 change 并处理禁用态', async () => {
    let changed: number | undefined
    const m = track(mountGlass(GlassSlider, {
      modelValue: 0,
      min: 0,
      max: 100,
      step: 1,
      onChange: (value: number) => { changed = value },
    }))
    await m.tick()
    const root = m.host.querySelector<HTMLElement>('.gu-slider')!
    const trackEl = m.host.querySelector<HTMLElement>('.gu-slider__track')!
    trackEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 6, right: 200, bottom: 6, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect
    root.dispatchEvent(new PointerEvent('pointerdown', { clientX: 100, button: 0, bubbles: true }))
    await m.tick()
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 150, bubbles: true }))
    await m.tick()
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 150, bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(75)
    expect(changed).toBe(75)

    const disabled = track(mountGlass(GlassSlider, { modelValue: 20, disabled: true }))
    await disabled.tick()
    const disabledThumb = disabled.host.querySelector<HTMLElement>('.gu-slider__thumb')!
    expect(disabledThumb.getAttribute('tabindex')).toBe('-1')
    fireClick(disabled.host.querySelector('.gu-slider'))
    await wait()
    expect(disabled.props.modelValue).toBe(20)
  })

  it('Checkbox 独立模式切换、半选样式与禁用', async () => {
    let changed: boolean | undefined
    const m = track(mountGlass(GlassCheckbox, {
      modelValue: false,
      label: '同意',
      indeterminate: true,
      onChange: (value: boolean) => { changed = value },
    }))
    await m.tick()
    expect(m.host.querySelector('.gu-checkbox')?.classList.contains('is-indeterminate')).toBe(true)
    const input = m.host.querySelector<HTMLInputElement>('.gu-checkbox__input')!
    input.click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(true)
    expect(changed).toBe(true)

    const disabled = track(mountGlass(GlassCheckbox, { modelValue: false, disabled: true }))
    await disabled.tick()
    expect(disabled.host.querySelector<HTMLInputElement>('.gu-checkbox__input')!.disabled).toBe(true)
  })

  it('Radio 独立模式点击选中', async () => {
    const m = track(mountGlass(GlassRadio, { modelValue: 'a', value: 'b', label: 'B' }))
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-radio__input')!
    input.click()
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('b')
    expect(m.host.querySelector('.gu-radio')?.classList.contains('is-checked')).toBe(true)
  })

  it('Rate 支持半星、清空与分值展示', async () => {
    let changed: number | undefined
    const m = track(mountGlass(GlassRate, {
      modelValue: 2,
      max: 5,
      allowHalf: true,
      clearable: true,
      showScore: true,
      onChange: (value: number) => { changed = value },
    }))
    await m.tick()
    const stars = m.host.querySelectorAll<HTMLButtonElement>('.gu-rate__item')
    expect(stars.length).toBe(5)
    stars[3].getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 20, height: 20, right: 20, bottom: 20, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect
    stars[3].dispatchEvent(new MouseEvent('click', { clientX: 5, bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(3.5)
    expect(changed).toBe(3.5)
    expect(m.host.querySelector('.gu-rate__score')?.textContent).toBe('3.5')
    expect(stars[3].classList.contains('is-half')).toBe(true)

    stars[3].dispatchEvent(new MouseEvent('click', { clientX: 5, bubbles: true }))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe(0)
  })

  it('Form 支持 pattern / 同步 validator / 回调 validator / min-max / validateField / clearValidate', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const model = reactive<{ code: string; username: string; custom: string; age: number }>({
      code: 'abc',
      username: '',
      custom: '',
      age: 10,
    })
    const rules: Record<string, GlassFormRule[]> = {
      code: [{ pattern: /^\d{3}$/, message: '需3位数字' }],
      username: [
        {
          validator: (value) => (value === 'admin' ? true : '必须为 admin'),
        },
      ],
      custom: [
        {
          validator: (value, _rule, _model, callback) => {
            if (value === 'callback-ok') callback()
            else callback('回调校验失败')
          },
        },
      ],
      age: [{ min: 18, max: 60, message: '年龄需在 18-60' }],
    }
    const formRef = ref<GlassFormExpose | null>(null)
    const app = createApp({
      setup() {
        return () =>
          h(GlassForm, { ref: (el: unknown) => { formRef.value = el as GlassFormExpose | null }, model, rules }, {
            default: () => [
              h(GlassFormItem, { prop: 'code', label: '编码' }, { default: () => h(GlassInput) }),
              h(GlassFormItem, { prop: 'username', label: '账号' }, { default: () => h(GlassInput) }),
              h(GlassFormItem, { prop: 'custom', label: '自定义' }, { default: () => h(GlassInput) }),
              h(GlassFormItem, { prop: 'age', label: '年龄' }, { default: () => h(GlassInput) }),
            ],
          })
      },
    })
    app.use(vaporInteropPlugin)
    app.mount(host)
    cleanups.push(() => { app.unmount(); host.remove() })
    await nextTick()

    expect(await formRef.value!.validate()).toBe(false)
    await nextTick()
    const errors = () => Array.from(host.querySelectorAll('.gu-form-item__error')).map((el) => el.textContent?.trim())
    expect(errors()).toContain('需3位数字')
    expect(errors()).toContain('必须为 admin')
    expect(errors()).toContain('回调校验失败')
    expect(errors()).toContain('年龄需在 18-60')

    model.code = '123'
    expect(await formRef.value!.validateField('code')).toBe(true)
    await nextTick()
    const codeItem = host.querySelectorAll('.gu-form-item')[0]
    expect(codeItem.querySelector('.gu-form-item__error')).toBeNull()

    model.username = 'admin'
    model.custom = 'callback-ok'
    model.age = 30
    model.code = '999'
    expect(await formRef.value!.validate()).toBe(true)

    formRef.value!.clearValidate()
    await nextTick()
    expect(host.querySelectorAll('.gu-form-item__error').length).toBe(0)
    formRef.value!.scrollToField('code')
  })

  it('Form disabled 继承到 Slider / Rate / Tree / TreeSelect，并通过 label id 建立 aria-labelledby', async () => {
    const model = reactive({ level: 30, rate: 2, tree: '', treeSelect: '' })
    const treeData = [{ label: '上海', value: 'sh' }]
    const m = track(mountGlass(GlassForm, { model, disabled: true }, {
      slots: {
        default: () => [
          h(GlassFormItem, { prop: 'level', label: '等级' }, {
            default: () => h(GlassSlider, { modelValue: model.level }),
          }),
          h(GlassFormItem, { prop: 'rate', label: '评分' }, {
            default: () => h(GlassRate, { modelValue: model.rate }),
          }),
          h(GlassFormItem, { prop: 'tree', label: '树' }, {
            default: () => h(GlassTree, { modelValue: model.tree, data: treeData }),
          }),
          h(GlassFormItem, { prop: 'treeSelect', label: '树选择' }, {
            default: () => h(GlassTreeSelect, { modelValue: model.treeSelect, data: treeData }),
          }),
        ],
      },
    }))
    await m.tick()
    const items = Array.from(m.host.querySelectorAll('.gu-form-item'))
    const labelId = (index: number) => items[index].querySelector('.gu-form-item__label')!.id
    expect(m.host.querySelector('.gu-slider')!.classList.contains('is-disabled')).toBe(true)
    expect(m.host.querySelector('.gu-slider__thumb')!.getAttribute('tabindex')).toBe('-1')
    expect(m.host.querySelector('.gu-slider__thumb')!.getAttribute('aria-labelledby')).toBe(labelId(0))
    expect((m.host.querySelector('.gu-rate__item') as HTMLButtonElement).disabled).toBe(true)
    expect(m.host.querySelector('.gu-rate')!.getAttribute('aria-labelledby')).toBe(labelId(1))
    expect(m.host.querySelector('.gu-tree')!.classList.contains('is-disabled')).toBe(true)
    expect(m.host.querySelector('.gu-tree')!.getAttribute('aria-labelledby')).toBe(labelId(2))
    expect(m.host.querySelector('.gu-tree-select')!.classList.contains('is-disabled')).toBe(true)
    expect(m.host.querySelector('.gu-tree-select__trigger')!.getAttribute('tabindex')).toBe('-1')
    expect(m.host.querySelector('.gu-tree-select__trigger')!.getAttribute('aria-labelledby')).toBe(labelId(3))
  })

  it('validateEvent=false 时 Input / Select / Switch / Slider 不触发表单校验', async () => {
    const model = reactive({ name: '', channel: '', enabled: false, level: 10 })
    const rules: Record<string, GlassFormRule[]> = {
      name: [{ required: true, message: '名称必填' }],
      channel: [{ required: true, message: '通道必选' }],
      enabled: [{ validator: () => '开关校验失败' }],
      level: [{ validator: () => '滑块校验失败' }],
    }
    const m = track(mountGlass(GlassForm, { model, rules }, {
      slots: {
        default: () => [
          h(GlassFormItem, { prop: 'name', label: '名称' }, {
            default: () => h(GlassInput, { modelValue: model.name, validateEvent: false }),
          }),
          h(GlassFormItem, { prop: 'channel', label: '通道' }, {
            default: () => h(GlassSelect, {
              modelValue: model.channel,
              options: [{ label: 'A', value: 'a' }],
              validateEvent: false,
            }),
          }),
          h(GlassFormItem, { prop: 'enabled', label: '启用' }, {
            default: () => h(GlassSwitch, { modelValue: model.enabled, validateEvent: false }),
          }),
          h(GlassFormItem, { prop: 'level', label: '等级' }, {
            default: () => h(GlassSlider, { modelValue: model.level, validateEvent: false }),
          }),
        ],
      },
    }))
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-input__inner')!
    input.value = 'x'
    input.dispatchEvent(new Event('change', { bubbles: true }))
    fireClick(m.host.querySelector('.gu-switch'))
    const thumb = m.host.querySelector<HTMLElement>('.gu-slider__thumb')!
    thumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    fireClick(m.host.querySelector('.gu-select__trigger'))
    await m.tick()
    fireClick(m.host.querySelector('.gu-select__option'))
    await wait()
    await m.tick()
    expect(m.host.querySelectorAll('.gu-form-item__error').length).toBe(0)
  })

  it('Form disabled 继承到 Input / Select / Switch，并建立 label 与控件 id 关联', async () => {
    const model = reactive({ name: '' })
    const m = track(mountGlass(GlassForm, { model, disabled: true }, {
      slots: {
        default: () => [
          h(GlassFormItem, { prop: 'name', label: '名称' }, {
            default: () => h(GlassInput, { modelValue: model.name }),
          }),
          h(GlassFormItem, { label: '启用' }, { default: () => h(GlassSwitch, { modelValue: false }) }),
          h(GlassFormItem, { label: '通道' }, {
            default: () => h(GlassSelect, { modelValue: '', options: [{ label: 'A', value: 'a' }] }),
          }),
        ],
      },
    }))
    await m.tick()
    const label = m.host.querySelector<HTMLLabelElement>('.gu-form-item__label')!
    const input = m.host.querySelector<HTMLInputElement>('.gu-input__inner')!
    expect(label.getAttribute('for')).toBe(input.id)
    expect(input.id).toBeTruthy()
    expect(input.disabled).toBe(true)
    expect(m.host.querySelector<HTMLButtonElement>('.gu-switch')!.disabled).toBe(true)
    expect(m.host.querySelector<HTMLElement>('.gu-select__trigger')!.getAttribute('tabindex')).toBe('-1')
  })

  it('Collapse 支持非手风琴多开、禁用项与自定义内容插槽', async () => {
    const items = [
      { name: '1', title: 'A' },
      { name: '2', title: 'B' },
      { name: '3', title: 'C', disabled: true },
    ]
    const m = track(mountGlass(GlassCollapse, { modelValue: ['1'], items }, {
      slots: { 'item-1': () => h('span', { class: 'custom-content' }, '自定义内容') },
    }))
    await m.tick()
    expect(m.host.querySelector('.custom-content')?.textContent).toBe('自定义内容')
    const headers = m.host.querySelectorAll<HTMLButtonElement>('.gu-collapse__header')
    expect(headers[2].disabled).toBe(true)
    fireClick(headers[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['1', '2'])
    fireClick(headers[2])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toEqual(['1', '2'])
  })

  it('Segmented 禁用项不触发切换，支持 block 撑满', async () => {
    const m = track(mountGlass(GlassSegmented, {
      modelValue: 'a',
      block: true,
      options: [
        { label: 'A', value: 'a' },
        { label: 'B', value: 'b', disabled: true },
      ],
    }))
    await m.tick()
    expect(m.host.querySelector('.gu-segmented')?.classList.contains('is-block')).toBe(true)
    const buttons = m.host.querySelectorAll<HTMLButtonElement>('.gu-segmented__item')
    expect(buttons[1].disabled).toBe(true)
    fireClick(buttons[1])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('a')
  })

  it('Tabs 支持禁用标签与 tabChange 事件', async () => {
    let changed = ''
    const m = track(mountGlass(GlassTabs, {
      modelValue: 't1',
      items: [
        { label: '1', name: 't1' },
        { label: '2', name: 't2' },
        { label: '3', name: 't3', disabled: true },
      ],
      onTabChange: (name: string) => { changed = name },
    }))
    await m.tick()
    const tabs = m.host.querySelectorAll<HTMLButtonElement>('.gu-tabs__item')
    fireClick(tabs[1])
    await wait()
    await m.tick()
    expect(changed).toBe('t2')
    expect(m.props.modelValue).toBe('t2')
    fireClick(tabs[2])
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('t2')
  })

  it('Tabs 支持动态新增、关闭与自定义新增标签', async () => {
    let added = ''
    let removed = ''
    let updated: GlassTabItem[] = []
    const m = track(mountGlass(GlassTabs, {
      modelValue: 't1',
      items: [
        { label: '1', name: 't1' },
        { label: '2', name: 't2' },
      ],
      closable: true,
      addable: true,
      createTab: (index: number) => ({ label: `自定义 ${index}`, name: `custom-${index}` }),
      onTabAdd: (item: GlassTabItem) => { added = item.name },
      onTabRemove: (item: GlassTabItem) => { removed = item.name },
      'onUpdate:items': (items: GlassTabItem[]) => { updated = items },
    }))
    await m.tick()
    expect(m.host.querySelectorAll('.gu-tabs__close').length).toBe(2)
    fireClick(m.host.querySelector('.gu-tabs__add'))
    await wait()
    await m.tick()
    expect(m.host.querySelectorAll('.gu-tabs__item').length).toBe(3)
    expect(added).toBe('custom-3')
    expect(updated.length).toBe(3)
    expect(m.props.modelValue).toBe('custom-3')
    expect(m.host.querySelector('.gu-tabs__item.is-active')?.textContent).toContain('自定义 3')

    fireClick(m.host.querySelectorAll('.gu-tabs__close')[0])
    await wait()
    await m.tick()
    expect(removed).toBe('t1')
    expect(m.host.querySelectorAll('.gu-tabs__item').length).toBe(2)
    expect(m.props.modelValue).toBe('custom-3')

    fireClick(m.host.querySelectorAll('.gu-tabs__close')[1])
    await wait()
    await m.tick()
    expect(removed).toBe('custom-3')
    expect(m.props.modelValue).toBe('t2')
  })
})
