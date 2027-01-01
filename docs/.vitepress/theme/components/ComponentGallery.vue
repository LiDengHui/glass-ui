<script setup lang="ts">
import ComponentPreview from './ComponentPreview.vue'

const groups = [
  {
    title: '基础组件',
    items: [
      { name: 'button', title: 'GlassButton 按钮' },
      { name: 'divider', title: 'GlassDivider 分割线' },
      { name: 'icon', title: 'GlassIcon 图标' },
      { name: 'link', title: 'GlassLink 链接' },
      { name: 'space', title: 'GlassSpace 间距' },
    ],
  },
  {
    title: '表单组件',
    items: [
      { name: 'checkbox', title: 'GlassCheckbox 复选框' },
      { name: 'form', title: 'GlassForm 表单' },
      { name: 'input', title: 'GlassInput 输入框' },
      { name: 'input-number', title: 'GlassInputNumber 数字输入框' },
      { name: 'radio', title: 'GlassRadio 单选框' },
      { name: 'rate', title: 'GlassRate 评分' },
      { name: 'select', title: 'GlassSelect 选择器' },
      { name: 'slider', title: 'GlassSlider 滑块' },
      { name: 'switch', title: 'GlassSwitch 开关' },
      { name: 'tree-select', title: 'GlassTreeSelect 树形选择' },
    ],
  },
  {
    title: '数据展示',
    items: [
      { name: 'avatar', title: 'GlassAvatar 头像' },
      { name: 'badge', title: 'GlassBadge 徽标' },
      { name: 'calendar', title: 'GlassCalendar 日历' },
      { name: 'card', title: 'GlassCard 卡片' },
      { name: 'carousel', title: 'GlassCarousel 走马灯' },
      { name: 'collapse', title: 'GlassCollapse 折叠面板' },
      { name: 'empty', title: 'GlassEmpty 空状态' },
      { name: 'image', title: 'GlassImage 图片' },
      { name: 'infinite-scroll', title: 'GlassInfiniteScroll 无限滚动' },
      { name: 'progress', title: 'GlassProgress 进度条' },
      { name: 'scrollbar', title: 'GlassScrollbar 滚动条' },
      { name: 'skeleton', title: 'GlassSkeleton 骨架屏' },
      { name: 'table', title: 'GlassTable 表格' },
      { name: 'tag', title: 'GlassTag 标签' },
      { name: 'timeline', title: 'GlassTimeline 时间线' },
      { name: 'tree', title: 'GlassTree 树形控件' },
    ],
  },
  {
    title: '导航组件',
    items: [
      { name: 'backtop', title: 'GlassBacktop 回到顶部' },
      { name: 'breadcrumb', title: 'GlassBreadcrumb 面包屑' },
      { name: 'dropdown', title: 'GlassDropdown 下拉菜单' },
      { name: 'menu', title: 'GlassMenu 导航菜单' },
      { name: 'pagination', title: 'GlassPagination 分页' },
      { name: 'segmented', title: 'GlassSegmented 分段控制器' },
      { name: 'steps', title: 'GlassSteps 步骤条' },
      { name: 'tabs', title: 'GlassTabs 标签页' },
    ],
  },
  {
    title: '反馈组件',
    items: [
      { name: 'alert', title: 'GlassAlert 警告' },
      { name: 'dialog', title: 'GlassDialog 对话框' },
      { name: 'drawer', title: 'GlassDrawer 抽屉' },
      { name: 'loading', title: 'GlassLoading 加载' },
      { name: 'message', title: 'GlassMessage 消息提示' },
      { name: 'notification', title: 'GlassNotification 通知' },
      { name: 'popconfirm', title: 'GlassPopconfirm 气泡确认框' },
      { name: 'popover', title: 'GlassPopover 气泡卡片' },
      { name: 'result', title: 'GlassResult 结果' },
      { name: 'tooltip', title: 'GlassTooltip 文字提示' },
    ],
  },
  {
    title: '全局配置',
    items: [{ name: 'config-provider', title: 'GlassConfigProvider 全局配置' }],
  },
]
</script>

<template>
  <div class="docs-gallery">
    <section v-for="group in groups" :key="group.title" class="docs-gallery__group">
      <h2>{{ group.title }}</h2>
      <div class="docs-gallery__items">
        <div v-for="item in group.items" :key="item.name" class="docs-gallery__item">
          <h3>{{ item.title }}</h3>
          <ComponentPreview :name="item.name" />
        </div>
      </div>
    </section>
  </div>
</template>
