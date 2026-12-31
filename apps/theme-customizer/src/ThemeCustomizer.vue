<script setup lang="ts">
import { GlassDrawer } from '@dhlx/glass-ui'
import ThemeConfigCode from './components/ThemeConfigCode.vue'
import ThemeControls from './components/ThemeControls.vue'
import ThemePreviewCatalog from './components/ThemePreviewCatalog.vue'
import { provideThemeCustomizer } from './theme/context'
import { useThemeCustomizerState } from './theme/useThemeCustomizer'

const state = useThemeCustomizerState()
provideThemeCustomizer(state)
const { configDrawerOpen } = state
</script>

<template>
  <div class="theme-customizer">
    <div class="tc-side glass-scrollbar">
      <ThemeControls />
    </div>
    <div class="tc-main">
      <ThemePreviewCatalog />
    </div>
    <GlassDrawer
      v-model="configDrawerOpen"
      title="属性配置与导出"
      drawer-size="min(560px, 92vw)"
    >
      <ThemeConfigCode />
    </GlassDrawer>
  </div>
</template>

<style lang="scss" scoped>
.theme-customizer {
  display: grid;
  grid-template-columns: minmax(320px, 420px) minmax(0, 1fr);
  gap: var(--glass-space-lg);
  align-items: start;
  width: 100%;
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);

  :deep(.gu-card) {
    width: 100%;
    max-width: none;
  }
}

.tc-side {
  position: sticky;
  top: var(--glass-space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-lg);
  max-height: calc(100vh - var(--glass-space-lg) * 2);
  overflow-y: auto;
  min-width: 0;
  padding-right: calc(var(--glass-space-xs) * 0.5);
}

.tc-main {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-lg);
  min-width: 0;
}

@media (max-width: 900px) {
  .theme-customizer {
    grid-template-columns: 1fr;
  }

  .tc-side {
    position: static;
    max-height: none;
    overflow: visible;
    padding-right: 0;
  }
}
</style>
