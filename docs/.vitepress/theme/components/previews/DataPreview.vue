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

const carousel = ref(0)
const collapse = ref<Array<string | number>>(['1'])
const calendarDate = ref(new Date(2026, 11, 31))
const selectedKeys = ref<Array<string | number>>([])
const treeValue = ref<string | number | ''>('sh')
const checkedKeys = ref<Array<string | number>>(['sh', 'hz'])
const infinite = reactive({
  loading: false,
  finished: false,
  items: Array.from({ length: 6 }, (_, index) => `设备列表项 ${index + 1}`),
})

const previewImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#409eff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="480" height="300" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="30">Glass Image</text></svg>',
)}`

const collapseItems: GlassCollapseItem[] = [
  { name: '1', title: '面板一', content: '折叠面板内容' },
  { name: '2', title: '面板二', content: '第二段折叠内容' },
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

const tableColumns: GlassTableColumn[] = [
  { prop: 'name', label: '设备名称' },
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
  <div class="docs-preview__stack">
    <template v-if="name === 'avatar'">
      <div class="docs-preview__row">
        <GlassAvatar shape="circle" alt="用户头像">GU</GlassAvatar>
        <GlassAvatar shape="square" size="large">方</GlassAvatar>
        <GlassAvatar size="small">小</GlassAvatar>
      </div>
    </template>

    <template v-else-if="name === 'badge'">
      <div class="docs-preview__row">
        <GlassBadge :value="12" type="danger">
          <GlassAvatar>GU</GlassAvatar>
        </GlassBadge>
        <GlassBadge is-dot type="success">
          <GlassAvatar>新</GlassAvatar>
        </GlassBadge>
        <GlassBadge :value="128" :max="99">
          <GlassButton size="small">消息</GlassButton>
        </GlassBadge>
      </div>
    </template>

    <template v-else-if="name === 'calendar'">
      <GlassCalendar v-model="calendarDate" />
    </template>

    <template v-else-if="name === 'card'">
      <GlassCard header="设备信息">
        <p class="docs-preview__text">型号 GLASS-UI-01 · 双通道</p>
        <template #footer>
          <GlassButton size="small">查看详情</GlassButton>
        </template>
      </GlassCard>
    </template>

    <template v-else-if="name === 'carousel'">
      <GlassCarousel
        v-model="carousel"
        :autoplay="false"
        height="200px"
        arrow="always"
        indicator-position="outside"
      >
        <GlassCarouselItem label="Slide 1">
          <div class="docs-preview__slide docs-preview__slide--one">Slide 1</div>
        </GlassCarouselItem>
        <GlassCarouselItem label="Slide 2">
          <div class="docs-preview__slide docs-preview__slide--two">Slide 2</div>
        </GlassCarouselItem>
        <GlassCarouselItem label="Slide 3">
          <div class="docs-preview__slide docs-preview__slide--three">Slide 3</div>
        </GlassCarouselItem>
      </GlassCarousel>
    </template>

    <template v-else-if="name === 'collapse'">
      <GlassCollapse v-model="collapse" :items="collapseItems" />
    </template>

    <template v-else-if="name === 'empty'">
      <GlassEmpty description="暂无设备">
        <GlassButton size="small">刷新列表</GlassButton>
      </GlassEmpty>
    </template>

    <template v-else-if="name === 'image'">
      <GlassImage
        :src="previewImage"
        alt="Glass Image 示例"
        :width="240"
        :height="140"
        :preview-src-list="[previewImage]"
      />
    </template>

    <template v-else-if="name === 'infinite-scroll'">
      <GlassInfiniteScroll
        :height="180"
        :loading="infinite.loading"
        :finished="infinite.finished"
        @load="onInfiniteLoad"
      >
        <div
          v-for="item in infinite.items"
          :key="item"
          class="docs-preview__list-item"
        >
          {{ item }}
        </div>
      </GlassInfiniteScroll>
    </template>

    <template v-else-if="name === 'progress'">
      <div class="docs-preview__stack">
        <GlassProgress :percentage="62" status="success" />
        <GlassProgress :percentage="62" type="circle" />
      </div>
    </template>

    <template v-else-if="name === 'skeleton'">
      <GlassSkeleton :rows="3" avatar title :loading="true" />
    </template>

    <template v-else-if="name === 'table'">
      <GlassTable
        v-model:selected-keys="selectedKeys"
        :data="tableData"
        :columns="tableColumns"
        row-key="id"
        children-key="children"
        default-expand-all
        selection
        stripe
        border
      />
    </template>

    <template v-else-if="name === 'tag'">
      <div class="docs-preview__row">
        <GlassTag>默认</GlassTag>
        <GlassTag type="success" round>成功</GlassTag>
        <GlassTag type="warning">警告</GlassTag>
        <GlassTag type="danger">危险</GlassTag>
        <GlassTag closable>可关闭</GlassTag>
      </div>
    </template>

    <template v-else-if="name === 'timeline'">
      <GlassTimeline>
        <GlassTimelineItem timestamp="2026-12-31 09:30" type="success">
          设备配网完成
        </GlassTimelineItem>
        <GlassTimelineItem timestamp="2026-12-31 10:15" type="primary" hollow>
          同步通道参数
        </GlassTimelineItem>
        <GlassTimelineItem timestamp="2026-12-31 11:00" type="warning">
          等待设备上线
        </GlassTimelineItem>
      </GlassTimeline>
    </template>

    <template v-else-if="name === 'tree'">
      <div class="docs-preview__grid">
        <GlassTree v-model="treeValue" :data="treeData" default-expand-all />
        <GlassTree v-model="checkedKeys" :data="treeData" show-checkbox default-expand-all />
      </div>
    </template>
  </div>
</template>
