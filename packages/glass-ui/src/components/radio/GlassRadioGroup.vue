<script setup lang="ts">
import { computed, provide, useId } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { GlassRadioGroupKey } from './context'
import type { GlassRadioGroupEmits, GlassRadioGroupProps, GlassRadioValue } from './types'

const props = withDefaults(defineProps<GlassRadioGroupProps>(), {
  modelValue: '',
  disabled: false,
  direction: 'horizontal',
  name: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassRadioGroupEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const model = useGlassModel<GlassRadioValue>(props, emit, '')

const autoName = useId()
const disabled = computed(() => props.disabled)
const name = computed(() => props.name ?? autoName)

provide(GlassRadioGroupKey, {
  model,
  disabled,
  name,
  update(value) {
    model.value = value
    emit('change', value)
  },
})
</script>

<template>
  <div
    class="gu-radio-group"
    :class="[themeClass, sizeClass, `is-${direction}`]"
    :style="accentStyle"
    role="radiogroup"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gu-radio-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--glass-gap);

  &.is-vertical {
    flex-direction: column;
  }
}
</style>
