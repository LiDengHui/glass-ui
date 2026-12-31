<script setup lang="ts">
import { GlassButton, GlassSegmented } from '@dhlx/glass-ui'
import { useThemeCustomizerContext } from '../theme/context'

const {
  configCode,
  codeError,
  copied,
  downloaded,
  exportCss,
  previewTheme,
  previewSize,
  themeOptions,
  sizeOptions,
  resetConfig,
  copyCss,
  downloadCss,
  onThemeChange,
  onSizeChange,
  onCodeFocus,
  onCodeInput,
  onCodeBlur,
} = useThemeCustomizerContext()
</script>

<template>
  <div class="tc-code-panel">
    <div class="tc-actions">
      <div class="tc-action-group">
        <span class="tc-section-title">预览主题</span>
        <GlassSegmented
          :model-value="previewTheme"
          :options="themeOptions"
          @update:model-value="onThemeChange"
        />
      </div>
      <div class="tc-action-group">
        <span class="tc-section-title">预览尺寸</span>
        <GlassSegmented
          :model-value="previewSize"
          :options="sizeOptions"
          @update:model-value="onSizeChange"
        />
      </div>
      <div class="tc-action-buttons">
        <GlassButton type="info" icon="ep:refresh" @click="resetConfig">重置</GlassButton>
        <GlassButton
          type="info"
          :disabled="Boolean(codeError)"
          :icon="copied ? 'ep:check' : 'ep:copy-document'"
          @click="copyCss"
        >
          {{ copied ? '已复制' : '复制 CSS' }}
        </GlassButton>
        <GlassButton :disabled="Boolean(codeError)" icon="ep:download" @click="downloadCss">
          {{ downloaded ? '已下载' : '下载 glass-theme.css' }}
        </GlassButton>
      </div>
    </div>

    <section class="tc-code-section">
      <div class="tc-code-header">
        <span class="tc-section-title">属性配置（JSON，可直接编辑）</span>
        <span class="tc-code-hint tc-caption">左侧控件与抽屉内配置修改的是同一份属性配置，实时双向同步</span>
        <span v-if="codeError" class="tc-code-error tc-caption" role="alert">{{ codeError }}</span>
      </div>
      <textarea
        class="tc-config-code tc-textarea tc-field tc-mono glass-scrollbar"
        :value="configCode"
        spellcheck="false"
        aria-label="属性配置 JSON"
        @focus="onCodeFocus"
        @input="onCodeInput"
        @blur="onCodeBlur"
      ></textarea>
    </section>

    <details class="tc-export-details" open>
      <summary>导出 CSS 预览（glass-theme.css）</summary>
      <pre class="tc-code tc-field tc-mono glass-scrollbar" tabindex="0" aria-label="导出 CSS 预览">{{ exportCss }}</pre>
    </details>
  </div>
</template>

<style lang="scss" scoped>
.tc-code-panel {
  display: flex;
  flex-direction: column;
}

.tc-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--glass-space-md);
}

.tc-action-group {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
}

.tc-action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--glass-gap);
  margin-left: auto;
}

.tc-section-title {
  letter-spacing: 0.02em;
}

.tc-code-section {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-sm);
  margin-top: var(--glass-space-md);
}

.tc-code-header {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
}

.tc-code-error {
  color: var(--glass-color-danger);
}

.tc-export-details {
  margin-top: var(--glass-space-md);

  summary {
    color: var(--glass-text-secondary);
    font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
    cursor: pointer;
    user-select: none;
  }
}

.tc-config-code {
  min-height: calc(var(--glass-control-height) * 14);
}

.tc-code {
  max-height: calc(var(--glass-control-height) * 7);
  margin: var(--glass-space-sm) 0 0;
  padding: var(--glass-space-md);
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius);
  background: color-mix(in srgb, var(--glass-text-color) 6%, transparent);
  overflow: auto;
  white-space: pre;
}
</style>
