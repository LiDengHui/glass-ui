<script setup lang="ts">
import ThemeCustomizer from './ThemeCustomizer.vue'
</script>

<template>
  <div class="theme-app">
    <header class="theme-app__header">
      <h1>Glass UI 主题定制器</h1>
      <p>
        调整颜色、字体、尺寸与毛玻璃参数，或打开右侧抽屉编辑属性配置 JSON；左侧控件与抽屉内配置
        双向同步，实时预览全部组件并导出可直接引入的 glass-theme.css。
      </p>
    </header>
    <ThemeCustomizer />
  </div>
</template>

<style lang="scss" scoped>
.theme-app {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 32px 40px 64px;
  background:
    radial-gradient(circle at 12% 18%, rgba(77, 124, 255, 0.5), transparent 36%),
    radial-gradient(circle at 88% 16%, rgba(236, 72, 153, 0.4), transparent 34%),
    radial-gradient(circle at 58% 88%, rgba(6, 182, 212, 0.42), transparent 40%),
    #eef2ff;
  color: var(--glass-text-color);
}

.theme-app__header {
  margin-bottom: var(--glass-space-lg);

  h1 {
    margin: 0 0 var(--glass-space-xs);
    font-size: var(--glass-font-xxl);
    line-height: var(--glass-leading-tight);
  }

  p {
    margin: 0;
    max-width: 960px;
    color: var(--glass-text-secondary);
    font-size: var(--glass-font-md);
    line-height: var(--glass-leading-body);
  }
}

@media (max-width: 900px) {
  .theme-app {
    padding: 20px 16px 48px;
  }
}
</style>
