<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import { MESSAGE_TYPE_COLORS, MESSAGE_TYPE_ICONS, type GlassMessageEmits, type GlassMessageProps } from './types'

const props = withDefaults(defineProps<GlassMessageProps>(), {
  message: '',
  type: 'info',
  showClose: true,
  duration: 3000,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassMessageEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()

const iconText = computed(() => MESSAGE_TYPE_ICONS[props.type])
const messageStyle = computed(() => {
  const base = accentStyle.value as Record<string, string>
  if (!accent.value) return { ...base, '--glass-accent': MESSAGE_TYPE_COLORS[props.type] }
  return base
})
</script>

<template>
  <div
    class="gu-message"
    :class="[themeClass, sizeClass, `is-${type}`]"
    :style="messageStyle"
    role="status"
    aria-live="polite"
  >
    <span class="gu-message__icon" aria-hidden="true">
      <GlassIcon :icon="iconText" />
    </span>
    <span class="gu-message__text">
      <slot>{{ message }}</slot>
    </span>
    <button
      v-if="showClose"
      type="button"
      class="gu-message__close"
      :aria-label="t('message.close')"
      @click="emit('close')"
    >
      <GlassIcon icon="ep:close" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-message {
  @include mix.glass-notice-surface(inline-flex, var(--glass-space-sm) var(--glass-space-md), var(--glass-menu-radius-ratio));
}

.gu-message__icon {
  @include mix.glass-notice-icon;
}

.gu-message__text {
  color: var(--glass-text-color);
}

.gu-message__close {
  @include mix.glass-icon-button;

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
