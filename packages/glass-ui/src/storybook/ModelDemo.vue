<script setup lang="ts">
import { ref, watch, type Component } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    component: Component
    initial?: unknown
    valueKey?: string
  }>(),
  {
    initial: undefined,
    valueKey: 'modelValue',
  },
)

const inner = ref<unknown>(props.initial)
watch(() => props.initial, (v) => {
  inner.value = v
})
</script>

<template>
  <component
    :is="component"
    v-bind="{ ...$attrs, [valueKey]: inner, ['onUpdate:' + valueKey]: (v: unknown) => { inner = v } }"
  >
    <template v-for="(_, slotName) in $slots" :key="slotName" #[slotName]="slotData">
      <slot :name="slotName" v-bind="(slotData ?? {}) as Record<string, unknown>" />
    </template>
  </component>
</template>
