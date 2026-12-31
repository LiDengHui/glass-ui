import { defineComponent, h, ref } from 'vue'
import preview from '../../../../.storybook/preview'
import GlassConfigProvider from '../components/config-provider/GlassConfigProvider.vue'
import GlassInput from '../components/input/GlassInput.vue'
import GlassSelect from '../components/select/GlassSelect.vue'
import GlassTag from '../components/tag/GlassTag.vue'
import GlassAlert from '../components/alert/GlassAlert.vue'
import GlassButton from '../components/button/GlassButton.vue'
import {
  loadLocale,
  mergeLocaleMessages,
  registerLocaleLoader,
  setLocale,
  useI18n,
} from './index'
import type { GlassDictionary } from './types'

// 在组件 setup 中调用 useI18n，确保注入的是最近一层 ConfigProvider 的语言上下文
const LocaleConfirmButton = defineComponent({
  setup() {
    const { t } = useI18n()
    return () => h(GlassButton, { size: 'small' }, { default: () => t('common.confirm') })
  },
})

const meta = preview.meta({
  title: '国际化/I18n 中英文与动态词典',
  component: GlassConfigProvider,
  tags: ['autodocs'],
})

function renderLocalePanel(locale?: string, title = '继承外层/全局语言的面板') {
  return h(
    GlassConfigProvider,
    { locale, class: 'locale-demo-panel', style: 'flex:1;min-width:320px;padding:20px;border-radius:16px;' },
    {
      default: () => [
        h('h4', { style: 'margin:0 0 12px;font-size:14px;' }, title),
        h('div', { style: 'display:flex;flex-direction:column;gap:10px;align-items:flex-start;' }, [
          h(GlassInput, { clearable: true }),
          h(GlassInput, { type: 'password', modelValue: 'secret' }),
          h(GlassSelect, { options: [], clearable: true }),
          h(GlassAlert, { type: 'info', description: 'title 与 placeholder 未传参时走当前词典' }),
          h(LocaleConfirmButton),
        ]),
      ],
    },
  )
}

export const BilingualPanels = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:20px;flex-wrap:wrap;align-items:stretch;' }, [
      renderLocalePanel('zh-CN', '中文面板（locale="zh-CN"）'),
      renderLocalePanel('en-US', '英文面板（locale="en-US"，自动触发英文词典动态加载）'),
    ]),
})

export const GlobalDynamicSwitch = meta.story({
  render: () => {
    const { locale, t } = useI18n()
    const busy = ref(false)
    const switchTo = async (target: string) => {
      busy.value = true
      try {
        await setLocale(target)
      } finally {
        busy.value = false
      }
    }
    return () =>
      h('div', { style: 'display:flex;flex-direction:column;gap:16px;align-items:flex-start;' }, [
        h('div', { style: 'font-size:14px;' }, `当前全局语言：${locale.value} · common.confirm = ${t('common.confirm')}`),
        h('div', { style: 'display:flex;gap:12px;' }, [
          h(GlassButton, { loading: busy.value, onClick: () => switchTo('zh-CN') }, { default: () => '切换到中文 zh-CN' }),
          h(GlassButton, { loading: busy.value, onClick: () => switchTo('en-US') }, { default: () => '切换到英文 en-US（动态 import）' }),
        ]),
        renderLocalePanel(undefined, '继承全局语言的面板（未传 locale prop）'),
      ])
  },
})

export const CustomRemoteLoader = meta.story({
  render: () => {
    registerLocaleLoader('remote-en', async () => {
      // 模拟从后端接口按语言动态拉取 JSON 词典（替换为 fetch('/i18n/en-US.json') 即可）
      const base = await loadLocale('en-US')
      const merged: GlassDictionary = {
        ...base,
        common: { ...base.common, confirm: 'Confirm (Remote)' },
        input: { ...base.input, placeholder: 'Remote JSON placeholder…' },
      }
      return merged
    })

    const locale = ref('zh-CN')
    const loading = ref(false)
    const switchCustom = async (next: string) => {
      loading.value = true
      try {
        await loadLocale(next)
        locale.value = next
      } finally {
        loading.value = false
      }
    }

    return () =>
      h('div', { style: 'display:flex;flex-direction:column;gap:14px;align-items:flex-start;' }, [
        h('div', { style: 'font-size:14px;' }, `当前演示词典标识：${locale.value}`),
        h('div', { style: 'display:flex;gap:10px;' }, [
          h(GlassButton, { size: 'small', loading: loading.value, onClick: () => switchCustom('zh-CN') }, { default: () => '内置中文' }),
          h(GlassButton, { size: 'small', loading: loading.value, onClick: () => switchCustom('en-US') }, { default: () => '内置英文（分包）' }),
          h(GlassButton, { size: 'small', type: 'success', loading: loading.value, onClick: () => switchCustom('remote-en') }, { default: () => '自定义异步加载器词典' }),
        ]),
        h(GlassConfigProvider, { locale: locale.value }, {
          default: () => h('div', { style: 'display:flex;flex-direction:column;gap:10px;align-items:flex-start;' }, [
            h(GlassInput),
            h(LocaleConfirmButton),
          ]),
        }),
      ])
  },
})

export const MergePartialMessages = meta.story({
  render: () => {
    mergeLocaleMessages('zh-CN', {
      select: { placeholder: '请挑选指令码…', clear: '清空选择', noData: '无匹配指令' },
    })
    return () => renderLocalePanel('zh-CN', '词条覆盖合并（mergeLocaleMessages）后')
  },
})
