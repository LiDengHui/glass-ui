<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useI18n } from '../../i18n'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassResultProps, GlassResultStatus } from './types'

const props = withDefaults(defineProps<GlassResultProps>(), {
  status: 'info',
  title: undefined,
  subTitle: '',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)
const { t } = useI18n()

const STATUS_COLORS: Record<GlassResultStatus, string> = {
  success: 'var(--glass-color-success)',
  warning: 'var(--glass-color-warning)',
  info: 'var(--glass-color-primary)',
  error: 'var(--glass-color-danger)',
}

const STATUS_ICONS: Record<GlassResultStatus, string> = {
  success: 'ep:circle-check',
  warning: 'ep:warning',
  info: 'ep:info-filled',
  error: 'ep:circle-close',
}

const titleText = computed(() => props.title ?? t('result.title'))
const iconText = computed(() => STATUS_ICONS[props.status])
const resultStyle = computed(() => {
  const base = accentStyle.value as Record<string, string>
  if (!accent.value) return { ...base, '--glass-accent': STATUS_COLORS[props.status] }
  return base
})
</script>

<template>
  <div class="gu-result" :class="[themeClass, sizeClass]" :style="resultStyle">
    <div class="gu-result__icon" aria-hidden="true">
      <GlassIcon :icon="iconText" />
    </div>
    <h3 class="gu-result__title">{{ titleText }}</h3>
    <p v-if="subTitle" class="gu-result__subtitle">{{ subTitle }}</p>
    <div v-if="$slots.default" class="gu-result__extra">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--glass-gap);
  padding: var(--glass-space-xl);
  color: var(--glass-text-color);
  text-align: center;
}

.gu-result__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--glass-control-height) * 1.8);
  height: calc(var(--glass-control-height) * 1.8);
  border-radius: 50%;
  border: var(--glass-border-width) solid color-mix(in srgb, var(--glass-accent) var(--glass-tint-lg), transparent);
  background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), transparent);
  color: var(--glass-accent);
  font-size: var(--glass-font-xl);
  font-weight: 700;
  line-height: var(--glass-leading-solid);
}

.gu-result__title {
  margin: 0;
  font-size: var(--glass-font-xl);
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-result__subtitle {
  margin: 0;
  max-width: 34em;
  @include mix.glass-caption;
}

.gu-result__extra {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--glass-gap);
  margin-top: var(--glass-space-sm);
}
</style>
