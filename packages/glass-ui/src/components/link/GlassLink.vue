<script setup lang="ts">
import { computed } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { resolveTypeAccentStyle } from '../../theme/semantic'
import type { GlassLinkEmits, GlassLinkProps } from './types'

const props = withDefaults(defineProps<GlassLinkProps>(), {
  type: 'primary',
  underline: true,
  disabled: false,
  href: undefined,
  target: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassLinkEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle, accent } = useGlassConfig(props)

const linkStyle = computed(() =>
  resolveTypeAccentStyle(accent.value, accentStyle.value as Record<string, string>, props.type),
)

function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <a
    class="gu-link"
    :class="[themeClass, sizeClass, { 'is-disabled': disabled, 'is-underline': underline }]"
    :style="linkStyle"
    :href="disabled ? undefined : href"
    :target="target"
    :role="href ? undefined : 'link'"
    :aria-disabled="disabled || undefined"
    @click="onClick"
  >
    <slot />
  </a>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-link {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-gap);
  color: color-mix(in srgb, var(--glass-accent) var(--glass-accent-text-mix), var(--glass-text-color));
  font-size: var(--glass-font-size);
  line-height: var(--glass-leading-solid);
  text-decoration: none;
  cursor: pointer;
  transition: color var(--glass-motion-fast) var(--glass-ease-standard);

  &.is-underline {
    text-decoration: underline;
  }

  &:hover {
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}
</style>
