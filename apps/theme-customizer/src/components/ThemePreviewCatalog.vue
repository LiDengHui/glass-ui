<script setup lang="ts">
import { reactive } from 'vue'
import {
  GlassAlert,
  GlassAvatar,
  GlassBacktop,
  GlassBadge,
  GlassBreadcrumb,
  GlassButton,
  GlassCard,
  GlassCarousel,
  GlassCarouselItem,
  GlassCalendar,
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassCollapse,
  GlassConfigProvider,
  GlassDialog,
  GlassDivider,
  GlassDrawer,
  GlassDropdown,
  GlassEmpty,
  GlassForm,
  GlassFormItem,
  GlassIcon,
  GlassImage,
  GlassInfiniteScroll,
  GlassInput,
  GlassInputNumber,
  GlassLink,
  GlassLoading,
  GlassMenu,
  GlassMessage,
  GlassNotification,
  GlassPagination,
  GlassPopover,
  GlassPopconfirm,
  GlassProgress,
  GlassRadio,
  GlassRadioGroup,
  GlassRate,
  GlassResult,
  GlassScrollbar,
  GlassSegmented,
  GlassSelect,
  GlassSkeleton,
  GlassSlider,
  GlassSpace,
  GlassSteps,
  GlassSwitch,
  GlassTable,
  GlassTabs,
  GlassTag,
  GlassTimeline,
  GlassTimelineItem,
  GlassTooltip,
  GlassTree,
  GlassTreeSelect,
  type GlassCheckboxValue,
  type GlassCollapseItem,
  type GlassDropdownItem,
  type GlassMenuKey,
  type GlassMenuItem,
  type GlassRadioValue,
  type GlassSelectModelValue,
  type GlassTabItem,
  type GlassTableColumn,
  type GlassTreeNode,
  type GlassTreeSelectValue,
} from '@dhlx/glass-ui'
import { useThemeCustomizerContext } from '../theme/context'
import { PREVIEW_SCOPE } from '../theme/fields'

const { previewTheme, previewSize } = useThemeCustomizerContext()

const preview = reactive<{
  name: string
  inputNumber: number
  channel: string | number | ''
  enabled: boolean
  level: number
  checkbox: boolean
  checkboxGroup: GlassCheckboxValue[]
  radio: GlassRadioValue
  rate: number
  tab: string
  tabLine: string
  tabCard: string
  collapse: Array<string | number>
  segmented: string | number
  treeValue: string | number | ''
  treeSelect: string | number | ''
  page: number
  menu: GlassMenuKey
  selectedKeys: Array<string | number>
  dialogVisible: boolean
  drawerVisible: boolean
  messageVisible: boolean
  notificationVisible: boolean
  carousel: number
  calendarDate: Date
  infiniteItems: string[]
  infiniteLoading: boolean
  infiniteFinished: boolean
}>({
  name: '配网终端 A',
  inputNumber: 8,
  channel: 'dual',
  enabled: true,
  level: 62,
  checkbox: true,
  checkboxGroup: ['a'],
  radio: 'a',
  rate: 3.5,
  tab: 'info',
  tabLine: 'info',
  tabCard: 'info',
  collapse: ['1'],
  segmented: 'week',
  treeValue: 'sh',
  treeSelect: 'sh',
  page: 1,
  menu: 'device-list',
  selectedKeys: [],
  dialogVisible: false,
  drawerVisible: false,
  messageVisible: true,
  notificationVisible: true,
  carousel: 0,
  calendarDate: new Date(2026, 11, 31),
  infiniteItems: Array.from({ length: 6 }, (_, index) => `设备列表项 ${index + 1}`),
  infiniteLoading: false,
  infiniteFinished: false,
})

const formModel = reactive({ name: '' })

const previewImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#409eff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="480" height="300" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="30">Glass Image</text></svg>',
)}`

const channelOptions = [
  { label: '单通道', value: 'single' },
  { label: '双通道', value: 'dual' },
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
    children: [
      { label: '北京', value: 'bj' },
      { label: '天津', value: 'tj', disabled: true },
    ],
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

const collapseItems: GlassCollapseItem[] = [
  { name: '1', title: '面板一', content: '折叠面板内容' },
  { name: '2', title: '面板二', content: '第二段折叠内容' },
]

const tabItems: GlassTabItem[] = [
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel' },
  { label: '配网参数', name: 'wifi' },
]

const segmentedOptions = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]

const stepItems = [{ title: '填写信息' }, { title: '校验配置' }, { title: '提交完成' }]

const breadcrumbItems = [
  { label: '首页', href: '#preview' },
  { label: '设备管理', href: '#preview' },
  { label: '配网终端 A' },
]

const dropdownItems: GlassDropdownItem[] = [
  { label: '查看详情', command: 'view', icon: 'ep:view' },
  { label: '编辑配置', command: 'edit', icon: 'ep:edit' },
  { label: '删除设备', command: 'delete', icon: 'ep:delete', divided: true },
]

const menuItems: GlassMenuItem[] = [
  { key: 'dashboard', label: '工作台', icon: 'ep:grid' },
  {
    key: 'devices',
    label: '设备管理',
    icon: 'ep:box',
    children: [
      { key: 'device-list', label: '设备列表', icon: 'ep:document' },
      {
        key: 'device-group',
        label: '分组配置',
        icon: 'ep:folder',
        children: [
          { key: 'group-east', label: '华东分组' },
          { key: 'group-north', label: '华北分组' },
          { key: 'group-archived', label: '已归档分组', disabled: true },
        ],
      },
    ],
  },
  {
    key: 'reports',
    label: '报表中心',
    icon: 'ep:files',
    children: [
      { key: 'report-usage', label: '用量统计' },
      { key: 'report-alarm', label: '告警记录' },
    ],
  },
  { key: 'firmware', label: '固件升级', icon: 'ep:upload', divided: true },
]

function onChannelChange(value: GlassSelectModelValue) {
  preview.channel = Array.isArray(value) ? value[0] ?? '' : value
}

function onTreeSelectChange(value: GlassTreeSelectValue) {
  preview.treeSelect = Array.isArray(value) ? value[0] ?? '' : value
}

function onTreeChange(value: string | number | '' | Array<string | number>) {
  preview.treeValue = Array.isArray(value) ? value[0] ?? '' : value
}

function onInfiniteLoad() {
  if (preview.infiniteLoading || preview.infiniteFinished) return
  preview.infiniteLoading = true
  setTimeout(() => {
    const next = preview.infiniteItems.length + 3
    preview.infiniteItems = Array.from({ length: next }, (_, index) => `设备列表项 ${index + 1}`)
    preview.infiniteLoading = false
    preview.infiniteFinished = next >= 12
  }, 200)
}
</script>

<template>
  <div :id="PREVIEW_SCOPE.slice(1)" class="tc-preview-scope">
    <GlassCard class="tc-card tc-preview-card" header="实时预览（全部组件）">
      <div class="tc-preview" :class="`is-${previewTheme}`">
        <GlassConfigProvider :theme="previewTheme" :size="previewSize">
          <div class="tc-preview-content">
            <section class="tc-preview-section">
              <h4 class="tc-section-heading">基础组件 · Button / Icon / Link / Tag / Badge / Avatar / Space / Divider / Progress</h4>
              <div class="tc-preview-row">
                <GlassButton>主要按钮</GlassButton>
                <GlassButton type="success" icon="ep:check">成功</GlassButton>
                <GlassButton type="warning" icon="ep:warning">警告</GlassButton>
                <GlassButton type="danger" icon="ep:delete">删除</GlassButton>
                <GlassButton type="info" round>次要操作</GlassButton>
                <GlassButton loading>加载中</GlassButton>
              </div>
              <div class="tc-preview-row">
                <GlassIcon icon="ep:search" />
                <GlassIcon icon="ep:setting" />
                <GlassIcon icon="ep:view" />
                <GlassIcon icon="ep:star-filled" />
                <GlassLink href="#preview">GlassLink 链接</GlassLink>
                <GlassTag>默认</GlassTag>
                <GlassTag type="success" round>成功</GlassTag>
                <GlassTag type="warning">警告</GlassTag>
                <GlassTag type="danger">危险</GlassTag>
                <GlassTag closable>可关闭</GlassTag>
                <GlassBadge :value="12">
                  <GlassAvatar>GU</GlassAvatar>
                </GlassBadge>
                <GlassAvatar shape="square">方</GlassAvatar>
                <GlassSpace>
                  <GlassTag>Space A</GlassTag>
                  <GlassTag>Space B</GlassTag>
                </GlassSpace>
              </div>
              <GlassDivider>Divider 分割线</GlassDivider>
              <div class="tc-preview-row">
                <GlassProgress :percentage="preview.level" status="success" />
                <GlassProgress :percentage="preview.level" type="circle" />
              </div>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">表单组件 · Input / InputNumber / Select / Switch / Slider / Checkbox / Radio / Rate / Form / TreeSelect</h4>
              <div class="tc-preview-grid">
                <GlassInput
                  v-model="preview.name"
                  prefix-icon="ep:search"
                  clearable
                  placeholder="Input 输入框"
                />
                <GlassInputNumber v-model="preview.inputNumber" :min="0" :max="99" />
                <GlassSelect
                  :model-value="preview.channel"
                  :options="channelOptions"
                  clearable
                  placeholder="Select 选择器"
                  @update:model-value="onChannelChange"
                />
                <GlassTreeSelect
                  :model-value="preview.treeSelect"
                  :data="treeData"
                  default-expand-all
                  clearable
                  placeholder="TreeSelect 树形选择"
                  :teleport-to="PREVIEW_SCOPE"
                  @update:model-value="onTreeSelectChange"
                />
              </div>
              <div class="tc-preview-grid tc-preview-controls">
                <div class="tc-preview-inline">
                  <GlassSwitch v-model="preview.enabled" />
                  <span>Switch 开关</span>
                </div>
                <GlassSlider v-model="preview.level" />
                <div class="tc-preview-inline">
                  <GlassCheckbox v-model="preview.checkbox" label="Checkbox 复选" />
                </div>
                <GlassCheckboxGroup v-model="preview.checkboxGroup">
                  <GlassCheckbox value="a" label="选项 A" />
                  <GlassCheckbox value="b" label="选项 B" />
                </GlassCheckboxGroup>
                <GlassRadioGroup v-model="preview.radio">
                  <GlassRadio value="a" label="单选框 A" />
                  <GlassRadio value="b" label="单选框 B" />
                </GlassRadioGroup>
                <GlassRate v-model="preview.rate" allow-half show-score />
              </div>
              <GlassForm :model="formModel" label-position="left" label-width="76px">
                <GlassFormItem prop="name" label="Form 表单">
                  <GlassInput v-model="formModel.name" clearable placeholder="FormItem + Input" />
                </GlassFormItem>
              </GlassForm>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">数据展示 · Card / Collapse / Tree / Skeleton / Empty / Result / Table / Pagination</h4>
              <div class="tc-preview-grid">
                <GlassCard header="Card 卡片">
                  <p class="tc-preview-text">Card 内容区域</p>
                </GlassCard>
                <GlassCollapse v-model="preview.collapse" :items="collapseItems" />
                <GlassTree
                  :data="treeData"
                  :model-value="preview.treeValue"
                  default-expand-all
                  @update:model-value="onTreeChange"
                />
              </div>
              <div class="tc-preview-grid">
                <GlassSkeleton :rows="2" title />
                <GlassEmpty description="Empty 空状态" />
                <GlassResult status="success" title="Result 结果" sub-title="操作成功" />
              </div>
              <GlassTable
                v-model:selected-keys="preview.selectedKeys"
                :data="tableData"
                :columns="tableColumns"
                row-key="id"
                children-key="children"
                default-expand-all
                selection
                stripe
                border
              />
              <div class="tc-preview-row">
                <GlassPagination v-model:current-page="preview.page" :total="48" :page-size="10" />
              </div>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">导航组件 · Tabs / Segmented / Breadcrumb / Steps / Dropdown / Menu / Backtop</h4>
              <div class="tc-preview-row">
                <GlassTabs v-model="preview.tab" :items="tabItems" closable addable />
                <GlassSegmented v-model="preview.segmented" :options="segmentedOptions" />
              </div>
              <div class="tc-preview-row">
                <GlassTabs v-model="preview.tabLine" :items="tabItems" type="line" />
                <GlassTabs v-model="preview.tabCard" :items="tabItems" type="card" closable addable />
              </div>
              <GlassBreadcrumb :items="breadcrumbItems" />
              <GlassSteps :items="stepItems" :active="1" />
              <GlassMenu
                v-model="preview.menu"
                :items="menuItems"
                :default-open-keys="['devices', 'device-group']"
              />
              <div class="tc-preview-row">
                <GlassDropdown :items="dropdownItems" :teleport-to="PREVIEW_SCOPE">
                  <GlassButton type="info" icon="ep:more-filled">
                    Dropdown 下拉
                  </GlassButton>
                </GlassDropdown>
                <GlassBacktop :visibility-height="0" />
              </div>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">反馈组件 · Alert / Tooltip / Popover / Dialog / Drawer / Message / Notification / Loading</h4>
              <GlassAlert
                type="success"
                title="Alert 警告"
                description="毛玻璃提示内容"
                :closable="false"
              />
              <div class="tc-preview-row">
                <GlassTooltip content="Tooltip 文字提示" :teleport-to="PREVIEW_SCOPE">
                  <GlassButton type="info">Tooltip 提示</GlassButton>
                </GlassTooltip>
                <GlassPopover
                  title="Popover 标题"
                  content="Popover 气泡内容"
                  :teleport-to="PREVIEW_SCOPE"
                >
                  <GlassButton type="info">Popover 气泡</GlassButton>
                </GlassPopover>
                <GlassButton type="info" @click="preview.dialogVisible = true">
                  Dialog 对话框
                </GlassButton>
                <GlassButton type="info" @click="preview.drawerVisible = true">
                  Drawer 抽屉
                </GlassButton>
                <GlassLoading text="Loading 加载" />
              </div>
              <div class="tc-preview-row">
                <GlassMessage
                  v-if="preview.messageVisible"
                  message="Message 消息提示"
                  type="success"
                  @close="preview.messageVisible = false"
                />
                <GlassButton
                  v-else
                  type="info"
                  @click="preview.messageVisible = true"
                >
                  显示 Message
                </GlassButton>
                <GlassNotification
                  v-if="preview.notificationVisible"
                  title="Notification 通知"
                  message="通知正文"
                  type="info"
                  @close="preview.notificationVisible = false"
                />
                <GlassButton
                  v-else
                  type="info"
                  @click="preview.notificationVisible = true"
                >
                  显示 Notification
                </GlassButton>
              </div>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">Others · Popconfirm / Carousel / Timeline / Calendar / Image / InfiniteScroll / Scrollbar</h4>
              <div class="tc-preview-row">
                <GlassPopconfirm
                  title="Popconfirm 确认"
                  content="确认执行该操作吗？"
                  :teleport-to="PREVIEW_SCOPE"
                >
                  <GlassButton type="danger">Popconfirm 确认</GlassButton>
                </GlassPopconfirm>
                <GlassTimeline>
                  <GlassTimelineItem timestamp="2026-12-31 09:30" type="success">
                    设备配网完成
                  </GlassTimelineItem>
                  <GlassTimelineItem timestamp="2026-12-31 10:15" type="primary" hollow>
                    同步通道参数
                  </GlassTimelineItem>
                </GlassTimeline>
              </div>
              <div class="tc-preview-grid">
                <GlassCarousel
                  v-model="preview.carousel"
                  :autoplay="false"
                  height="160px"
                  arrow="always"
                  indicator-position="outside"
                >
                  <GlassCarouselItem label="Slide 1">
                    <div class="tc-preview-slide is-one">Slide 1</div>
                  </GlassCarouselItem>
                  <GlassCarouselItem label="Slide 2">
                    <div class="tc-preview-slide is-two">Slide 2</div>
                  </GlassCarouselItem>
                  <GlassCarouselItem label="Slide 3">
                    <div class="tc-preview-slide is-three">Slide 3</div>
                  </GlassCarouselItem>
                </GlassCarousel>
                <GlassCalendar v-model="preview.calendarDate" />
              </div>
              <div class="tc-preview-grid">
                <GlassImage
                  :src="previewImage"
                  alt="Glass Image 示例"
                  :width="180"
                  :height="110"
                  :preview-src-list="[previewImage]"
                  :preview-teleport-to="PREVIEW_SCOPE"
                />
                <GlassInfiniteScroll
                  :height="140"
                  :loading="preview.infiniteLoading"
                  :finished="preview.infiniteFinished"
                  @load="onInfiniteLoad"
                >
                  <div v-for="item in preview.infiniteItems" :key="item" class="tc-preview-infinite-item">
                    {{ item }}
                  </div>
                </GlassInfiniteScroll>
                <GlassScrollbar :height="140">
                  <div v-for="i in 10" :key="i" class="tc-preview-infinite-item">
                    Scrollbar 记录 {{ i }}
                  </div>
                </GlassScrollbar>
              </div>
            </section>

            <section class="tc-preview-section">
              <h4 class="tc-section-heading">全局配置 · ConfigProvider</h4>
              <GlassConfigProvider>
                <div class="tc-preview-row">
                  <GlassButton>ConfigProvider 继承按钮</GlassButton>
                  <GlassTag type="primary" round>ConfigProvider 继承</GlassTag>
                </div>
              </GlassConfigProvider>
            </section>

            <GlassDialog
              v-model="preview.dialogVisible"
              title="Dialog 对话框预览"
              :width="420"
              :teleport-to="PREVIEW_SCOPE"
            >
              <p class="tc-preview-text">Dialog 内容随主题变量实时变化。</p>
              <template #footer="{ close }">
                <GlassButton type="info" @click="close">关闭</GlassButton>
              </template>
            </GlassDialog>

            <GlassDrawer
              v-model="preview.drawerVisible"
              title="Drawer 抽屉预览"
              side="right"
              :drawer-size="320"
              :teleport-to="PREVIEW_SCOPE"
            >
              <p class="tc-preview-text">Drawer 内容随主题变量实时变化。</p>
            </GlassDrawer>
          </div>
        </GlassConfigProvider>
      </div>
    </GlassCard>
  </div>
</template>

<style lang="scss" scoped>
.tc-preview {
  border-radius: var(--glass-radius);
  padding: var(--glass-space-xl);
  border: var(--glass-border-width) solid var(--glass-border-color);

  &.is-light {
    background:
      radial-gradient(circle at 15% 25%, rgba(77, 124, 255, 0.55), transparent 38%),
      radial-gradient(circle at 85% 20%, rgba(236, 72, 153, 0.48), transparent 38%),
      radial-gradient(circle at 55% 85%, rgba(6, 182, 212, 0.52), transparent 42%),
      radial-gradient(circle at 90% 85%, rgba(249, 115, 22, 0.4), transparent 32%),
      #eef2ff;
  }

  &.is-dark {
    background:
      radial-gradient(circle at 18% 28%, rgba(64, 116, 255, 0.55), transparent 40%),
      radial-gradient(circle at 82% 22%, rgba(168, 85, 247, 0.52), transparent 38%),
      radial-gradient(circle at 48% 85%, rgba(16, 185, 129, 0.45), transparent 40%),
      radial-gradient(circle at 88% 80%, rgba(249, 115, 22, 0.45), transparent 34%),
      #0b1022;
  }

  :deep(.gu-input-group),
  :deep(.gu-select),
  :deep(.gu-tree-select) {
    width: 100%;
  }

  :deep(.gu-card),
  :deep(.gu-tree),
  :deep(.gu-collapse),
  :deep(.gu-table),
  :deep(.gu-skeleton) {
    width: 100%;
  }

  :deep(.gu-empty),
  :deep(.gu-result) {
    padding: var(--glass-space-md);
  }

  :deep(.gu-form) {
    max-width: calc(var(--glass-card-width) * 1.2);
  }

  :deep(.gu-backtop) {
    position: static;
    right: auto;
    bottom: auto;
  }

  :deep(.gu-message),
  :deep(.gu-notification) {
    max-width: 100%;
  }
}

.tc-preview-content {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-md);
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);
}

.tc-preview-section {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-sm);
  padding: var(--glass-space-md);
  border: var(--glass-border-width) solid var(--glass-divider-color);
  border-radius: var(--glass-radius);
  background: color-mix(in srgb, var(--glass-bg-surface) 70%, transparent);
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
}

.tc-section-heading {
  line-height: var(--glass-leading-tight);
}

.tc-preview-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--glass-gap);
}

.tc-preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--glass-gap);
  align-items: center;
}

.tc-preview-controls {
  padding: var(--glass-space-sm) var(--glass-padding-x);
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius);
  background: var(--glass-bg-surface);
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
}

.tc-preview-inline {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-gap);
  color: var(--glass-text-color);
}

.tc-preview-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--glass-color-on-accent);
  font-size: var(--glass-font-lg);
  font-weight: 600;

  &.is-one {
    background: linear-gradient(135deg, var(--glass-color-primary), var(--glass-color-info));
  }

  &.is-two {
    background: linear-gradient(135deg, var(--glass-color-success), var(--glass-color-primary));
  }

  &.is-three {
    background: linear-gradient(135deg, var(--glass-color-warning), var(--glass-color-danger));
  }
}

.tc-preview-infinite-item {
  padding: var(--glass-space-xs) var(--glass-space-sm);
  border-radius: var(--glass-radius-sm);
  background: var(--glass-bg-surface);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.tc-preview-text {
  margin: 0;
  color: var(--glass-text-color);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  line-height: var(--glass-leading-body);
}
</style>
