import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import GlassTextarea from '../packages/glass-ui/src/components/textarea/GlassTextarea.vue'
import GlassDatePicker from '../packages/glass-ui/src/components/date-picker/GlassDatePicker.vue'
import GlassTimePicker from '../packages/glass-ui/src/components/time-picker/GlassTimePicker.vue'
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

function panel() {
  return document.querySelector<HTMLElement>('.gu-picker__panel')
}

async function waitPanelClosed() {
  for (let i = 0; i < 50 && panel(); i += 1) await wait(10)
}

describe('GlassTextarea 文本域', () => {
  it('输入、字数统计、清空与原生事件', async () => {
    let inputValue = ''
    let clearCount = 0
    const m = track(
      mountGlass(GlassTextarea, {
        modelValue: 'abc',
        maxlength: 10,
        showWordLimit: true,
        clearable: true,
        rows: 4,
        placeholder: '写点内容',
        onInput: (value: string) => { inputValue = value },
        onClear: () => { clearCount += 1 },
      }),
    )
    await m.tick()
    const textarea = m.host.querySelector<HTMLTextAreaElement>('.gu-textarea__inner')!
    expect(textarea.getAttribute('rows')).toBe('4')
    expect(textarea.maxLength).toBe(10)
    expect(textarea.placeholder).toBe('写点内容')
    expect(m.host.querySelector('.gu-textarea__count')?.textContent).toBe('3 / 10')

    textarea.value = 'hello'
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
    await m.tick()
    expect(m.props.modelValue).toBe('hello')
    expect(inputValue).toBe('hello')
    expect(m.host.querySelector('.gu-textarea__count')?.textContent).toBe('5 / 10')

    textarea.dispatchEvent(new Event('change', { bubbles: true }))
    textarea.dispatchEvent(new FocusEvent('blur'))
    await m.tick()

    fireClick(m.host.querySelector('.gu-textarea__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('')
    expect(clearCount).toBe(1)
  })

  it('autosize 不展示清空按钮且禁用态不可输入', async () => {
    const m = track(mountGlass(GlassTextarea, { modelValue: '', autosize: true, showWordLimit: true }))
    await m.tick()
    const textarea = m.host.querySelector<HTMLTextAreaElement>('.gu-textarea__inner')!
    expect(m.host.querySelector('.gu-textarea__clear')).toBeNull()
    expect(m.host.querySelector('.gu-textarea__count')?.textContent).toBe('0')
    expect(textarea.style.height).toBe('0px')
    expect(textarea.placeholder).toBe('请输入内容')

    const disabled = track(mountGlass(GlassTextarea, { modelValue: '锁住', disabled: true, clearable: true }))
    await disabled.tick()
    expect(disabled.host.querySelector<HTMLTextAreaElement>('.gu-textarea__inner')!.disabled).toBe(true)
    expect(disabled.host.querySelector('.gu-textarea__clear')).toBeNull()
  })
})

describe('GlassDatePicker 日期选择器', () => {
  it('打开面板选择日期、回写 YYYY-MM-DD 并关闭', async () => {
    const changes: string[] = []
    const m = track(
      mountGlass(GlassDatePicker, {
        modelValue: '2026-12-31',
        clearable: true,
        placeholder: '选择日期',
        onChange: (value: string) => changes.push(value),
      }),
    )
    await m.tick()
    const control = m.host.querySelector<HTMLElement>('.gu-picker__control')!
    const input = m.host.querySelector<HTMLInputElement>('.gu-picker__input')!
    expect(input.value).toBe('2026-12-31')
    expect(input.placeholder).toBe('选择日期')
    expect(control.getAttribute('aria-expanded')).toBe('false')

    fireClick(control)
    await wait()
    await m.tick()
    expect(control.getAttribute('aria-expanded')).toBe('true')
    const calendar = panel()!.querySelector<HTMLElement>('.gu-calendar')!
    expect(calendar).not.toBeNull()

    const day15 = [...calendar.querySelectorAll<HTMLButtonElement>('.gu-calendar__day')].find(
      (button) => !button.classList.contains('is-outside') && button.textContent?.trim() === '15',
    )!
    fireClick(day15)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('2026-12-15')
    expect(changes).toEqual(['2026-12-15'])
    expect(input.value).toBe('2026-12-15')
    await waitPanelClosed()
    expect(panel()).toBeNull()
  })

  it('disabledDate 禁用日期、清空、非法值回退与禁用态', async () => {
    let clearCount = 0
    const m = track(
      mountGlass(GlassDatePicker, {
        modelValue: '2026-12-10',
        clearable: true,
        disabledDate: (date: Date) => date.getDate() === 12,
        onClear: () => { clearCount += 1 },
      }),
    )
    await m.tick()
    fireClick(m.host.querySelector('.gu-picker__control'))
    await wait()
    await m.tick()
    const days = [...panel()!.querySelectorAll<HTMLButtonElement>('.gu-calendar__day')]
    const disabledDay = days.find((button) => !button.classList.contains('is-outside') && button.textContent?.trim() === '12')!
    expect(disabledDay.disabled).toBe(true)
    fireClick(disabledDay)
    await m.tick()
    expect(m.props.modelValue).toBe('2026-12-10')

    fireClick(m.host.querySelector('.gu-picker__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('')
    expect(clearCount).toBe(1)
    await waitPanelClosed()
    expect(panel()).toBeNull()

    const invalid = track(mountGlass(GlassDatePicker, { modelValue: '2026-02-31' }))
    await invalid.tick()
    fireClick(invalid.host.querySelector('.gu-picker__control'))
    await wait()
    await invalid.tick()
    expect(panel()!.querySelector('.gu-calendar')).not.toBeNull()
    expect(panel()!.querySelector('.gu-calendar__day.is-selected')).toBeNull()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wait()
    await invalid.tick()
    await waitPanelClosed()
    expect(panel()).toBeNull()

    const disabled = track(mountGlass(GlassDatePicker, { modelValue: '', disabled: true, clearable: true }))
    await disabled.tick()
    fireClick(disabled.host.querySelector('.gu-picker__control'))
    await wait()
    await disabled.tick()
    await waitPanelClosed()
    expect(panel()).toBeNull()
    expect(disabled.host.querySelector<HTMLInputElement>('.gu-picker__input')!.placeholder).toBe('请选择日期')
  })
})

describe('GlassTimePicker 时间选择器', () => {
  it('选择时与分、此刻按钮与清空', async () => {
    const changes: string[] = []
    const m = track(
      mountGlass(GlassTimePicker, {
        modelValue: '09:30',
        clearable: true,
        onChange: (value: string) => changes.push(value),
      }),
    )
    await m.tick()
    const input = m.host.querySelector<HTMLInputElement>('.gu-picker__input')!
    expect(input.value).toBe('09:30')
    expect(input.placeholder).toBe('请选择时间')

    fireClick(m.host.querySelector('.gu-picker__control'))
    await wait()
    await m.tick()
    const columns = panel()!.querySelectorAll<HTMLElement>('.gu-time-picker__column')
    expect(columns).toHaveLength(2)
    expect(columns[0].querySelectorAll('.gu-time-picker__option')).toHaveLength(24)
    expect(columns[1].querySelectorAll('.gu-time-picker__option')).toHaveLength(60)
    expect(columns[0].querySelectorAll('.gu-time-picker__option.is-selected')[0].textContent?.trim()).toBe('09')
    expect(columns[1].querySelectorAll('.gu-time-picker__option.is-selected')[0].textContent?.trim()).toBe('30')

    const hour10 = columns[0].querySelectorAll<HTMLButtonElement>('.gu-time-picker__option')[10]
    fireClick(hour10)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('10:30')
    expect(input.value).toBe('10:30')

    const minute05 = columns[1].querySelectorAll<HTMLButtonElement>('.gu-time-picker__option')[5]
    fireClick(minute05)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('10:05')
    expect(changes).toEqual(['10:30', '10:05'])

    fireClick(panel()!.querySelector('.gu-time-picker__now'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toMatch(/^\d{2}:\d{2}$/)

    fireClick(m.host.querySelector('.gu-picker__clear'))
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('')
    expect(input.value).toBe('')
  })

  it('showSeconds 展示秒列，空值选择补零与非法值忽略', async () => {
    const m = track(
      mountGlass(GlassTimePicker, {
        modelValue: '',
        showSeconds: true,
        placeholder: '选择时间',
      }),
    )
    await m.tick()
    expect(m.host.querySelector<HTMLInputElement>('.gu-picker__input')!.placeholder).toBe('选择时间')
    fireClick(m.host.querySelector('.gu-picker__control'))
    await wait()
    await m.tick()
    const columns = panel()!.querySelectorAll<HTMLElement>('.gu-time-picker__column')
    expect(columns).toHaveLength(3)
    expect(columns[2].querySelectorAll('.gu-time-picker__option')).toHaveLength(60)
    expect(panel()!.querySelectorAll('.gu-time-picker__option.is-selected')).toHaveLength(0)

    const hour8 = columns[0].querySelectorAll<HTMLButtonElement>('.gu-time-picker__option')[8]
    fireClick(hour8)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('08:00:00')

    const second20 = columns[2].querySelectorAll<HTMLButtonElement>('.gu-time-picker__option')[20]
    fireClick(second20)
    await wait()
    await m.tick()
    expect(m.props.modelValue).toBe('08:00:20')

    const invalid = track(mountGlass(GlassTimePicker, { modelValue: '25:99', showSeconds: true }))
    await invalid.tick()
    fireClick(invalid.host.querySelector('.gu-picker__control'))
    await wait()
    await invalid.tick()
    expect(panel()!.querySelector('.gu-time-picker__column')).not.toBeNull()
  })

  it('disabled 状态不打开面板', async () => {
    const m = track(mountGlass(GlassTimePicker, { modelValue: '12:00', disabled: true }))
    await m.tick()
    fireClick(m.host.querySelector('.gu-picker__control'))
    await wait()
    await m.tick()
    await waitPanelClosed()
    expect(panel()).toBeNull()
    expect(m.host.querySelector('.gu-picker__control')!.getAttribute('aria-disabled')).toBe('true')
  })
})
