<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import {
  NOTIFICATION_TYPE_COLORS,
  NOTIFICATION_TYPE_ICONS,
  type GlassNotificationEmits,
  type GlassNotificationProps,
} from './types'

const props = withDefaults(defineProps<GlassNotificationProps>(), {
  title: '',
  message: '',
  type: 'info',
  showClose: true,
  duration: 4500,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassNotificationEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()

const iconText = computed(() => NOTIFICATION_TYPE_ICONS[props.type])
const notificationStyle = computed(() => {
  const base = accentStyle.value as Record<string, string>
  if (!accent.value) return { ...base, '--glass-accent': NOTIFICATION_TYPE_COLORS[props.type] }
  return base
})
</script>

<template>
  <div
    class="gu-notification"
    :class="[themeClass, sizeClass, `is-${type}`]"
    :style="notificationStyle"
    role="alert"
  >
    <span class="gu-notification__icon" aria-hidden="true">
      <GlassIcon :icon="iconText" />
    </span>
    <div class="gu-notification__body">
      <div v-if="title" class="gu-notification__title">{{ title }}</div>
      <div class="gu-notification__message">
        <slot>{{ message }}</slot>
      </div>
    </div>
    <button
      v-if="showClose"
      type="button"
      class="gu-notification__close"
      :aria-label="t('notification.close')"
      @click="emit('close')"
    >
      <GlassIcon icon="ep:close" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-notification {
  @include mix.glass-notice-surface(flex, var(--glass-space-md), var(--glass-panel-radius-ratio));

  align-items: flex-start;
  width: var(--glass-notification-width);
  max-width: 100%;
}

.gu-notification__icon {
  @include mix.glass-notice-icon;

  margin-top: var(--glass-space-xs);
}

.gu-notification__body {
  flex: 1;
  min-width: 0;
}

.gu-notification__title {
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-notification__message {
  color: var(--glass-text-color);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-notification__title + .gu-notification__message {
  margin-top: var(--glass-space-xs);
  color: var(--glass-text-secondary);
}

.gu-notification__close {
  @include mix.glass-icon-button;

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}
</style>
