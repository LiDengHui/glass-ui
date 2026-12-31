<script setup vapor lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import type { GlassSwitchEmits, GlassSwitchProps } from './types'

const props = withDefaults(defineProps<GlassSwitchProps>(), {
  modelValue: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  disabled: false,
  validateEvent: true,
})

const emit = defineEmits<GlassSwitchEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { isDisabled, labelledBy, validate } = useGlassFormControl(props)
const checked = useGlassModel<boolean>(props, emit, false)

function toggle() {
  if (isDisabled.value) return
  const next = !checked.value
  checked.value = next
  emit('change', next)
  validate()
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-label="t('switch.toggle')"
    :aria-labelledby="labelledBy"
    class="gu-switch"
    :class="[themeClass, sizeClass, { 'is-checked': checked, 'is-disabled': isDisabled }]"
    :style="accentStyle"
    :aria-checked="checked"
    :disabled="isDisabled"
    @click="toggle"
  >
    <span class="gu-switch__thumb"></span>
  </button>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-switch {
  @include mix.glass-surface;

  position: relative;
  display: inline-flex;
  align-items: center;
  width: calc(var(--glass-control-height) * var(--glass-switch-aspect));
  height: var(--glass-control-height);
  padding: var(--glass-switch-pad);
  border-radius: var(--glass-radius-pill);
  cursor: pointer;
  transition: background-color var(--glass-motion-normal) var(--glass-ease-standard), box-shadow var(--glass-motion-normal) var(--glass-ease-standard);

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-checked {
    background-image: linear-gradient(
      90deg,
      color-mix(in srgb, var(--glass-accent) var(--glass-switch-fill-start), transparent),
      color-mix(in srgb, var(--glass-accent) var(--glass-switch-fill-end), transparent)
    );
    border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), transparent);
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-switch__thumb {
  width: calc(var(--glass-control-height) * var(--glass-switch-thumb-ratio));
  height: calc(var(--glass-control-height) * var(--glass-switch-thumb-ratio));
  border-radius: 50%;
  background: var(--glass-switch-thumb-bg);
  box-shadow: var(--glass-thumb-shadow);
  transition: transform var(--glass-motion-normal) var(--glass-ease-standard);
  transform: translateX(0);
}

.gu-switch.is-checked .gu-switch__thumb {
  transform: translateX(
    calc(
      var(--glass-control-height) * (var(--glass-switch-aspect) - var(--glass-switch-thumb-ratio)) -
        var(--glass-switch-pad) * 2 - var(--glass-border-width) * 2
    )
  );
}
</style>
