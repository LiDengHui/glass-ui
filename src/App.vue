<script setup lang="ts">
import { ref } from 'vue'
import {
  GlassConfigProvider,
  GlassButton,
  GlassInput,
  GlassSwitch,
  GlassSelect,
  GlassSlider,
  GlassTag,
  GlassCard,
  GlassAlert,
  GlassTabs,
  GlassDialog,
  type ComponentSize,
  type GlassTheme,
} from '../packages/glass-ui/src/index'
import type { GlassSelectOption } from '../packages/glass-ui/src/index'

const globalTheme = ref<GlassTheme>('light')
const globalSize = ref<ComponentSize>('default')
const globalColor = ref<string | undefined>(undefined)

const selectOptions: GlassSelectOption[] = [
  { label: 'DEVICE_INFO (0xFD)', value: '0xFD' },
  { label: 'WIFI_CONFIG (0xFC)', value: '0xFC' },
  { label: 'PROVISION_REQ (0xFB)', value: '0xFB' },
]

const inputVal = ref('0xFD')
const switchOn = ref(true)
const selectedValue = ref<string | number | ''>('0xFD')
const sliderVal = ref(45)
const activeTab = ref('button')
const dialogVisible = ref(false)

const colors: Array<{ label: string; value: string | undefined }> = [
  { label: '默认蓝', value: undefined },
  { label: '紫', value: '#8b5cf6' },
  { label: '绿', value: '#10b981' },
  { label: '玫红', value: '#ec4899' },
  { label: '橙', value: '#f97316' },
]
</script>

<template>
  <div class="demo-page" :class="globalTheme === 'dark' ? 'page-dark' : 'page-light'">
    <header class="demo-header">
      <h1>Glass UI · 黑白毛玻璃设计系统</h1>
      <p>Vue 3.6 + Vite + VueUse + SCSS · 参考 Element Plus 组件规范 · 42 个组件目录统一支持 size / color / glassTheme</p>

      <div class="demo-toolbar">
        <span>全局玻璃风格：</span>
        <button type="button" :class="{ active: globalTheme === 'light' }" @click="globalTheme = 'light'">白色毛玻璃</button>
        <button type="button" :class="{ active: globalTheme === 'dark' }" @click="globalTheme = 'dark'">黑色毛玻璃</button>

        <span class="sep">全局尺寸：</span>
        <button v-for="s in ['small', 'default', 'large'] as const" :key="s" type="button" :class="{ active: globalSize === s }" @click="globalSize = s">
          {{ s }}
        </button>

        <span class="sep">全局颜色：</span>
        <button
          v-for="c in colors"
          :key="c.label"
          type="button"
          class="color-btn"
          :class="{ active: globalColor === c.value }"
          :style="{ background: c.value ?? '#409eff' }"
          :title="c.label"
          @click="globalColor = c.value"
        ></button>
      </div>
    </header>

    <GlassConfigProvider :theme="globalTheme" :size="globalSize" :color="globalColor">
      <main class="demo-grid">
        <GlassCard header="基础按钮 GlassButton">
          <div class="row-wrap">
            <GlassButton type="primary">主要按钮</GlassButton>
            <GlassButton type="success">成功</GlassButton>
            <GlassButton type="warning">警告</GlassButton>
            <GlassButton type="danger">危险</GlassButton>
            <GlassButton type="info" round>圆角</GlassButton>
          </div>
        </GlassCard>

        <GlassCard header="输入与选择 Input / Select">
          <div class="col-gap">
            <GlassInput v-model="inputVal" clearable placeholder="输入指令码" />
            <GlassSelect v-model="selectedValue" :options="selectOptions" clearable />
            <GlassInput type="password" model-value="secret-pass" clearable />
          </div>
        </GlassCard>

        <GlassCard header="开关、滑块与标签">
          <div class="col-gap">
            <div class="row-wrap" style="align-items:center">
              <GlassSwitch v-model="switchOn" />
              <GlassTag type="success" closable>在线</GlassTag>
              <GlassTag type="warning" round>配网中</GlassTag>
              <GlassTag type="danger">异常</GlassTag>
            </div>
            <GlassSlider v-model="sliderVal" style="width:100%" />
          </div>
        </GlassCard>

        <GlassCard header="标签页与警告 Tabs / Alert">
          <div class="col-gap">
            <GlassTabs
              v-model="activeTab"
              :items="[
                { label: '基础组件', name: 'button' },
                { label: '表单组件', name: 'form' },
                { label: '反馈组件', name: 'feedback' },
              ]"
            />
            <GlassAlert type="info" title="提示：可通过右上角工具栏切换黑白毛玻璃" :closable="false" />
          </div>
        </GlassCard>

        <GlassCard header="对话框 Dialog（黑白玻璃切换）">
          <p style="margin:0 0 14px">弹窗 Teleport 到 body，自动锁定页面滚动并支持 ESC 关闭。</p>
          <GlassButton @click="dialogVisible = true">打开当前风格弹窗</GlassButton>
          <GlassDialog
            v-model="dialogVisible"
            title="设备信息确认"
            :glass-theme="globalTheme"
            :size="globalSize"
          >
            <p>型号：GLASS-UI-01 · 版本：3.6.0-rc.21 · 通道数：双通道</p>
            <template #footer="{ close }">
              <GlassButton type="info" @click="close">取消</GlassButton>
              <GlassButton @click="close">确认</GlassButton>
            </template>
          </GlassDialog>
        </GlassCard>

        <GlassCard header="局部玻璃风格覆盖 glassTheme">
          <div class="col-gap">
            <GlassButton glass-theme="dark">白色卡片里的黑玻按钮</GlassButton>
            <GlassButton glass-theme="light">局部白玻按钮</GlassButton>
            <GlassTag glass-theme="dark" :color="globalColor || '#a855f7'" round>独立配色 Tag</GlassTag>
          </div>
        </GlassCard>
      </main>
    </GlassConfigProvider>
  </div>
</template>

<style lang="scss" scoped>
.demo-page {
  min-height: 100vh;
  padding: 32px 40px 64px;
  transition: background 0.3s ease, color 0.3s ease;
}

.page-light {
  background:
    radial-gradient(circle at 12% 20%, rgba(77, 124, 255, 0.5), transparent 36%),
    radial-gradient(circle at 88% 18%, rgba(236, 72, 153, 0.42), transparent 34%),
    radial-gradient(circle at 60% 85%, rgba(6, 182, 212, 0.45), transparent 40%),
    #eef2ff;
  color: #18213d;
}

.page-dark {
  background:
    radial-gradient(circle at 15% 22%, rgba(64, 116, 255, 0.5), transparent 38%),
    radial-gradient(circle at 85% 20%, rgba(168, 85, 247, 0.46), transparent 36%),
    radial-gradient(circle at 50% 85%, rgba(16, 185, 129, 0.38), transparent 40%),
    #0b1022;
  color: #f3f6ff;
}

.demo-header h1 {
  margin: 0 0 6px;
  font-size: 28px;
}

.demo-header p {
  margin: 0 0 18px;
  opacity: 0.75;
  font-size: 14px;
}

.demo-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  font-size: 13px;

  button {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid rgba(128, 140, 180, 0.35);
    background: rgba(255, 255, 255, 0.35);
    color: inherit;
    cursor: pointer;

    &.active {
      border-color: #409eff;
      box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.3);
    }
  }

  .color-btn {
    width: 26px;
    height: 26px;
    padding: 0;
    border-radius: 50%;
  }

  .sep {
    margin-left: 12px;
  }
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: 22px;

  :deep(.gu-card) {
    width: auto;
  }

  :deep(.gu-input),
  :deep(.gu-select) {
    width: 100%;
  }
}

.row-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.col-gap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
