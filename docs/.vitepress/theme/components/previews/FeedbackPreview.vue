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
  showMessage,
  showNotification,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const alertClosable = ref(true)
const alertClosable2 = ref(true)

const dialogBasic = ref(false)
const dialogCustom = ref(false)
const dialogNoModal = ref(false)
const dialogFullscreen = ref(false)
const dialogWide = ref(false)

const drawerRight = ref(false)
const drawerLeft = ref(false)
const drawerTop = ref(false)
const drawerBottom = ref(false)
const drawerNoModal = ref(false)
const drawerFullscreen = ref(false)

const loadingBasic = ref(true)
const loadingText = ref(true)
const loadingLarge = ref(true)
const loadingCustom = ref(true)

const messageSuccess = ref(true)
const messageWarning = ref(true)
const messageClosable = ref(true)
const messageLarge = ref(true)

const notificationBase = ref(true)
const notificationWarning = ref(true)
const notificationClosable = ref(true)
const notificationCustom = ref(true)

function openMessage(type: 'success' | 'warning' | 'error' | 'info') {
  showMessage({ message: `这是一条 ${type} 消息`, type, duration: 3000 })
}

function openNotification(type: 'success' | 'warning' | 'error' | 'info') {
  showNotification({
    title: '设备通知',
    message: `这是一条 ${type} 通知`,
    type,
    duration: 4000,
  })
}
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'alert'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">四种类型</h4>
        <GlassAlert type="success" title="同步完成" description="设备信息已同步到云端" />
        <GlassAlert type="info" title="提示" description="当前固件为最新版本" />
        <GlassAlert type="warning" title="配置提示" description="请先选择通信通道后再下发参数" />
        <GlassAlert type="error" title="操作失败" description="设备连接超时，请重试" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">仅标题 / 仅描述</h4>
        <GlassAlert type="success" title="仅标题提示" />
        <GlassAlert type="info" description="仅描述内容提示" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">可关闭</h4>
        <GlassAlert
          v-if="alertClosable"
          v-model="alertClosable"
          type="warning"
          title="可关闭警告"
          closable
          @close="alertClosable = false"
        />
        <GlassButton v-else size="small" @click="alertClosable = true">重新显示</GlassButton>
        <GlassAlert
          v-if="alertClosable2"
          v-model="alertClosable2"
          type="info"
          title="带描述的可关闭提示"
          description="点击右侧关闭按钮可隐藏"
          closable
          @close="alertClosable2 = false"
        />
        <GlassButton v-else size="small" @click="alertClosable2 = true">重新显示</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassAlert type="success" title="Small 尺寸" size="small" />
        <GlassAlert type="warning" title="Large 尺寸" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与深色背景</h4>
        <GlassAlert type="success" title="紫色提示" color="#a855f7" />
        <div class="docs-demo__dark">
          <GlassAlert glassTheme="dark" type="info" title="深色毛玻璃提示" description="适配暗色主题" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'dialog'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础弹窗</h4>
        <GlassButton @click="dialogBasic = true">打开基础弹窗</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义底部按钮</h4>
        <GlassButton @click="dialogCustom = true">打开自定义弹窗</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">点击遮罩不关闭</h4>
        <GlassButton @click="dialogNoModal = true">打开防误触弹窗</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">全屏弹窗</h4>
        <GlassButton @click="dialogFullscreen = true">打开全屏弹窗</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义宽度</h4>
        <GlassButton @click="dialogWide = true">打开宽弹窗</GlassButton>
      </section>

      <GlassDialog v-model="dialogBasic" title="确认操作" :width="420">
        <p class="docs-preview__text">弹窗内容支持毛玻璃背景与遮罩层。</p>
        <template #footer="{ close }">
          <GlassButton type="info" @click="close">取消</GlassButton>
          <GlassButton @click="close">确定</GlassButton>
        </template>
      </GlassDialog>
      <GlassDialog v-model="dialogCustom" title="设备信息" :width="440">
        <p class="docs-preview__text">自定义底部插槽，仅保留关闭操作。</p>
        <template #footer="{ close }">
          <GlassButton @click="close">知道了</GlassButton>
        </template>
      </GlassDialog>
      <GlassDialog v-model="dialogNoModal" title="防误触弹窗" :width="420" :close-on-click-modal="false">
        <p class="docs-preview__text">点击遮罩不会关闭，只能通过按钮或 ESC 关闭。</p>
        <template #footer="{ close }">
          <GlassButton @click="close">关闭</GlassButton>
        </template>
      </GlassDialog>
      <GlassDialog v-model="dialogFullscreen" title="全屏弹窗" fullscreen>
        <p class="docs-preview__text">全屏展示内容，适合复杂表单或大图预览。</p>
        <template #footer="{ close }">
          <GlassButton @click="close">退出全屏</GlassButton>
        </template>
      </GlassDialog>
      <GlassDialog v-model="dialogWide" title="宽弹窗" :width="640">
        <p class="docs-preview__text">通过 width 控制弹窗宽度。</p>
        <template #footer="{ close }">
          <GlassButton @click="close">关闭</GlassButton>
        </template>
      </GlassDialog>
    </template>

    <template v-else-if="name === 'drawer'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">右侧抽屉</h4>
        <GlassButton @click="drawerRight = true">打开右侧抽屉</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">左侧抽屉</h4>
        <GlassButton @click="drawerLeft = true">打开左侧抽屉</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">顶部抽屉</h4>
        <GlassButton @click="drawerTop = true">打开顶部抽屉</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">底部抽屉</h4>
        <GlassButton @click="drawerBottom = true">打开底部抽屉</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">点击遮罩不关闭</h4>
        <GlassButton @click="drawerNoModal = true">打开防误触抽屉</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">全屏抽屉</h4>
        <GlassButton @click="drawerFullscreen = true">打开全屏抽屉</GlassButton>
      </section>

      <GlassDrawer v-model="drawerRight" title="设备详情" side="right" :drawer-size="360">
        <p class="docs-preview__text">右侧滑出，适合详情与配置面板。</p>
        <template #footer="{ close }">
          <GlassButton type="info" @click="close">取消</GlassButton>
          <GlassButton @click="close">保存</GlassButton>
        </template>
      </GlassDrawer>
      <GlassDrawer v-model="drawerLeft" title="导航菜单" side="left" :drawer-size="320">
        <p class="docs-preview__text">左侧滑出，适合导航或筛选。</p>
      </GlassDrawer>
      <GlassDrawer v-model="drawerTop" title="顶部面板" side="top" :drawer-size="240">
        <p class="docs-preview__text">顶部滑出，适合通知与任务栏。</p>
      </GlassDrawer>
      <GlassDrawer v-model="drawerBottom" title="底部操作" side="bottom" :drawer-size="260">
        <p class="docs-preview__text">底部滑出，适合移动端操作面板。</p>
      </GlassDrawer>
      <GlassDrawer v-model="drawerNoModal" title="防误触抽屉" side="right" :drawer-size="320" :close-on-click-modal="false">
        <p class="docs-preview__text">点击遮罩不会关闭抽屉。</p>
      </GlassDrawer>
      <GlassDrawer v-model="drawerFullscreen" title="全屏抽屉" side="right" fullscreen>
        <p class="docs-preview__text">全屏铺满视口，无外边距，底部操作固定在面板底部。</p>
        <template #footer="{ close }">
          <GlassButton type="info" @click="close">取消</GlassButton>
          <GlassButton @click="close">退出全屏</GlassButton>
        </template>
      </GlassDrawer>
    </template>

    <template v-else-if="name === 'loading'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础加载</h4>
        <GlassLoading :loading="loadingBasic" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">带文案</h4>
        <GlassLoading :loading="loadingText" text="正在同步数据" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassLoading :loading="loadingLarge" size="small" text="Small" />
        <GlassLoading :loading="loadingLarge" size="large" text="Large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassLoading :loading="loadingCustom" color="#a855f7" text="紫色加载中" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark">
          <GlassLoading :loading="true" glassTheme="dark" text="深色加载中" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'message'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">四种类型</h4>
        <div class="docs-preview__row">
          <GlassMessage message="保存成功" type="success" :show-close="false" />
          <GlassMessage message="系统提示" type="info" :show-close="false" />
          <GlassMessage message="校验异常" type="warning" :show-close="false" />
          <GlassMessage message="操作失败" type="error" :show-close="false" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">可关闭消息</h4>
        <GlassMessage
          v-if="messageSuccess"
          message="设备配置已保存"
          type="success"
          @close="messageSuccess = false"
        />
        <GlassButton v-else size="small" @click="messageSuccess = true">重新显示</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">带关闭按钮的警告</h4>
        <GlassMessage
          v-if="messageWarning"
          message="通信通道连接不稳定"
          type="warning"
          @close="messageWarning = false"
        />
        <GlassButton v-else size="small" @click="messageWarning = true">重新显示</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassMessage v-if="messageClosable" message="Small 消息" type="info" size="small" />
        <GlassMessage v-if="messageLarge" message="Large 消息" type="success" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">命令式调用 showMessage</h4>
        <div class="docs-preview__row">
          <GlassButton size="small" @click="openMessage('success')">成功</GlassButton>
          <GlassButton size="small" type="warning" @click="openMessage('warning')">警告</GlassButton>
          <GlassButton size="small" type="danger" @click="openMessage('error')">错误</GlassButton>
          <GlassButton size="small" type="info" @click="openMessage('info')">信息</GlassButton>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'notification'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">四种类型</h4>
        <div class="docs-demo-grid">
          <GlassNotification title="设备上线" message="设备 GLASS-UI-01 已连接" type="success" :show-close="false" />
          <GlassNotification title="固件更新" message="发现新版本 v2.4.0" type="info" :show-close="false" />
          <GlassNotification title="信号较弱" message="请检查天线连接" type="warning" :show-close="false" />
          <GlassNotification title="同步失败" message="云端返回超时错误" type="error" :show-close="false" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">可关闭通知</h4>
        <GlassNotification
          v-if="notificationBase"
          title="设备上线"
          message="设备 GLASS-UI-01 已连接到云端"
          type="success"
          @close="notificationBase = false"
        />
        <GlassButton v-else size="small" @click="notificationBase = true">重新显示</GlassButton>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">仅标题 / 仅正文</h4>
        <GlassNotification
          v-if="notificationClosable"
          title="仅标题通知"
          type="info"
          @close="notificationClosable = false"
        />
        <GlassNotification
          v-if="notificationWarning"
          message="仅正文内容通知"
          type="warning"
          @close="notificationWarning = false"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与自定义颜色</h4>
        <GlassNotification v-if="notificationCustom" title="小尺寸通知" message="size=small" size="small" color="#a855f7" />
        <GlassNotification v-if="notificationCustom" title="大尺寸通知" message="size=large" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">命令式调用 showNotification</h4>
        <div class="docs-preview__row">
          <GlassButton size="small" @click="openNotification('success')">成功</GlassButton>
          <GlassButton size="small" type="warning" @click="openNotification('warning')">警告</GlassButton>
          <GlassButton size="small" type="danger" @click="openNotification('error')">错误</GlassButton>
          <GlassButton size="small" type="info" @click="openNotification('info')">信息</GlassButton>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'popconfirm'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础确认框</h4>
        <GlassPopconfirm title="确认删除" content="确认删除该设备吗？">
          <GlassButton type="danger">删除设备</GlassButton>
        </GlassPopconfirm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">隐藏取消按钮</h4>
        <GlassPopconfirm title="确认提交" content="提交后将立即生效" :show-cancel="false">
          <GlassButton type="primary">提交配置</GlassButton>
        </GlassPopconfirm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义按钮文案</h4>
        <GlassPopconfirm title="确认重启" content="重启期间设备将短暂离线" confirm-text="立即重启" cancel-text="稍后处理">
          <GlassButton type="warning">重启设备</GlassButton>
        </GlassPopconfirm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停触发</h4>
        <GlassPopconfirm title="悬停确认" content="移入后自动展开确认框" trigger="hover">
          <GlassButton type="info">悬停查看</GlassButton>
        </GlassPopconfirm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用</h4>
        <GlassPopconfirm title="确认删除" content="禁用状态下不会展开" disabled>
          <GlassButton disabled>禁用操作</GlassButton>
        </GlassPopconfirm>
      </section>
    </template>

    <template v-else-if="name === 'popover'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">点击触发</h4>
        <GlassPopover title="设备信息" content="型号 GLASS-UI-01 · 双通道" trigger="click">
          <GlassButton type="info">点击打开气泡卡片</GlassButton>
        </GlassPopover>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">悬停触发</h4>
        <GlassPopover title="快捷说明" content="悬停即可查看气泡卡片" trigger="hover">
          <GlassButton type="info">悬停查看气泡</GlassButton>
        </GlassPopover>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">仅正文内容</h4>
        <GlassPopover content="没有标题时的纯内容气泡" trigger="click">
          <GlassButton type="info">无标题气泡</GlassButton>
        </GlassPopover>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">不同弹出位置</h4>
        <div class="docs-preview__row">
          <GlassPopover title="上方" content="placement=top" placement="top" trigger="click">
            <GlassButton size="small">Top</GlassButton>
          </GlassPopover>
          <GlassPopover title="下方" content="placement=bottom" placement="bottom" trigger="click">
            <GlassButton size="small">Bottom</GlassButton>
          </GlassPopover>
          <GlassPopover title="左侧" content="placement=left" placement="left" trigger="click">
            <GlassButton size="small">Left</GlassButton>
          </GlassPopover>
          <GlassPopover title="右侧" content="placement=right" placement="right" trigger="click">
            <GlassButton size="small">Right</GlassButton>
          </GlassPopover>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义宽度</h4>
        <GlassPopover title="设备详情" content="较宽的气泡卡片用于展示更多说明文字与字段信息。" :width="300" trigger="click">
          <GlassButton type="info">宽气泡卡片</GlassButton>
        </GlassPopover>
      </section>
    </template>

    <template v-else-if="name === 'result'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">成功结果</h4>
        <GlassResult status="success" title="操作成功" sub-title="设备信息已同步到云端" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">警告与信息</h4>
        <GlassResult status="warning" title="需要确认" sub-title="部分参数尚未保存" />
        <GlassResult status="info" title="处理中" sub-title="正在等待设备响应" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">错误结果</h4>
        <GlassResult status="error" title="操作失败" sub-title="设备连接超时，请稍后重试" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">仅标题</h4>
        <GlassResult status="success" title="已提交" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与深色背景</h4>
        <GlassResult status="success" title="Small 结果" size="small" />
        <div class="docs-demo__dark">
          <GlassResult glassTheme="dark" status="success" title="深色结果" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'tooltip'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">四个方向</h4>
        <div class="docs-preview__row">
          <GlassTooltip content="顶部提示" placement="top">
            <GlassButton size="small">Top</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="底部提示" placement="bottom">
            <GlassButton size="small">Bottom</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="左侧提示" placement="left">
            <GlassButton size="small">Left</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="右侧提示" placement="right">
            <GlassButton size="small">Right</GlassButton>
          </GlassTooltip>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">触发方式</h4>
        <div class="docs-preview__row">
          <GlassTooltip content="悬停触发" trigger="hover">
            <GlassButton size="small" type="info">悬停</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="点击触发" trigger="click">
            <GlassButton size="small" type="info">点击</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="聚焦触发" trigger="focus">
            <GlassButton size="small" type="info">聚焦</GlassButton>
          </GlassTooltip>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">延迟与偏移</h4>
        <div class="docs-preview__row">
          <GlassTooltip content="延迟 300ms 显示" :show-delay="300">
            <GlassButton size="small">延迟显示</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="偏移 16px" :offset="16">
            <GlassButton size="small">偏移显示</GlassButton>
          </GlassTooltip>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用</h4>
        <GlassTooltip content="不会显示" disabled>
          <GlassButton size="small" disabled>禁用提示</GlassButton>
        </GlassTooltip>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景与自定义颜色</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassTooltip content="深色毛玻璃提示" glassTheme="dark">
            <GlassButton size="small" glassTheme="dark">深色提示</GlassButton>
          </GlassTooltip>
        </div>
        <GlassTooltip content="紫色提示" color="#a855f7">
          <GlassButton size="small" color="#a855f7">自定义颜色</GlassButton>
        </GlassTooltip>
      </section>
    </template>
  </div>
</template>
