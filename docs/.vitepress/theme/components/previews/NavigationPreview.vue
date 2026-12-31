<script setup lang="ts">
import { ref } from 'vue'
import {
  GlassBacktop,
  GlassBreadcrumb,
  GlassButton,
  GlassDropdown,
  GlassMenu,
  GlassPagination,
  GlassSegmented,
  GlassSteps,
  GlassTabs,
  type GlassDropdownItem,
  type GlassMenuKey,
  type GlassMenuItem,
  type GlassTabItem,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const pageBase = ref(1)
const pageMore = ref(3)
const pageDisabled = ref(1)
const pageSmall = ref(1)
const pageLarge = ref(1)

const segmentedBase = ref<string | number>('week')
const segmentedBlock = ref<string | number>('month')
const segmentedDisabled = ref<string | number>('day')
const segmentedSmall = ref<string | number>('week')
const segmentedColor = ref<string | number>('week')

const stepBase = ref(1)
const stepClickable = ref(1)
const stepError = ref(1)
const stepVertical = ref(1)
const stepIcon = ref(1)

const tabPill = ref('info')
const tabLine = ref('info')
const tabCard = ref('info')
const tabDisabled = ref('info')
const tabEditable = ref('info')
const editableItems = ref<GlassTabItem[]>([
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel', closable: false },
  { label: '配网参数', name: 'wifi' },
])

const breadcrumbItems = [
  { label: '首页', href: '#docs-preview' },
  { label: '设备管理', href: '#docs-preview' },
  { label: '配网终端 A' },
]

const breadcrumbDisabledItems = [
  { label: '首页', href: '#docs-preview' },
  { label: '已禁用', disabled: true },
  { label: '当前页面' },
]

const dropdownItems: GlassDropdownItem[] = [
  { label: '查看详情', command: 'view', icon: 'ep:view' },
  { label: '编辑配置', command: 'edit', icon: 'ep:edit' },
  { label: '删除设备', command: 'delete', icon: 'ep:delete', divided: true },
]

const dropdownDisabledItems: GlassDropdownItem[] = [
  { label: '查看详情', command: 'view', icon: 'ep:view' },
  { label: '暂不可用', command: 'locked', disabled: true },
  { label: '删除设备', command: 'delete', icon: 'ep:delete', divided: true },
]

const segmentedOptions = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]

const segmentedDisabledOptions = [
  { label: '日', value: 'day' },
  { label: '周（禁用）', value: 'week', disabled: true },
  { label: '月', value: 'month' },
]

const stepItems = [
  { title: '填写信息', description: '输入设备型号与通道' },
  { title: '校验配置', description: '校验参数合法性' },
  { title: '提交完成', description: '写入设备并生效' },
]

const stepIconItems = [
  { title: '填写信息', description: '输入设备信息', icon: 'ep:edit' },
  { title: '校验配置', description: '校验参数', icon: 'ep:setting' },
  { title: '提交完成', description: '写入设备', icon: 'ep:check' },
]

const tabItems: GlassTabItem[] = [
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel' },
  { label: '配网参数', name: 'wifi' },
]

const tabDisabledItems: GlassTabItem[] = [
  { label: '基础信息', name: 'info' },
  { label: '不可用标签', name: 'locked', disabled: true },
  { label: '配网参数', name: 'wifi' },
]

const menuVertical = ref<GlassMenuKey>('device-list')
const menuHover = ref<GlassMenuKey>('device-list')
const menuHorizontal = ref<GlassMenuKey>('device-list')
const menuAccordion = ref<GlassMenuKey>('device-list')
const menuDisabled = ref<GlassMenuKey>('device-list')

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
  {
    key: 'account',
    label: '账号与权限',
    icon: 'ep:user',
    children: [
      { key: 'users', label: '用户管理' },
      { key: 'roles', label: '角色权限' },
    ],
  },
]
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'backtop'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础回到顶部</h4>
        <GlassBacktop :visibility-height="0" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassBacktop :visibility-height="0" size="small" />
        <GlassBacktop :visibility-height="0" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassBacktop :visibility-height="0" color="#a855f7" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义位置</h4>
        <GlassBacktop :visibility-height="0" :right="40" :bottom="80" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassBacktop :visibility-height="0" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'breadcrumb'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础面包屑</h4>
        <GlassBreadcrumb :items="breadcrumbItems" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义分隔符</h4>
        <GlassBreadcrumb :items="breadcrumbItems" separator="/" />
        <GlassBreadcrumb :items="breadcrumbItems" separator="→" />
        <GlassBreadcrumb :items="breadcrumbItems" separator="·" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用项</h4>
        <GlassBreadcrumb :items="breadcrumbDisabledItems" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassBreadcrumb :items="breadcrumbItems" size="small" />
        <GlassBreadcrumb :items="breadcrumbItems" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassBreadcrumb :items="breadcrumbItems" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'dropdown'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">点击触发</h4>
        <GlassDropdown :items="dropdownItems">
          <GlassButton type="info" icon="ep:more-filled">更多操作 ▾</GlassButton>
        </GlassDropdown>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停触发</h4>
        <GlassDropdown :items="dropdownItems" trigger="hover">
          <GlassButton type="info">悬停展开 ▾</GlassButton>
        </GlassDropdown>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">右对齐</h4>
        <GlassDropdown :items="dropdownItems" placement="bottom-end">
          <GlassButton type="info">右下对齐 ▾</GlassButton>
        </GlassDropdown>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用菜单项</h4>
        <GlassDropdown :items="dropdownDisabledItems">
          <GlassButton type="info">含禁用项 ▾</GlassButton>
        </GlassDropdown>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用组件</h4>
        <GlassDropdown :items="dropdownItems" disabled>
          <GlassButton type="info" disabled>禁用下拉 ▾</GlassButton>
        </GlassDropdown>
      </section>
    </template>

    <template v-else-if="name === 'menu'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">垂直多级菜单（点击展开）</h4>
        <GlassMenu
          v-model="menuVertical"
          :items="menuItems"
          :default-open-keys="['devices', 'device-group']"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停展开（trigger="hover"）</h4>
        <GlassMenu
          v-model="menuHover"
          :items="menuItems"
          trigger="hover"
          :default-open-keys="['devices']"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">手风琴模式（accordion）</h4>
        <GlassMenu
          v-model="menuAccordion"
          :items="menuItems"
          accordion
          :default-open-keys="['devices']"
        />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">水平多级菜单（mode="horizontal"）</h4>
        <GlassMenu
          v-model="menuHorizontal"
          :items="menuItems"
          mode="horizontal"
          trigger="hover"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用项与整体禁用</h4>
        <GlassMenu
          v-model="menuDisabled"
          :items="menuItems"
          :default-open-keys="['devices', 'device-group']"
          disabled
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与自定义颜色</h4>
        <GlassMenu v-model="menuVertical" :items="menuItems" size="small" />
        <GlassMenu v-model="menuVertical" :items="menuItems" size="large" color="#a855f7" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassMenu
            v-model="menuVertical"
            :items="menuItems"
            glassTheme="dark"
            :default-open-keys="['devices']"
          />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'pagination'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础分页</h4>
        <GlassPagination v-model:current-page="pageBase" :total="128" :page-size="10" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">更多页码与页面大小</h4>
        <GlassPagination v-model:current-page="pageMore" :total="500" :page-size="20" :pager-count="7" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <GlassPagination v-model:current-page="pageDisabled" :total="128" :page-size="10" disabled />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassPagination v-model:current-page="pageSmall" :total="128" :page-size="10" size="small" />
        <GlassPagination v-model:current-page="pageLarge" :total="128" :page-size="10" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassPagination v-model:current-page="pageBase" :total="128" :page-size="10" color="#a855f7" />
      </section>
    </template>

    <template v-else-if="name === 'segmented'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础分段控制器</h4>
        <GlassSegmented v-model="segmentedBase" :options="segmentedOptions" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">撑满宽度</h4>
        <GlassSegmented v-model="segmentedBlock" :options="segmentedOptions" block />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用选项</h4>
        <GlassSegmented v-model="segmentedDisabled" :options="segmentedDisabledOptions" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassSegmented v-model="segmentedSmall" :options="segmentedOptions" size="small" />
        <GlassSegmented v-model="segmentedBase" :options="segmentedOptions" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与深色背景</h4>
        <GlassSegmented v-model="segmentedColor" :options="segmentedOptions" color="#a855f7" />
        <div class="docs-demo__dark">
          <GlassSegmented v-model="segmentedBase" :options="segmentedOptions" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'steps'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">基础横向步骤</h4>
        <GlassSteps :items="stepItems" :active="stepBase" clickable @change="stepBase = $event" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">可点击切换</h4>
        <GlassSteps :items="stepItems" :active="stepClickable" clickable @change="stepClickable = $event" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">错误状态</h4>
        <GlassSteps :items="stepItems" :active="stepError" status="error" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">纵向步骤</h4>
        <GlassSteps :items="stepItems" :active="stepVertical" direction="vertical" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义图标</h4>
        <GlassSteps :items="stepIconItems" :active="stepIcon" direction="vertical" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与自定义颜色</h4>
        <GlassSteps :items="stepItems" :active="1" size="small" />
        <GlassSteps :items="stepItems" :active="1" color="#a855f7" />
      </section>
    </template>

    <template v-else-if="name === 'tabs'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">胶囊样式 pill（默认）</h4>
        <GlassTabs v-model="tabPill" :items="tabItems" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">下划线样式 line</h4>
        <GlassTabs v-model="tabLine" :items="tabItems" type="line" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">卡片样式 card</h4>
        <GlassTabs v-model="tabCard" :items="tabItems" type="card" />
      </section>
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">动态关闭与新增标签</h4>
        <GlassTabs v-model="tabEditable" v-model:items="editableItems" closable addable />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用标签</h4>
        <GlassTabs v-model="tabDisabled" :items="tabDisabledItems" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与自定义颜色</h4>
        <GlassTabs v-model="tabPill" :items="tabItems" size="small" />
        <GlassTabs v-model="tabPill" :items="tabItems" color="#a855f7" />
      </section>
    </template>
  </div>
</template>
