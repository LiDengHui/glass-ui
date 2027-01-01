<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  GlassAvatar,
  GlassBadge,
  GlassButton,
  GlassCalendar,
  GlassCard,
  GlassCarousel,
  GlassCarouselItem,
  GlassCollapse,
  GlassEmpty,
  GlassImage,
  GlassInfiniteScroll,
  GlassProgress,
  GlassScrollbar,
  GlassSkeleton,
  GlassTable,
  GlassTag,
  GlassTimeline,
  GlassTimelineItem,
  GlassTree,
  type GlassCollapseItem,
  type GlassTableColumn,
  type GlassTreeNode,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const carouselBase = ref(0)
const carouselOutside = ref(0)
const carouselVertical = ref(0)
const carouselHover = ref(0)

const collapse = ref<Array<string | number>>(['1'])
const collapseAccordion = ref<Array<string | number>>(['1'])

const calendarDate = ref(new Date(2026, 11, 31))
const calendarMonday = ref(new Date(2026, 11, 31))
const calendarNoToday = ref(new Date(2026, 11, 31))
const calendarDark = ref(new Date(2026, 11, 31))

const selectedKeys = ref<Array<string | number>>([])
const treeSelectedKeys = ref<Array<string | number>>([])
const treeValue = ref<string | number | ''>('sh')
const treeChecked = ref<Array<string | number>>(['sh', 'hz'])
const treeCollapsed = ref<string | number | ''>('sh')
const treeBordered = ref<string | number | ''>('hz')
const treeSmall = ref<string | number | ''>('bj')

const infinite = reactive({
  loading: false,
  finished: false,
  items: Array.from({ length: 6 }, (_, index) => `设备列表项 ${index + 1}`),
})

const previewImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#409eff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="480" height="300" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="30">Glass Image</text></svg>',
)}`

const avatarImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#409eff"/><circle cx="80" cy="62" r="30" fill="#ffffff" opacity="0.9"/><rect x="38" y="100" width="84" height="48" rx="24" fill="#ffffff" opacity="0.9"/></svg>',
)}`

const collapseItems: GlassCollapseItem[] = [
  { name: '1', title: '面板一', content: '折叠面板内容' },
  { name: '2', title: '面板二', content: '第二段折叠内容' },
  { name: '3', title: '禁用面板', content: '不可展开', disabled: true },
]

const treeData: GlassTreeNode[] = [
  {
    label: '华东区域',
    value: 'east',
    children: [
      { label: '上海', value: 'sh' },
      { label: '杭州', value: 'hz' },
    ],
  },
  {
    label: '华北区域',
    value: 'north',
    children: [{ label: '北京', value: 'bj' }],
  },
]

const flatColumns: GlassTableColumn[] = [
  { prop: 'name', label: '设备名称' },
  { prop: 'channel', label: '通道', align: 'center' },
  { prop: 'status', label: '状态', align: 'right' },
]

const sortableColumns: GlassTableColumn[] = [
  { prop: 'name', label: '设备名称', sortable: true },
  { prop: 'channel', label: '通道', sortable: true, align: 'center' },
  { prop: 'status', label: '状态', align: 'right' },
]

const flatData: Array<Record<string, unknown>> = [
  { id: 'a', name: '配网终端 A', channel: '双通道', status: '在线' },
  { id: 'b', name: '配网终端 B', channel: '单通道', status: '离线' },
  { id: 'c', name: '配网终端 C', channel: '双通道', status: '在线' },
]

const tableColumns: GlassTableColumn[] = [
  { prop: 'name', label: '区域 / 设备' },
  { prop: 'channel', label: '通道', align: 'center' },
  { prop: 'status', label: '状态', align: 'right' },
]

const tableData: Array<Record<string, unknown>> = [
  {
    id: 'east',
    name: '华东区域',
    channel: '—',
    status: '2 台在线',
    children: [
      { id: 'sh', name: '上海配网终端 A', channel: '双通道', status: '在线' },
      { id: 'hz', name: '杭州配网终端 B', channel: '单通道', status: '离线' },
    ],
  },
  {
    id: 'north',
    name: '华北区域',
    channel: '—',
    status: '1 台在线',
    children: [{ id: 'bj', name: '北京配网终端 C', channel: '双通道', status: '在线' }],
  },
]

function slideClass(n: number) {
  return ['docs-preview__slide--one', 'docs-preview__slide--two', 'docs-preview__slide--three'][
    (n - 1) % 3
  ]
}

function onInfiniteLoad() {
  if (infinite.loading || infinite.finished) return
  infinite.loading = true
  setTimeout(() => {
    const next = infinite.items.length + 3
    infinite.items = Array.from({ length: next }, (_, index) => `设备列表项 ${index + 1}`)
    infinite.loading = false
    infinite.finished = next >= 12
  }, 200)
}
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'avatar'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">形状</h4>
        <div class="docs-preview__row">
          <GlassAvatar shape="circle" alt="用户头像">GU</GlassAvatar>
          <GlassAvatar shape="square" alt="设备头像">GL</GlassAvatar>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassAvatar size="small">小</GlassAvatar>
          <GlassAvatar size="default">中</GlassAvatar>
          <GlassAvatar size="large">大</GlassAvatar>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">图片头像</h4>
        <div class="docs-preview__row">
          <GlassAvatar :src="avatarImage" alt="用户头像" />
          <GlassAvatar :src="avatarImage" shape="square" alt="方形头像" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassAvatar color="#a855f7">紫</GlassAvatar>
          <GlassAvatar color="#10b981">绿</GlassAvatar>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassAvatar glassTheme="dark">GU</GlassAvatar>
          <GlassAvatar glassTheme="dark" shape="square">GL</GlassAvatar>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'badge'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">数字徽标</h4>
        <div class="docs-preview__row">
          <GlassBadge :value="12" type="danger">
            <GlassAvatar>GU</GlassAvatar>
          </GlassBadge>
          <GlassBadge :value="128" :max="99" type="primary">
            <GlassButton size="small">消息</GlassButton>
          </GlassBadge>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">小红点</h4>
        <div class="docs-preview__row">
          <GlassBadge is-dot type="danger">
            <GlassAvatar>新</GlassAvatar>
          </GlassBadge>
          <GlassBadge is-dot type="success">
            <GlassButton size="small">在线</GlassButton>
          </GlassBadge>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">类型</h4>
        <div class="docs-preview__row">
          <GlassBadge :value="8" type="primary"><GlassAvatar>P</GlassAvatar></GlassBadge>
          <GlassBadge :value="8" type="success"><GlassAvatar>S</GlassAvatar></GlassBadge>
          <GlassBadge :value="8" type="warning"><GlassAvatar>W</GlassAvatar></GlassBadge>
          <GlassBadge :value="8" type="danger"><GlassAvatar>D</GlassAvatar></GlassBadge>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassBadge :value="6" size="small"><GlassAvatar size="small">小</GlassAvatar></GlassBadge>
          <GlassBadge :value="6" size="large"><GlassAvatar size="large">大</GlassAvatar></GlassBadge>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">隐藏与自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassBadge :value="5" hidden><GlassAvatar>隐</GlassAvatar></GlassBadge>
          <GlassBadge :value="5" color="#a855f7"><GlassAvatar>紫</GlassAvatar></GlassBadge>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'calendar'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础日历</h4>
        <GlassCalendar v-model="calendarDate" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">周一作为首日</h4>
        <GlassCalendar v-model="calendarMonday" :first-day-of-week="1" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">隐藏“今天”按钮</h4>
        <GlassCalendar v-model="calendarNoToday" :show-today="false" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">紧凑尺寸</h4>
        <GlassCalendar v-model="calendarDate" size="small" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色毛玻璃</h4>
        <div class="docs-demo__dark">
          <GlassCalendar v-model="calendarDark" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'card'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础卡片</h4>
        <GlassCard header="设备信息">
          <p class="docs-preview__text">型号 GLASS-UI-01 · 双通道</p>
        </GlassCard>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">带底部操作</h4>
        <GlassCard header="设备操作">
          <p class="docs-preview__text">对设备执行远程配置与重启。</p>
          <template #footer>
            <GlassButton size="small">查看详情</GlassButton>
          </template>
        </GlassCard>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">阴影模式</h4>
        <GlassCard header="悬浮阴影" shadow="hover"><p class="docs-preview__text">shadow="hover"</p></GlassCard>
        <GlassCard header="无阴影" shadow="never"><p class="docs-preview__text">shadow="never"</p></GlassCard>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与自定义颜色</h4>
        <GlassCard header="小尺寸" size="small"><p class="docs-preview__text">size="small"</p></GlassCard>
        <GlassCard header="紫色卡片" color="#a855f7"><p class="docs-preview__text">color="#a855f7"</p></GlassCard>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">仅内容卡片</h4>
        <GlassCard>
          <p class="docs-preview__text">无 header，仅内容区域，适合轻量信息展示。</p>
        </GlassCard>
      </section>
    </template>

    <template v-else-if="name === 'carousel'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础轮播</h4>
        <GlassCarousel v-model="carouselBase" :autoplay="false" height="140px" arrow="always" indicator-position="outside">
          <GlassCarouselItem v-for="n in 3" :key="n" :label="`Slide ${n}`">
            <div class="docs-preview__slide" :class="slideClass(n)">Slide {{ n }}</div>
          </GlassCarouselItem>
        </GlassCarousel>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">指示器在内</h4>
        <GlassCarousel v-model="carouselOutside" :autoplay="false" height="140px" arrow="never" indicator-position="inside">
          <GlassCarouselItem v-for="n in 3" :key="n" :label="`Slide ${n}`">
            <div class="docs-preview__slide" :class="slideClass(n)">Slide {{ n }}</div>
          </GlassCarouselItem>
        </GlassCarousel>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">纵向轮播</h4>
        <GlassCarousel v-model="carouselVertical" :autoplay="false" height="140px" direction="vertical" indicator-position="none">
          <GlassCarouselItem v-for="n in 3" :key="n">
            <div class="docs-preview__slide" :class="slideClass(n)">Vertical {{ n }}</div>
          </GlassCarouselItem>
        </GlassCarousel>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自动播放</h4>
        <GlassCarousel v-model="carouselBase" :autoplay="true" :interval="3000" height="140px" indicator-position="outside">
          <GlassCarouselItem v-for="n in 3" :key="n" :label="`Slide ${n}`">
            <div class="docs-preview__slide" :class="slideClass(n)">Auto {{ n }}</div>
          </GlassCarouselItem>
        </GlassCarousel>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停切换</h4>
        <GlassCarousel v-model="carouselHover" :autoplay="false" height="140px" trigger="hover" arrow="hover" indicator-position="outside">
          <GlassCarouselItem v-for="n in 3" :key="n" :label="`Slide ${n}`">
            <div class="docs-preview__slide" :class="slideClass(n)">Hover {{ n }}</div>
          </GlassCarouselItem>
        </GlassCarousel>
      </section>
    </template>

    <template v-else-if="name === 'collapse'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础折叠面板</h4>
        <GlassCollapse v-model="collapse" :items="collapseItems" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">手风琴模式</h4>
        <GlassCollapse v-model="collapseAccordion" :items="collapseItems" accordion />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassCollapse v-model="collapse" :items="collapseItems.slice(0, 2)" size="small" />
        <GlassCollapse v-model="collapse" :items="collapseItems.slice(0, 2)" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassCollapse v-model="collapse" :items="collapseItems.slice(0, 2)" color="#a855f7" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassCollapse v-model="collapse" :items="collapseItems.slice(0, 2)" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'empty'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础空状态</h4>
        <GlassEmpty />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义描述与操作</h4>
        <GlassEmpty description="暂无设备">
          <GlassButton size="small">刷新列表</GlassButton>
        </GlassEmpty>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassEmpty size="small" description="Small 空状态" />
        <GlassEmpty size="large" description="Large 空状态" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassEmpty color="#a855f7" description="紫色空状态" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassEmpty glassTheme="dark" description="深色空状态" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'image'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础图片</h4>
        <GlassImage :src="previewImage" alt="Glass Image 示例" :width="220" :height="130" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">填充模式</h4>
        <div class="docs-preview__row">
          <GlassImage :src="previewImage" alt="cover" fit="cover" :width="120" :height="80" />
          <GlassImage :src="previewImage" alt="contain" fit="contain" :width="120" :height="80" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">点击预览大图</h4>
        <GlassImage
          :src="previewImage"
          alt="可预览图片"
          :width="180"
          :height="110"
          :preview-src-list="[previewImage]"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">懒加载</h4>
        <GlassImage :src="previewImage" alt="懒加载图片" :width="180" :height="110" lazy />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">不同尺寸</h4>
        <div class="docs-preview__row">
          <GlassImage :src="previewImage" alt="small" :width="90" :height="60" />
          <GlassImage :src="previewImage" alt="large" :width="160" :height="100" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'infinite-scroll'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">滚动到底自动加载</h4>
        <GlassInfiniteScroll
          :height="150"
          :loading="infinite.loading"
          :finished="infinite.finished"
          @load="onInfiniteLoad"
        >
          <div v-for="item in infinite.items" :key="item" class="docs-preview__list-item">
            {{ item }}
          </div>
        </GlassInfiniteScroll>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">加载中状态</h4>
        <GlassInfiniteScroll :height="110" :loading="true">
          <div v-for="i in 3" :key="i" class="docs-preview__list-item">设备列表项 {{ i }}</div>
        </GlassInfiniteScroll>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">已全部加载</h4>
        <GlassInfiniteScroll :height="110" :finished="true" finished-text="没有更多设备了">
          <div v-for="i in 3" :key="i" class="docs-preview__list-item">设备列表项 {{ i }}</div>
        </GlassInfiniteScroll>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用滚动加载</h4>
        <GlassInfiniteScroll :height="110" :disabled="true">
          <div v-for="i in 3" :key="i" class="docs-preview__list-item">设备列表项 {{ i }}</div>
        </GlassInfiniteScroll>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义提示文案</h4>
        <GlassInfiniteScroll :height="110" :loading="true" loading-text="正在加载设备...">
          <div v-for="i in 3" :key="i" class="docs-preview__list-item">设备列表项 {{ i }}</div>
        </GlassInfiniteScroll>
      </section>
    </template>

    <template v-else-if="name === 'scrollbar'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础用法</h4>
        <div style="max-width: 280px">
          <GlassScrollbar :height="160">
            <div v-for="i in 14" :key="i" class="docs-preview__list-item">设备记录 {{ i }}</div>
          </GlassScrollbar>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停显示与滚动显示</h4>
        <div class="docs-preview__row">
          <div style="width: 220px">
            <GlassScrollbar :height="140" visibility="hover">
              <div v-for="i in 12" :key="i" class="docs-preview__list-item">悬停记录 {{ i }}</div>
            </GlassScrollbar>
          </div>
          <div style="width: 220px">
            <GlassScrollbar :height="140" visibility="scroll">
              <div v-for="i in 12" :key="i" class="docs-preview__list-item">滚动记录 {{ i }}</div>
            </GlassScrollbar>
          </div>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与滑块尺寸</h4>
        <div style="max-width: 280px">
          <GlassScrollbar :height="140" :min-thumb-size="36" color="#a855f7">
            <div v-for="i in 12" :key="i" class="docs-preview__list-item">强调色记录 {{ i }}</div>
          </GlassScrollbar>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'progress'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">线形进度</h4>
        <GlassProgress :percentage="62" />
        <GlassProgress :percentage="100" status="success" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">圆形进度</h4>
        <div class="docs-preview__row">
          <GlassProgress :percentage="62" type="circle" />
          <GlassProgress :percentage="100" type="circle" status="success" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">状态</h4>
        <GlassProgress :percentage="45" status="warning" />
        <GlassProgress :percentage="45" status="exception" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">隐藏文字与自定义颜色</h4>
        <GlassProgress :percentage="60" :show-text="false" />
        <GlassProgress :percentage="60" color="#a855f7" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark">
          <GlassProgress :percentage="62" glassTheme="dark" />
          <GlassProgress :percentage="62" type="circle" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'skeleton'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础骨架屏</h4>
        <GlassSkeleton :rows="3" :loading="true" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">头像与标题</h4>
        <GlassSkeleton :rows="2" avatar title :loading="true" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">关闭动画</h4>
        <GlassSkeleton :rows="3" :animated="false" :loading="true" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassSkeleton :rows="2" size="small" :loading="true" />
        <GlassSkeleton :rows="2" size="large" :loading="true" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">加载完成后展示内容</h4>
        <GlassSkeleton :rows="2" :loading="false">
          <p class="docs-preview__text">加载完成后的真实内容。</p>
        </GlassSkeleton>
      </section>
    </template>

    <template v-else-if="name === 'table'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">基础表格</h4>
        <GlassTable :data="flatData" :columns="flatColumns" row-key="id" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">斑马纹与边框</h4>
        <GlassTable :data="flatData" :columns="flatColumns" row-key="id" stripe border />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">可排序列</h4>
        <GlassTable :data="flatData" :columns="sortableColumns" row-key="id" @sort-change="() => {}" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">树形数据与多选</h4>
        <GlassTable
          v-model:selected-keys="treeSelectedKeys"
          :data="tableData"
          :columns="tableColumns"
          row-key="id"
          children-key="children"
          default-expand-all
          selection
        />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">空数据</h4>
        <GlassTable :data="[]" :columns="flatColumns" empty-text="暂无设备数据" />
      </section>
    </template>

    <template v-else-if="name === 'tag'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">类型</h4>
        <div class="docs-preview__row">
          <GlassTag>默认</GlassTag>
          <GlassTag type="primary">主要</GlassTag>
          <GlassTag type="success">成功</GlassTag>
          <GlassTag type="warning">警告</GlassTag>
          <GlassTag type="danger">危险</GlassTag>
          <GlassTag type="info">信息</GlassTag>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">圆角与尺寸</h4>
        <div class="docs-preview__row">
          <GlassTag round type="success">圆角标签</GlassTag>
          <GlassTag size="small">Small</GlassTag>
          <GlassTag size="large">Large</GlassTag>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">可关闭</h4>
        <div class="docs-preview__row">
          <GlassTag closable type="primary">编辑中</GlassTag>
          <GlassTag closable type="warning" round>待处理</GlassTag>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassTag color="#a855f7">紫色标签</GlassTag>
          <GlassTag color="#0ea5e9" round>天蓝标签</GlassTag>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassTag glassTheme="dark" type="success">在线</GlassTag>
          <GlassTag glassTheme="dark" type="warning" round>待处理</GlassTag>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'timeline'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础时间线</h4>
        <GlassTimeline>
          <GlassTimelineItem timestamp="2026-12-31 09:30" type="success">设备配网完成</GlassTimelineItem>
          <GlassTimelineItem timestamp="2026-12-31 10:15" type="primary">同步通道参数</GlassTimelineItem>
          <GlassTimelineItem timestamp="2026-12-31 11:00" type="warning">等待设备上线</GlassTimelineItem>
        </GlassTimeline>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">空心节点</h4>
        <GlassTimeline>
          <GlassTimelineItem timestamp="2026-12-31 09:30" type="success" hollow>检查设备</GlassTimelineItem>
          <GlassTimelineItem timestamp="2026-12-31 10:15" type="primary" hollow>下发配置</GlassTimelineItem>
        </GlassTimeline>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">节点大小与图标</h4>
        <GlassTimeline>
          <GlassTimelineItem timestamp="09:30" type="success" node-size="large">大节点</GlassTimelineItem>
          <GlassTimelineItem timestamp="10:15" type="primary" icon="ep:setting">图标节点</GlassTimelineItem>
        </GlassTimeline>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与深色背景</h4>
        <GlassTimeline>
          <GlassTimelineItem timestamp="09:30" color="#a855f7">自定义颜色节点</GlassTimelineItem>
          <GlassTimelineItem timestamp="10:15" type="success">完成节点</GlassTimelineItem>
        </GlassTimeline>
        <div class="docs-demo__dark">
          <GlassTimeline>
            <GlassTimelineItem timestamp="09:30" glassTheme="dark" type="success">深色节点</GlassTimelineItem>
            <GlassTimelineItem timestamp="10:15" glassTheme="dark" type="primary">深色节点</GlassTimelineItem>
          </GlassTimeline>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">时间戳位置与反向</h4>
        <GlassTimeline reverse>
          <GlassTimelineItem timestamp="09:30" placement="top" type="success">时间在上方</GlassTimelineItem>
          <GlassTimelineItem timestamp="10:15" placement="bottom" type="primary">时间在下方</GlassTimelineItem>
        </GlassTimeline>
      </section>
    </template>

    <template v-else-if="name === 'tree'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础树形控件</h4>
        <GlassTree v-model="treeValue" :data="treeData" default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">复选多选</h4>
        <GlassTree v-model="treeChecked" :data="treeData" show-checkbox default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">默认折叠与边框</h4>
        <GlassTree v-model="treeCollapsed" :data="treeData" bordered />
        <GlassTree v-model="treeBordered" :data="treeData" bordered default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassTree v-model="treeValue" :data="treeData" color="#a855f7" default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与禁用</h4>
        <GlassTree v-model="treeSmall" :data="treeData" size="small" default-expand-all />
        <GlassTree v-model="treeValue" :data="treeData" disabled default-expand-all />
      </section>
    </template>
  </div>
</template>
