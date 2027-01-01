<script setup lang="ts">
import { computed, inject } from 'vue'
import GlassIcon from '../icon/GlassIcon.vue'
import { GlassMenuContextKey } from './context'
import type { GlassMenuItem, GlassMenuKey } from './types'

const props = withDefaults(
  defineProps<{
    items: GlassMenuItem[]
    level?: number
  }>(),
  {
    level: 0,
  },
)

defineSlots<{
  'item-suffix'?: (props: { item: GlassMenuItem; level: number }) => unknown
}>()

const menu = inject(GlassMenuContextKey)!
const siblingKeys = computed<GlassMenuKey[]>(() => props.items.map((item) => item.key))

function isGroup(item: GlassMenuItem) {
  return Boolean(item.children && item.children.length > 0)
}

function isDisabled(item: GlassMenuItem) {
  return menu.disabled.value || item.disabled
}

function onItemClick(item: GlassMenuItem) {
  if (isDisabled(item)) return
  if (isGroup(item)) menu.toggleOpen(item.key, siblingKeys.value)
  else menu.selectItem(item)
}

function onItemEnter(item: GlassMenuItem) {
  if (menu.trigger.value !== 'hover' || !isGroup(item) || isDisabled(item)) return
  menu.cancelClose(item.key)
  menu.openGroup(item.key, siblingKeys.value)
}

function onItemLeave(item: GlassMenuItem) {
  if (menu.trigger.value !== 'hover' || !isGroup(item)) return
  menu.scheduleClose(item.key)
}
</script>

<template>
  <ul class="gu-menu__list" role="menu">
    <li
      v-for="item in items"
      :key="item.key"
      class="gu-menu__item"
      :class="{ 'is-group': isGroup(item), 'is-divided': item.divided, 'is-disabled': isDisabled(item) }"
      role="none"
      @mouseenter="onItemEnter(item)"
      @mouseleave="onItemLeave(item)"
    >
      <div class="gu-menu__row">
        <button
          type="button"
          class="gu-menu__link"
          :class="{
            'is-active': !isGroup(item) && menu.isSelected(item.key),
            'is-open': isGroup(item) && menu.isOpen(item.key),
            'is-disabled': isDisabled(item),
          }"
          role="menuitem"
          :disabled="isDisabled(item)"
          :aria-haspopup="isGroup(item) ? 'true' : undefined"
          :aria-expanded="isGroup(item) ? menu.isOpen(item.key) : undefined"
          :aria-current="!isGroup(item) && menu.isSelected(item.key) ? 'page' : undefined"
          @click="onItemClick(item)"
        >
          <GlassIcon v-if="item.icon" class="gu-menu__icon" :icon="item.icon" />
          <span class="gu-menu__label">{{ item.label }}</span>
          <GlassIcon
            v-if="isGroup(item)"
            class="gu-menu__caret"
            :class="{ 'is-open': menu.isOpen(item.key) }"
            icon="ep:arrow-right"
          />
        </button>
        <span v-if="$slots['item-suffix']" class="gu-menu__suffix">
          <slot name="item-suffix" :item="item" :level="level" />
        </span>
      </div>
      <Transition name="gu-menu-sub">
        <GlassMenuList
          v-if="isGroup(item) && menu.isOpen(item.key)"
          class="gu-menu__submenu"
          :items="item.children!"
          :level="level + 1"
        >
          <template v-if="$slots['item-suffix']" #item-suffix="slotProps">
            <slot name="item-suffix" v-bind="slotProps" />
          </template>
        </GlassMenuList>
      </Transition>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-menu__list {
  display: flex;
  flex-direction: column;
  gap: var(--glass-space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.gu-menu--horizontal > .gu-menu__list {
  flex-direction: row;
  align-items: center;
}

.gu-menu__item {
  position: relative;
  min-width: 0;

  &.is-divided {
    margin-top: var(--glass-space-xs);
    padding-top: var(--glass-space-xs);
    border-top: var(--glass-border-width) solid var(--glass-divider-color);
  }
}

.gu-menu--horizontal .gu-menu__item.is-divided {
  margin-top: 0;
  margin-left: var(--glass-space-xs);
  padding-top: 0;
  padding-left: var(--glass-space-xs);
  border-top: none;
  border-left: var(--glass-border-width) solid var(--glass-divider-color);
}

.gu-menu__row {
  display: flex;
  align-items: center;
  gap: var(--glass-space-xs);
  min-width: 0;
}

.gu-menu__link {
  @include mix.glass-list-item;

  flex: 1;
  min-width: 0;
  min-height: var(--glass-control-height);

  &:hover:not(:disabled) {
    color: var(--glass-accent);
    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), var(--glass-bg-surface-hover));
  }

  &.is-open {
    color: var(--glass-accent);
  }

  &.is-active {
    color: var(--glass-accent);
    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), transparent);
    font-weight: 600;
  }

  &.is-active:hover:not(:disabled) {
    color: var(--glass-accent);
    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-md), var(--glass-bg-surface-hover));
  }

  &:disabled {
    opacity: var(--glass-disabled-opacity);
    cursor: not-allowed;
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-menu__suffix {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: var(--glass-space-xs);
}

.gu-menu__icon {
  flex-shrink: 0;
  color: var(--glass-text-secondary);
}

.gu-menu__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gu-menu__caret {
  flex-shrink: 0;
  color: var(--glass-text-secondary);
  transition: transform var(--glass-motion-fast) var(--glass-ease-standard);

  &.is-open {
    transform: rotate(90deg);
  }
}

.gu-menu--horizontal .gu-menu__caret {
  transform: rotate(90deg);

  &.is-open {
    transform: rotate(-90deg);
  }
}

.gu-menu__submenu {
  margin: var(--glass-space-xs) 0 0 var(--glass-space-md);
  padding-left: var(--glass-space-sm);
  border-left: var(--glass-border-width) solid var(--glass-divider-color);
}

.gu-menu--horizontal .gu-menu__submenu {
  @include mix.glass-dropdown-surface;

  position: absolute;
  top: calc(100% + var(--glass-space-xs));
  left: 0;
  z-index: var(--glass-z-popper);
  min-width: calc(var(--glass-control-height) * 6);
  margin: 0;
  padding: var(--glass-space-xs);
  border-left: none;
  border-radius: var(--glass-radius);
}

.gu-menu--horizontal .gu-menu__submenu .gu-menu__submenu {
  top: calc(-1 * var(--glass-space-xs));
  left: 100%;
}

.gu-menu-sub-enter-active,
.gu-menu-sub-leave-active {
  @include mix.glass-fade-slide-transition(var(--glass-motion-fast));
}

.gu-menu-sub-enter-from,
.gu-menu-sub-leave-to {
  opacity: 0;
  transform: translateY(calc(-1 * var(--glass-space-xs)));
}
</style>
