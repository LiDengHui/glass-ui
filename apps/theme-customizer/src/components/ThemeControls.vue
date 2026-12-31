<script setup lang="ts">
import { GlassButton, GlassCard } from '@dhlx/glass-ui'
import ThemeColorField from './ThemeColorField.vue'
import { useThemeCustomizerContext } from '../theme/context'
import { metricFields, presetSwatches, presets, semanticFields, surfaceFields } from '../theme/fields'

const {
  config,
  activePresetId,
  openConfigDrawer,
  customPlaceholder,
  applyPreset,
  onMetricInput,
  formatMetric,
} = useThemeCustomizerContext()
</script>

<template>
  <GlassCard class="tc-card" header="主题参数">
    <section class="tc-section">
      <GlassButton
        class="tc-config-trigger"
        type="info"
        icon="ep:setting"
        @click="openConfigDrawer"
      >
        属性配置与导出
      </GlassButton>
      <span class="tc-caption">JSON 双向同步 · CSS 导出</span>
    </section>

    <section class="tc-section">
      <div class="tc-preset-header">
        <h4 class="tc-section-title">快速预设</h4>
        <span class="tc-caption">{{ presets.length }} 种专业风格</span>
      </div>
      <div class="tc-preset-grid">
        <button
          v-for="preset in presets"
          :key="preset.id"
          type="button"
          class="tc-preset"
          :class="{ 'is-active': activePresetId === preset.id }"
          :aria-pressed="activePresetId === preset.id"
          :title="`${preset.source}：${preset.description}`"
          @click="applyPreset(preset)"
        >
          <span class="tc-preset-top">
            <span class="tc-preset-swatches" aria-hidden="true">
              <span
                v-for="(color, index) in presetSwatches(preset)"
                :key="index"
                class="tc-preset-swatch"
                :style="{ backgroundColor: color }"
              ></span>
            </span>
            <span class="tc-preset-theme">{{ preset.theme === 'dark' ? '深色' : '浅色' }}</span>
          </span>
          <span class="tc-preset-name">{{ preset.name }}</span>
          <span class="tc-preset-source">{{ preset.source }}</span>
        </button>
      </div>
    </section>

    <section class="tc-section">
      <h4 class="tc-section-title">语义色</h4>
      <ThemeColorField v-for="field in semanticFields" :key="field.key" :field="field" />
    </section>

    <section class="tc-section">
      <h4 class="tc-section-title">表面与文字</h4>
      <ThemeColorField v-for="field in surfaceFields" :key="field.key" :field="field" />
    </section>

    <section class="tc-section">
      <h4 class="tc-section-title">字体、尺寸与毛玻璃</h4>
      <div v-for="field in metricFields" :key="field.key" class="tc-metric-row tc-field-row">
        <span class="tc-row-label tc-caption">{{ field.label }}</span>
        <div class="tc-metric-controls">
          <input
            type="range"
            class="tc-range"
            :min="field.min"
            :max="field.max"
            :step="field.step"
            :value="config.metrics[field.key]"
            :aria-label="field.label"
            @input="onMetricInput(field.key, $event)"
          />
          <span class="tc-metric-value">{{ formatMetric(field) }}</span>
        </div>
      </div>
    </section>

    <section class="tc-section">
      <h4 class="tc-section-title">自定义 CSS 变量</h4>
      <p class="tc-hint">
        可直接写 CSS 变量声明（每行 <code>--变量名: 值;</code>），与抽屉内 JSON 的
        <code>customCss</code> 双向同步，并实时覆盖预览。
      </p>
      <textarea
        v-model="config.customCss"
        class="tc-custom-input tc-textarea tc-field tc-mono"
        rows="5"
        spellcheck="false"
        aria-label="自定义 CSS 变量"
        :placeholder="customPlaceholder"
      ></textarea>
    </section>
  </GlassCard>
</template>

<style lang="scss" scoped>
.tc-section {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-sm);
  padding-bottom: var(--glass-space-md);
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
}

.tc-section-title {
  letter-spacing: 0.02em;
}

.tc-config-trigger {
  width: 100%;
}

.tc-preset-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--glass-space-sm);
}

.tc-preset-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--glass-space-xs);
}

.tc-preset {
  display: flex;
  flex-direction: column;
  gap: calc(var(--glass-space-xs) * 0.5);
  min-width: 0;
  padding: var(--glass-space-xs) var(--glass-space-sm);
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-sm);
  background: var(--glass-bg-surface);
  color: var(--glass-text-color);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--glass-motion-fast) var(--glass-ease-standard),
    border-color var(--glass-motion-fast) var(--glass-ease-standard),
    transform var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover {
    background: var(--glass-bg-surface-hover);
  }

  &:active {
    transform: scale(var(--glass-motion-scale));
  }

  &:focus-visible {
    outline: var(--glass-focus-ring-width) solid var(--glass-accent);
    outline-offset: 0;
  }

  &.is-active {
    border-color: var(--glass-accent);
    background: color-mix(in srgb, var(--glass-accent) 12%, var(--glass-bg-surface));
  }
}

.tc-preset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--glass-space-xs);
}

.tc-preset-swatches {
  display: inline-flex;
  flex-shrink: 0;
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-pill);
  overflow: hidden;
}

.tc-preset-swatch {
  width: calc(var(--glass-space-sm) * 1.3);
  height: calc(var(--glass-space-sm) * 1.3);
}

.tc-preset-theme {
  flex-shrink: 0;
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale) * 0.85);
  line-height: var(--glass-leading-solid);
}

.tc-preset-name {
  overflow: hidden;
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  font-weight: 600;
  line-height: var(--glass-leading-tight);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tc-preset-source {
  overflow: hidden;
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale) * 0.85);
  line-height: var(--glass-leading-tight);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tc-metric-controls {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-sm);
  flex: 1;
  max-width: 62%;
}

.tc-range {
  flex: 1;
  min-width: 0;
  accent-color: var(--glass-accent);
  cursor: pointer;
}

.tc-metric-value {
  flex-shrink: 0;
  min-width: calc(var(--glass-control-height) * 1.8);
  color: var(--glass-text-color);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.tc-hint {
  margin: 0;
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  line-height: var(--glass-leading-relaxed);

  code {
    color: var(--glass-accent);
  }
}

.tc-custom-input {
  min-height: calc(var(--glass-control-height) * 4);
}
</style>
