import { h, reactive, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassForm from './GlassForm.vue'
import GlassFormItem from './GlassFormItem.vue'
import GlassInput from '../input/GlassInput.vue'
import GlassSelect from '../select/GlassSelect.vue'
import GlassButton from '../button/GlassButton.vue'
import GlassSwitch from '../switch/GlassSwitch.vue'
import type { GlassFormExpose, GlassFormProps, GlassFormRule } from './types'

const rules: Record<string, GlassFormRule[]> = {
  name: [
    { required: true, message: '请输入设备名称', trigger: 'blur' },
    { min: 3, max: 16, message: '长度需在 3 到 16 个字符之间', trigger: 'blur' },
  ],
  channel: [{ required: true, message: '请选择通道', trigger: 'change' }],
}

function createFormDemo(args: Partial<GlassFormProps>) {
  const model = reactive<Record<string, unknown>>({ name: '', channel: '', enabled: true })
  const result = ref('')
  const formRef = ref<GlassFormExpose | null>(null)

  async function submit() {
    const valid = (await formRef.value?.validate()) ?? false
    result.value = valid ? '校验通过' : '校验失败，请检查字段'
  }

  function reset() {
    formRef.value?.resetFields?.()
    result.value = ''
  }

  return () =>
    h('div', { style: 'width:380px;max-width:100%;' }, [
      h(
        GlassForm,
        {
          ...args,
          ref: formRef,
          model,
          rules,
          labelWidth: '84px',
        },
        {
          default: () => [
            h(GlassFormItem, { prop: 'name', label: '设备名称' }, {
              default: () => h(GlassInput, {
                modelValue: model.name as string,
                'onUpdate:modelValue': (v: string) => { model.name = v },
                clearable: true,
                placeholder: '请输入设备名称',
              }),
            }),
            h(GlassFormItem, { prop: 'channel', label: '通信通道' }, {
              default: () => h(GlassSelect, {
                modelValue: model.channel as string,
                'onUpdate:modelValue': (v: string | number | Array<string | number>) => { model.channel = Array.isArray(v) ? v[0] ?? '' : v },
                options: [
                  { label: '单通道', value: 'single' },
                  { label: '双通道', value: 'dual' },
                ],
                placeholder: '请选择通道',
              }),
            }),
            h(GlassFormItem, { label: '启用设备' }, {
              default: () => h(GlassSwitch, {
                modelValue: Boolean(model.enabled),
                'onUpdate:modelValue': (v: boolean) => { model.enabled = v },
              }),
            }),
            h('div', { style: 'display:flex;gap:10px;align-items:center;' }, [
              h(GlassButton, { onClick: submit }, { default: () => '校验并提交' }),
              h(GlassButton, { type: 'info', onClick: reset }, { default: () => '重置' }),
              h('span', { style: 'font-size:12px;opacity:0.75;' }, result.value),
            ]),
          ],
        },
      ),
    ])
}

const meta = preview.meta({
  title: '表单组件/GlassForm 表单',
  component: GlassForm,
  tags: ['autodocs'],
  args: {
    labelPosition: 'right',
    disabled: false,
    showMessage: true,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => createFormDemo(args as Partial<GlassFormProps>),
})

export const Sizes = meta.story({
  render: () => {
    const small = createFormDemo({ size: 'small' })
    const large = createFormDemo({ size: 'large' })
    return () => h('div', { style: 'display:flex;flex-direction:column;gap:24px;' }, [small(), large()])
  },
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => createFormDemo(args as Partial<GlassFormProps>),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:12px;background:rgba(12,17,30,0.5);' }, [
    createFormDemo(args as Partial<GlassFormProps>)(),
  ]),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) => () => h('div', { style: 'padding:18px;border-radius:12px;background:rgba(12,17,30,0.5);' }, [
    createFormDemo(args as Partial<GlassFormProps>)(),
  ]),
})
