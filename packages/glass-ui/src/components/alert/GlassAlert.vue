<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import { ALERT_TYPE_COLORS, ALERT_TYPE_ICONS, type GlassAlertEmits, type GlassAlertProps } from './types'

const props = withDefaults(defineProps<GlassAlertProps>(), {
  modelValue: undefined,
  title: undefined,
  description: '',
  type: 'info',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
  closable: true,
})

const emit = defineEmits<GlassAlertEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()
const alertTitle = computed(() => props.title ?? t('alert.defaultTitle'))

const visible = useGlassModel<boolean>(props, emit, true)
const alertStyle = computed<Record<string, string>>(() =>
  accent.value ? (accentStyle.value as Record<string, string>) : { '--glass-accent': ALERT_TYPE_COLORS[props.type] },
)
const iconText = computed(() => ALERT_TYPE_ICONS[props.type])

function closeAlert(event: MouseEvent) {
  visible.value = false
  emit('close', event)
}
</script>

<template>
  <Transition name="gu-alert">
    <div
      v-if="visible"
      class="gu-alert"
      :class="[themeClass, sizeClass, `is-${type}`]"
      :style="alertStyle"
      role="alert"
    >
      <span class="gu-alert__icon" aria-hidden="true">
        <GlassIcon :icon="iconText" />
      </span>
      <div class="gu-alert__body">
        <div class="gu-alert__title">{{ alertTitle }}</div>
        <p v-if="description" class="gu-alert__desc">{{ description }}</p>
      </div>
      <button
        v-if="closable"
        type="button"
        class="gu-alert__close"
        :aria-label="t('alert.close')"
        :title="t('alert.close')"
        @click="closeAlert"
      >
        <GlassIcon icon="ep:close" />
      </button>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-alert {
  @include mix.glass-surface;

  display: flex;
  align-items: flex-start;
  gap: var(--glass-space-sm);
  width: var(--glass-alert-width);
  max-width: 100%;
  padding: calc(var(--glass-padding-x) * var(--glass-alert-pad-y)) calc(var(--glass-padding-x) * var(--glass-alert-pad-x));
  border-radius: var(--glass-radius);
  font-size: var(--glass-font-size);
  background-image: linear-gradient(
    90deg,
    color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent),
    color-mix(in srgb, var(--glass-accent) var(--glass-tint-xs), transparent)
  );
  border-color: color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), var(--glass-border-color));
}

.gu-alert__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1.5em;
  height: 1.5em;
  border-radius: 50%;
  background: var(--glass-accent);
  color: var(--glass-color-on-accent);
  font-weight: 700;
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
}

.gu-alert__body {
  flex: 1;
  min-width: 0;
}

.gu-alert__title {
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-alert__desc {
  margin: var(--glass-border-width) 0 0;
  @include mix.glass-caption;
}

.gu-alert__close {
  @include mix.glass-icon-button;
}

.gu-alert-enter-active,
.gu-alert-leave-active {
  transition: opacity var(--glass-motion-normal) var(--glass-ease-standard);
}

.gu-alert-enter-from,
.gu-alert-leave-to {
  opacity: 0;
}
</style>
