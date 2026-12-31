<script setup lang="ts">
import { ref } from 'vue'
import {
  GlassAlert,
  GlassButton,
  GlassDialog,
  GlassDrawer,
  GlassLoading,
  GlassMessage,
  GlassNotification,
  GlassPopconfirm,
  GlassPopover,
  GlassResult,
  GlassTooltip,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const dialogVisible = ref(false)
const drawerVisible = ref(false)
const messageVisible = ref(true)
const notificationVisible = ref(true)
</script>

<template>
  <div class="docs-preview__stack">
    <template v-if="name === 'alert'">
      <GlassAlert
        type="warning"
        title="配置提示"
        description="请先选择通信通道后再下发配网参数"
        :closable="false"
      />
      <GlassAlert
        type="success"
        title="同步完成"
        description="设备信息已同步到云端"
      />
    </template>

    <template v-else-if="name === 'dialog'">
      <div class="docs-preview__row">
        <GlassButton @click="dialogVisible = true">打开弹窗</GlassButton>
      </div>
      <GlassDialog v-model="dialogVisible" title="确认操作" :width="420">
        <p class="docs-preview__text">弹窗内容支持毛玻璃背景与遮罩层。</p>
        <template #footer="{ close }">
          <GlassButton type="info" size="small" @click="close">取消</GlassButton>
          <GlassButton size="small" @click="close">确定</GlassButton>
        </template>
      </GlassDialog>
    </template>

    <template v-else-if="name === 'drawer'">
      <div class="docs-preview__row">
        <GlassButton @click="drawerVisible = true">打开抽屉</GlassButton>
      </div>
      <GlassDrawer
        v-model="drawerVisible"
        title="设备详情"
        side="right"
        :drawer-size="360"
      >
        <p class="docs-preview__text">抽屉面板支持四方向滑出、遮罩点击关闭与 ESC 关闭。</p>
        <template #footer="{ close }">
          <GlassButton type="info" size="small" @click="close">取消</GlassButton>
          <GlassButton size="small" @click="close">确定</GlassButton>
        </template>
      </GlassDrawer>
    </template>

    <template v-else-if="name === 'loading'">
      <GlassLoading text="正在同步数据" />
    </template>

    <template v-else-if="name === 'message'">
      <div class="docs-preview__row">
        <GlassMessage
          v-if="messageVisible"
          message="保存成功"
          type="success"
          @close="messageVisible = false"
        />
        <GlassButton v-else size="small" @click="messageVisible = true">
          显示消息
        </GlassButton>
      </div>
    </template>

    <template v-else-if="name === 'notification'">
      <div class="docs-preview__row">
        <GlassNotification
          v-if="notificationVisible"
          title="设备上线"
          message="设备 GLASS-UI-01 已连接到云端"
          type="success"
          @close="notificationVisible = false"
        />
        <GlassButton v-else size="small" @click="notificationVisible = true">
          显示通知
        </GlassButton>
      </div>
    </template>

    <template v-else-if="name === 'popconfirm'">
      <GlassPopconfirm title="确认删除" content="确认删除该设备吗？">
        <GlassButton type="danger">删除设备</GlassButton>
      </GlassPopconfirm>
    </template>

    <template v-else-if="name === 'popover'">
      <GlassPopover title="设备信息" content="型号 GLASS-UI-01 · 双通道" trigger="click">
        <GlassButton type="info">点击打开气泡卡片</GlassButton>
      </GlassPopover>
    </template>

    <template v-else-if="name === 'result'">
      <GlassResult
        status="success"
        title="操作成功"
        sub-title="设备信息已同步到云端"
      />
    </template>

    <template v-else-if="name === 'tooltip'">
      <GlassTooltip content="这是一条毛玻璃提示" placement="top">
        <GlassButton type="info">悬停查看提示</GlassButton>
      </GlassTooltip>
    </template>
  </div>
</template>
