<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId } from 'vue'
import { useGlassCarousel } from './context'
import type { GlassCarouselItemProps } from './types'

const props = withDefaults(defineProps<GlassCarouselItemProps>(), {
  name: undefined,
  label: '',
})

const uid = useId()
const carousel = useGlassCarousel()

onMounted(() => {
  carousel?.register({ id: uid, label: props.label || (props.name !== undefined ? String(props.name) : '') })
})

onBeforeUnmount(() => {
  carousel?.unregister(uid)
})
</script>

<template>
  <div class="gu-carousel__item" role="group" aria-roledescription="slide">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gu-carousel__item {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}
</style>
