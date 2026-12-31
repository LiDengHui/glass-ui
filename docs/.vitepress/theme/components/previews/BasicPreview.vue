<script setup lang="ts">
import { GlassButton, GlassDivider, GlassIcon, GlassLink, GlassSpace } from '@dhlx/glass-ui'

defineProps<{ name: string }>()
</script>

<template>
  <div class="docs-preview__stack">
    <template v-if="name === 'button'">
      <div class="docs-preview__row">
        <GlassButton>主要按钮</GlassButton>
        <GlassButton type="success" icon="ep:check">成功</GlassButton>
        <GlassButton type="warning">警告</GlassButton>
        <GlassButton type="danger" icon="ep:delete">删除</GlassButton>
        <GlassButton type="info" round>次要操作</GlassButton>
        <GlassButton loading>加载中</GlassButton>
      </div>
      <div class="docs-preview__row">
        <GlassButton size="small">Small</GlassButton>
        <GlassButton size="default">Default</GlassButton>
        <GlassButton size="large">Large</GlassButton>
      </div>
    </template>

    <template v-else-if="name === 'divider'">
      <GlassDivider>默认分割线</GlassDivider>
      <GlassDivider content-position="left">左侧标题</GlassDivider>
    </template>

    <template v-else-if="name === 'icon'">
      <div class="docs-preview__row">
        <GlassIcon icon="ep:search" />
        <GlassIcon icon="ep:setting" />
        <GlassIcon icon="ep:view" />
        <GlassIcon icon="ep:star-filled" color="#a855f7" size="large" />
        <GlassIcon icon="ep:loading" spin />
      </div>
    </template>

    <template v-else-if="name === 'link'">
      <div class="docs-preview__row">
        <GlassLink href="#docs-preview" type="primary" underline>主要链接</GlassLink>
        <GlassLink href="#docs-preview" type="success">成功链接</GlassLink>
        <GlassLink href="#docs-preview" disabled>禁用链接</GlassLink>
      </div>
    </template>

    <template v-else-if="name === 'space'">
      <GlassSpace wrap>
        <GlassButton size="small">按钮 A</GlassButton>
        <GlassButton size="small" type="success">按钮 B</GlassButton>
        <GlassButton size="small" type="warning">按钮 C</GlassButton>
      </GlassSpace>
    </template>
  </div>
</template>
