<script setup lang="ts">
import { useThemeCustomizerContext } from '../theme/context'
import type { PaletteField } from '../theme/fields'

const props = defineProps<{
  field: PaletteField
}>()

const { config, onColorInput, onHexChange } = useThemeCustomizerContext()
</script>

<template>
  <div class="tc-color-row tc-field-row">
    <span class="tc-row-label tc-caption">{{ props.field.label }}</span>
    <div class="tc-color-controls">
      <input
        type="color"
        class="tc-color"
        :value="config.palette[props.field.key]"
        :aria-label="props.field.label"
        @input="onColorInput(props.field.key, $event)"
      />
      <input
        type="text"
        class="tc-hex tc-mono"
        :value="config.palette[props.field.key]"
        :aria-label="`${props.field.label} 十六进制值`"
        spellcheck="false"
        @change="onHexChange(props.field.key, $event)"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.tc-color-controls {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  flex-shrink: 0;
}

.tc-color {
  width: calc(var(--glass-control-height) * 0.85);
  height: calc(var(--glass-control-height) * 0.85);
  padding: 0;
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-sm);
  background: transparent;
  cursor: pointer;
}

.tc-hex {
  width: calc(var(--glass-control-height) * 2.6);
  height: calc(var(--glass-control-height) * 0.85);
  padding: 0 var(--glass-space-xs);
  border: var(--glass-border-width) solid var(--glass-border-color);
  border-radius: var(--glass-radius-sm);
  outline: none;
}
</style>
