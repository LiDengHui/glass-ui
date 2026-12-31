import { h, ref } from 'vue'
import preview from '../../../../../.storybook/preview'
import GlassInfiniteScroll from './GlassInfiniteScroll.vue'

const listItems = (count: number) =>
  Array.from({ length: count }, (_, index) => `设备列表项 ${index + 1} · 双通道在线`)

function renderInfinite(args: Record<string, unknown>, initialCount = 12) {
  const items = ref(listItems(initialCount))
  const loading = ref(false)
  const finished = ref(false)
  const load = () => {
    if (loading.value || finished.value) return
    loading.value = true
    setTimeout(() => {
      const next = items.value.length + 6
      items.value = listItems(next)
      loading.value = false
      finished.value = next >= 30
    }, 160)
  }
  return () =>
    h(
      GlassInfiniteScroll,
      {
        ...args,
        loading: loading.value,
        finished: finished.value,
        onLoad: load,
      },
      {
        default: () =>
          items.value.map((label) =>
            h(
              'div',
              {
                style:
                  'padding:10px 12px;border-radius:8px;background:rgba(64,158,255,0.08);font-size:13px;',
              },
              label,
            ),
          ),
      },
    )
}

const meta = preview.meta({
  title: '数据展示/GlassInfiniteScroll 无限滚动',
  component: GlassInfiniteScroll,
  tags: ['autodocs'],
  args: {
    height: 180,
    distance: 60,
    disabled: false,
    loading: false,
    finished: false,
    immediate: false,
    size: 'default',
    glassTheme: undefined,
    color: undefined,
  },
})

export const Default = meta.story({
  args: {},
  render: (args) => renderInfinite(args),
})

export const Sizes = meta.story({
  render: () => () =>
    h('div', { style: 'display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;' }, [
      h(GlassInfiniteScroll, { size: 'small', height: 140, immediate: true }, {
        default: () => listItems(6).map((label) => h('div', { style: 'padding:6px 8px;' }, label)),
      }),
      h(GlassInfiniteScroll, { size: 'default', height: 180, immediate: true }, {
        default: () => listItems(8).map((label) => h('div', { style: 'padding:8px 10px;' }, label)),
      }),
      h(GlassInfiniteScroll, { size: 'large', height: 220, immediate: true }, {
        default: () => listItems(10).map((label) => h('div', { style: 'padding:10px 12px;' }, label)),
      }),
    ]),
})

export const LightGlass = meta.story({
  args: { glassTheme: 'light' },
  render: (args) => renderInfinite(args, 10),
})

export const DarkGlass = meta.story({
  args: { glassTheme: 'dark' },
  render: (args) =>
    renderInfinite(
      { ...args, style: 'background:rgba(12,17,30,0.5);' },
      10,
    ),
})

export const CustomColor = meta.story({
  args: { color: '#a855f7', glassTheme: 'dark' },
  render: (args) =>
    renderInfinite(
      { ...args, style: 'background:rgba(12,17,30,0.5);' },
      10,
    ),
})
