<script setup lang="ts">
import { computed, onBeforeUnmount, provide } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import GlassMenuList from './GlassMenuList.vue'
import { GlassMenuContextKey } from './context'
import type {
  GlassMenuEmits,
  GlassMenuItem,
  GlassMenuKey,
  GlassMenuMode,
  GlassMenuProps,
  GlassMenuTrigger,
} from './types'

const props = withDefaults(defineProps<GlassMenuProps>(), {
  items: () => [],
  modelValue: '',
  openKeys: undefined,
  defaultOpenKeys: () => [],
  mode: 'vertical',
  trigger: 'click',
  accordion: false,
  disabled: false,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassMenuEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()

const selectedKey = useGlassModel<GlassMenuKey>(props, emit, '', 'modelValue')
const openKeys = useGlassModel<GlassMenuKey[]>(props, emit, [...props.defaultOpenKeys], 'openKeys')

const mode = computed<GlassMenuMode>(() => props.mode)
const trigger = computed<GlassMenuTrigger>(() => props.trigger)
const disabled = computed(() => props.disabled)

const closeTimers = new Map<GlassMenuKey, ReturnType<typeof setTimeout>>()

function collectBranchKeys(items: GlassMenuItem[], result: GlassMenuKey[] = []): GlassMenuKey[] {
  for (const item of items) {
    if (item.children && item.children.length > 0) {
      result.push(item.key)
      collectBranchKeys(item.children, result)
    }
  }
  return result
}

function findItem(items: GlassMenuItem[], key: GlassMenuKey): GlassMenuItem | undefined {
  for (const item of items) {
    if (item.key === key) return item
    if (item.children) {
      const found = findItem(item.children, key)
      if (found) return found
    }
  }
  return undefined
}

function descendantKeys(key: GlassMenuKey): GlassMenuKey[] {
  const item = findItem(props.items, key)
  if (!item?.children) return []
  return collectBranchKeys(item.children)
}

function cancelClose(key: GlassMenuKey) {
  const timer = closeTimers.get(key)
  if (timer === undefined) return
  clearTimeout(timer)
  closeTimers.delete(key)
}

function clearTimers() {
  for (const key of [...closeTimers.keys()]) cancelClose(key)
}

function updateOpen(next: GlassMenuKey[]) {
  const current = openKeys.value ?? []
  for (const key of [...closeTimers.keys()]) {
    if (!next.includes(key)) cancelClose(key)
  }
  if (current.length === next.length && current.every((key, index) => key === next[index])) return
  openKeys.value = next
  emit('open-change', next)
}

function closeKey(key: GlassMenuKey) {
  const remove = new Set<GlassMenuKey>([key, ...descendantKeys(key)])
  updateOpen((openKeys.value ?? []).filter((item) => !remove.has(item)))
}

function openGroup(key: GlassMenuKey, siblingKeys: GlassMenuKey[]) {
  cancelClose(key)
  const next = new Set(openKeys.value ?? [])
  if (props.accordion) {
    for (const sibling of siblingKeys) {
      if (sibling === key) continue
      next.delete(sibling)
      for (const descendant of descendantKeys(sibling)) next.delete(descendant)
    }
  }
  next.add(key)
  updateOpen([...next])
}

function toggleOpen(key: GlassMenuKey, siblingKeys: GlassMenuKey[]) {
  if ((openKeys.value ?? []).includes(key)) closeKey(key)
  else openGroup(key, siblingKeys)
}

function scheduleClose(key: GlassMenuKey) {
  cancelClose(key)
  closeTimers.set(
    key,
    setTimeout(() => {
      closeTimers.delete(key)
      closeKey(key)
    }, 160),
  )
}

function isSelected(key: GlassMenuKey) {
  return selectedKey.value === key
}

function isOpen(key: GlassMenuKey) {
  return (openKeys.value ?? []).includes(key)
}

function selectItem(item: GlassMenuItem) {
  if (props.disabled || item.disabled) return
  if (item.children && item.children.length > 0) return
  selectedKey.value = item.key
  emit('select', item.key, item)
  if (props.mode === 'horizontal') {
    clearTimers()
    updateOpen([])
  }
}

onBeforeUnmount(clearTimers)

provide(GlassMenuContextKey, {
  selectedKey,
  openKeys,
  mode,
  trigger,
  disabled,
  isSelected,
  isOpen,
  selectItem,
  toggleOpen,
  openGroup,
  scheduleClose,
  cancelClose,
})
</script>

<template>
  <nav
    class="gu-menu"
    :class="[themeClass, sizeClass, `gu-menu--${mode}`, { 'is-disabled': disabled }]"
    :style="accentStyle"
    :aria-label="t('menu.label')"
  >
    <GlassMenuList :items="items">
      <template v-if="$slots['item-suffix']" #item-suffix="slotProps">
        <slot name="item-suffix" v-bind="slotProps" />
      </template>
    </GlassMenuList>
  </nav>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-menu {
  @include mix.glass-list-surface;

  display: inline-block;
  line-height: var(--glass-leading-body);
  vertical-align: top;
}
</style>
