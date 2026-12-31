<script setup lang="ts">
import { computed, provide } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { GlassCheckboxGroupKey } from './context'
import type { GlassCheckboxGroupEmits, GlassCheckboxGroupProps, GlassCheckboxValue } from './types'

const props = withDefaults(defineProps<GlassCheckboxGroupProps>(), {
  modelValue: () => [],
  disabled: false,
  direction: 'horizontal',
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassCheckboxGroupEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const model = useGlassModel<GlassCheckboxValue[]>(props, emit, [])

const disabled = computed(() => props.disabled)

provide(GlassCheckboxGroupKey, {
  model,
  disabled,
  toggle(value, checked) {
    const next = checked ? [...model.value, value] : model.value.filter((item) => item !== value)
    model.value = next
    emit('change', next)
  },
})
</script>

<template>
  <div
    class="gu-checkbox-group"
    :class="[themeClass, sizeClass, `is-${direction}`]"
    :style="accentStyle"
    role="group"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gu-checkbox-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--glass-gap);

  &.is-vertical {
    flex-direction: column;
  }
}
</style>
