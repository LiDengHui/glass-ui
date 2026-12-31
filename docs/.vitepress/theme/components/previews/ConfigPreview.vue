<script setup lang="ts">
import { GlassButton, GlassConfigProvider, GlassPagination, GlassTag } from '@dhlx/glass-ui'

defineProps<{ name: string }>()
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'config-provider'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色主题</h4>
        <div class="docs-demo__dark">
          <GlassConfigProvider theme="dark" size="default" color="#409eff">
            <div class="docs-preview__row">
              <GlassButton>继承 dark</GlassButton>
              <GlassTag type="primary" round>全局联动</GlassTag>
            </div>
          </GlassConfigProvider>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">浅色大尺寸</h4>
        <GlassConfigProvider theme="light" size="large" color="#10b981">
          <div class="docs-preview__row">
            <GlassButton>继承 large</GlassButton>
            <GlassTag type="success" round>绿色强调色</GlassTag>
          </div>
        </GlassConfigProvider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">小尺寸与自定义颜色</h4>
        <GlassConfigProvider theme="light" size="small" color="#a855f7">
          <div class="docs-preview__row">
            <GlassButton>继承 small</GlassButton>
            <GlassTag type="primary" round>紫色强调色</GlassTag>
          </div>
        </GlassConfigProvider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">嵌套覆盖</h4>
        <GlassConfigProvider theme="light" size="default" color="#409eff">
          <GlassButton>外层默认配置</GlassButton>
          <GlassConfigProvider theme="dark" size="small" color="#f59e0b">
            <GlassButton>内层 dark / small / 橙色</GlassButton>
          </GlassConfigProvider>
        </GlassConfigProvider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">语言与分页继承</h4>
        <GlassConfigProvider theme="light" size="default" color="#409eff" locale="zh-CN">
          <GlassPagination :total="120" :page-size="10" :current-page="2" />
        </GlassConfigProvider>
        <GlassConfigProvider theme="light" size="small" color="#409eff" locale="en-US">
          <GlassPagination :total="120" :page-size="10" :current-page="2" />
        </GlassConfigProvider>
      </section>
    </template>
  </div>
</template>
