<script setup lang="ts">
import { GlassButton, GlassConfigProvider, GlassTag } from '@dhlx/glass-ui'

defineProps<{ name: string }>()
</script>

<template>
  <div class="docs-preview__stack">
    <template v-if="name === 'config-provider'">
      <GlassConfigProvider theme="dark" size="small" color="#409eff">
        <div class="docs-preview__row">
          <GlassButton>继承 dark / small</GlassButton>
          <GlassTag type="primary" round>ConfigProvider 继承</GlassTag>
        </div>
      </GlassConfigProvider>
      <GlassConfigProvider theme="light" size="large" color="#10b981">
        <div class="docs-preview__row">
          <GlassButton>继承 light / large</GlassButton>
          <GlassTag type="success" round>自定义强调色</GlassTag>
        </div>
      </GlassConfigProvider>
    </template>
  </div>
</template>
