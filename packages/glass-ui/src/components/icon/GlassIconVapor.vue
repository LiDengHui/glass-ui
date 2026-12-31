<script setup vapor lang="ts">
import { useGlassIcon } from './useGlassIcon'
import type { GlassIconProps } from './types'

const props = defineProps<GlassIconProps>()
const { localThemeClass, localSizeClass, size, maskUrl, iconStyle } = useGlassIcon(props)
</script>

<template>
  <span
    class="gu-icon"
    :class="[localThemeClass, localSizeClass, `is-${size}`, { 'is-spin': spin, 'is-empty': !maskUrl }]"
    :style="iconStyle"
    aria-hidden="true"
  ></span>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-icon {
  @include mix.glass-icon;
}

@include mix.glass-icon-spin;
</style>
