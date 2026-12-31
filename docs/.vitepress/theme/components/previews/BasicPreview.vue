<script setup lang="ts">
import { GlassButton, GlassDivider, GlassIcon, GlassLink, GlassSpace } from '@dhlx/glass-ui'

defineProps<{ name: string }>()
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'button'">
      <section class="docs-demo docs-demo--wide">
        <h4 class="docs-demo__title">类型与图标</h4>
        <div class="docs-preview__row">
          <GlassButton>主要按钮</GlassButton>
          <GlassButton type="success" icon="ep:check">成功</GlassButton>
          <GlassButton type="warning" icon="ep:warning">警告</GlassButton>
          <GlassButton type="danger" icon="ep:delete">删除</GlassButton>
          <GlassButton type="info" icon="ep:more-filled" round>次要操作</GlassButton>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassButton size="small">Small</GlassButton>
          <GlassButton size="default">Default</GlassButton>
          <GlassButton size="large">Large</GlassButton>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">加载与禁用</h4>
        <div class="docs-preview__row">
          <GlassButton loading>加载中</GlassButton>
          <GlassButton disabled>禁用按钮</GlassButton>
          <GlassButton type="info" disabled icon="ep:lock">禁用图标</GlassButton>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassButton color="#a855f7">紫色强调</GlassButton>
          <GlassButton color="#10b981" round>绿色胶囊</GlassButton>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色毛玻璃</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassButton glassTheme="dark">主要</GlassButton>
          <GlassButton glassTheme="dark" type="success" icon="ep:check">成功</GlassButton>
          <GlassButton glassTheme="dark" type="info" round>次要</GlassButton>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'divider'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础分隔线</h4>
        <GlassDivider>默认分割线</GlassDivider>
        <GlassDivider>居中文字</GlassDivider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">标题位置</h4>
        <GlassDivider content-position="left">左侧标题</GlassDivider>
        <GlassDivider content-position="center">居中标题</GlassDivider>
        <GlassDivider content-position="right">右侧标题</GlassDivider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">线型</h4>
        <GlassDivider border-style="solid">实线</GlassDivider>
        <GlassDivider border-style="dashed">虚线</GlassDivider>
        <GlassDivider border-style="dotted">点线</GlassDivider>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">垂直方向</h4>
        <div class="docs-preview__row">
          <span>配网终端</span>
          <GlassDivider direction="vertical" />
          <GlassLink href="#docs-preview">设备详情</GlassLink>
          <GlassDivider direction="vertical" />
          <span>在线</span>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色与自定义颜色</h4>
        <div class="docs-demo__dark">
          <GlassDivider glassTheme="dark" content-position="left">深色毛玻璃</GlassDivider>
          <GlassDivider color="#a855f7">自定义分隔线</GlassDivider>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'icon'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础图标</h4>
        <div class="docs-preview__row">
          <GlassIcon icon="ep:search" />
          <GlassIcon icon="ep:setting" />
          <GlassIcon icon="ep:view" />
          <GlassIcon icon="ep:star-filled" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassIcon icon="ep:search" size="small" />
          <GlassIcon icon="ep:search" size="default" />
          <GlassIcon icon="ep:search" size="large" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">颜色</h4>
        <div class="docs-preview__row">
          <GlassIcon icon="ep:check" color="#409eff" />
          <GlassIcon icon="ep:check" color="#10b981" />
          <GlassIcon icon="ep:check" color="#f59e0b" />
          <GlassIcon icon="ep:check" color="#ef4444" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">旋转动画</h4>
        <div class="docs-preview__row">
          <GlassIcon icon="ep:loading" spin size="large" />
          <GlassIcon icon="ep:loading" spin color="#a855f7" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassIcon icon="ep:search" glassTheme="dark" size="large" />
          <GlassIcon icon="ep:setting" glassTheme="dark" size="large" />
          <GlassIcon icon="ep:star-filled" glassTheme="dark" color="#fbbf24" size="large" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'link'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">类型</h4>
        <div class="docs-preview__row">
          <GlassLink href="#docs-preview" type="primary">主要链接</GlassLink>
          <GlassLink href="#docs-preview" type="success">成功链接</GlassLink>
          <GlassLink href="#docs-preview" type="warning">警告链接</GlassLink>
          <GlassLink href="#docs-preview" type="danger">危险链接</GlassLink>
          <GlassLink href="#docs-preview" type="info">信息链接</GlassLink>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">下划线与禁用</h4>
        <div class="docs-preview__row">
          <GlassLink href="#docs-preview" underline>下划线链接</GlassLink>
          <GlassLink href="#docs-preview" disabled>禁用链接</GlassLink>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassLink href="#docs-preview" size="small">Small</GlassLink>
          <GlassLink href="#docs-preview" size="default">Default</GlassLink>
          <GlassLink href="#docs-preview" size="large">Large</GlassLink>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassLink href="#docs-preview" color="#a855f7" underline>紫色链接</GlassLink>
          <GlassLink href="#docs-preview" color="#10b981">绿色链接</GlassLink>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色背景</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassLink href="#docs-preview" glassTheme="dark" underline>深色链接</GlassLink>
          <GlassLink href="#docs-preview" glassTheme="dark" type="success">成功链接</GlassLink>
        </div>
      </section>
    </template>

    <template v-else-if="name === 'space'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础间距</h4>
        <GlassSpace>
          <GlassButton size="small">按钮 A</GlassButton>
          <GlassButton size="small" type="success">按钮 B</GlassButton>
          <GlassButton size="small" type="warning">按钮 C</GlassButton>
        </GlassSpace>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">垂直排列</h4>
        <GlassSpace direction="vertical">
          <GlassButton size="small">第一行</GlassButton>
          <GlassButton size="small">第二行</GlassButton>
          <GlassButton size="small">第三行</GlassButton>
        </GlassSpace>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自动换行</h4>
        <GlassSpace wrap>
          <GlassButton v-for="i in 8" :key="i" size="small">按钮 {{ i }}</GlassButton>
        </GlassSpace>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">两端对齐</h4>
        <GlassSpace justify="between" style="width: 100%">
          <GlassButton size="small">取消</GlassButton>
          <GlassButton size="small">保存</GlassButton>
        </GlassSpace>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸组合</h4>
        <GlassSpace size="small" style="margin-bottom: 8px">
          <GlassButton size="small">Small</GlassButton>
          <GlassButton size="small">间距</GlassButton>
        </GlassSpace>
        <GlassSpace size="large">
          <GlassButton size="small">Large</GlassButton>
          <GlassButton size="small">间距</GlassButton>
        </GlassSpace>
      </section>
    </template>
  </div>
</template>
