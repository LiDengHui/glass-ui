<script setup lang="ts">
import { ref } from 'vue'
import {
  GlassBacktop,
  GlassBreadcrumb,
  GlassButton,
  GlassDropdown,
  GlassPagination,
  GlassSegmented,
  GlassSteps,
  GlassTabs,
  type GlassDropdownItem,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const page = ref(1)
const segmented = ref<string | number>('week')
const step = ref(1)
const tab = ref('info')

const breadcrumbItems = [
  { label: '首页', href: '#docs-preview' },
  { label: '设备管理', href: '#docs-preview' },
  { label: '配网终端 A' },
]

const dropdownItems: GlassDropdownItem[] = [
  { label: '查看详情', command: 'view', icon: 'ep:view' },
  { label: '编辑配置', command: 'edit', icon: 'ep:edit' },
  { label: '删除设备', command: 'delete', icon: 'ep:delete', divided: true },
]

const segmentedOptions = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]

const stepItems = [
  { title: '填写信息', description: '输入设备型号与通道' },
  { title: '校验配置', description: '校验参数合法性' },
  { title: '提交完成', description: '写入设备并生效' },
]

const tabItems = [
  { label: '基础信息', name: 'info' },
  { label: '通道配置', name: 'channel' },
  { label: '配网参数', name: 'wifi' },
]
</script>

<template>
  <div class="docs-preview__stack">
    <template v-if="name === 'backtop'">
      <GlassBacktop :visibility-height="0" />
    </template>

    <template v-else-if="name === 'breadcrumb'">
      <GlassBreadcrumb :items="breadcrumbItems" separator="/" />
    </template>

    <template v-else-if="name === 'dropdown'">
      <GlassDropdown :items="dropdownItems">
        <GlassButton type="info">更多操作 ▾</GlassButton>
      </GlassDropdown>
    </template>

    <template v-else-if="name === 'pagination'">
      <GlassPagination v-model:current-page="page" :total="128" :page-size="10" />
    </template>

    <template v-else-if="name === 'segmented'">
      <GlassSegmented v-model="segmented" :options="segmentedOptions" />
    </template>

    <template v-else-if="name === 'steps'">
      <GlassSteps :items="stepItems" :active="step" clickable @change="step = $event" />
    </template>

    <template v-else-if="name === 'tabs'">
      <GlassTabs v-model="tab" :items="tabItems" />
    </template>
  </div>
</template>
