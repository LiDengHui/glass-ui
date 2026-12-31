<script setup lang="ts">
import { watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassButton from '../button/GlassButton.vue'
import GlassPopover from '../popover/GlassPopover.vue'
import type { GlassPopconfirmEmits, GlassPopconfirmProps } from './types'

const props = withDefaults(defineProps<GlassPopconfirmProps>(), {
  title: '',
  content: '',
  confirmText: undefined,
  cancelText: undefined,
  confirmType: 'primary',
  showCancel: true,
  trigger: 'click',
  placement: 'bottom',
  width: 260,
  offset: 10,
  disabled: false,
  visible: false,
  teleportTo: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassPopconfirmEmits>()
const { localThemeClass, localSizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const visible = useGlassModel<boolean>(props, emit, false, 'visible')

watch(visible, (next, prev) => {
  if (next && !prev) emit('open')
  if (!next && prev) emit('close')
})

function setVisible(next: boolean) {
  if (props.disabled && next) return
  visible.value = next
}

function confirm() {
  emit('confirm')
  setVisible(false)
}

function cancel() {
  emit('cancel')
  setVisible(false)
}
</script>

<template>
  <span class="gu-popconfirm" :class="[localThemeClass, localSizeClass]" :style="accentStyle">
    <GlassPopover
      :visible="visible"
      :trigger="trigger"
      :placement="placement"
      :width="width"
      :offset="offset"
      :disabled="disabled"
      :teleport-to="teleportTo"
      :size="size"
      :glass-theme="glassTheme"
      :color="color"
      @update:visible="setVisible"
    >
      <slot />
      <template #content>
        <div class="gu-popconfirm__panel">
          <div v-if="title || $slots.title" class="gu-popconfirm__title">
            <slot name="title">{{ title }}</slot>
          </div>
          <div class="gu-popconfirm__content">
            <slot name="content">{{ content }}</slot>
          </div>
          <div class="gu-popconfirm__actions">
            <GlassButton v-if="showCancel" size="small" type="info" @click="cancel">
              {{ cancelText ?? t('common.cancel') }}
            </GlassButton>
            <GlassButton size="small" :type="confirmType" @click="confirm">
              {{ confirmText ?? t('common.confirm') }}
            </GlassButton>
          </div>
        </div>
      </template>
    </GlassPopover>
  </span>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-popconfirm {
  display: inline-flex;
}

.gu-popconfirm__panel {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-sm);
}

.gu-popconfirm__title {
  font-size: var(--glass-font-size);
  font-weight: 600;
  line-height: var(--glass-leading-tight);
}

.gu-popconfirm__content {
  @include mix.glass-caption(var(--glass-text-color));
}

.gu-popconfirm__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--glass-gap);
}
</style>
