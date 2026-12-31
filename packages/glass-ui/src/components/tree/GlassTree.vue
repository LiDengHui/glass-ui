<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassFormControl } from '../../composables/useFormItem'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import type { GlassTreeNode } from '../../types'
import { collectBranchValues, flattenTree, type FlatTreeNode } from '../../utils/tree'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassTreeEmits, GlassTreeProps, GlassTreeValue } from './types'

const props = withDefaults(defineProps<GlassTreeProps>(), {
  data: () => [],
  modelValue: '',
  showCheckbox: false,
  defaultExpandAll: false,
  defaultExpandedKeys: undefined,
  expandOnClickNode: true,
  bordered: true,
  disabled: false,
  validateEvent: true,
  emptyText: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTreeEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()
const { isDisabled, labelledBy, validate } = useGlassFormControl(props)
const model = useGlassModel<GlassTreeValue>(props, emit, props.showCheckbox ? [] : '')
const emptyTextValue = computed(() => props.emptyText ?? t('common.empty'))

const expanded = ref<Array<string | number>>(
  props.defaultExpandAll ? collectBranchValues(props.data) : [...(props.defaultExpandedKeys ?? [])],
)

watch(
  () => props.data,
  (data) => {
    if (props.defaultExpandAll) expanded.value = collectBranchValues(data)
  },
)

const flatNodes = computed(() => flattenTree(props.data, expanded.value))

const selectedKeys = computed<Array<string | number>>(() => (Array.isArray(model.value) ? model.value : []))
const selectedSet = computed(() => new Set(selectedKeys.value))

function isSelectedNode(node: GlassTreeNode): boolean {
  return !props.showCheckbox && model.value === node.value
}

function selectableLeaves(node: GlassTreeNode): GlassTreeNode[] {
  if (isDisabled.value || node.disabled) return []
  if (node.children && node.children.length > 0) return node.children.flatMap(selectableLeaves)
  return [node]
}

function isChecked(node: GlassTreeNode): boolean {
  const leaves = selectableLeaves(node)
  return leaves.length > 0 && leaves.every((leaf) => selectedSet.value.has(leaf.value))
}

function isIndeterminate(node: GlassTreeNode): boolean {
  const leaves = selectableLeaves(node)
  if (leaves.length === 0) return false
  const checkedCount = leaves.filter((leaf) => selectedSet.value.has(leaf.value)).length
  return checkedCount > 0 && checkedCount < leaves.length
}

function toggleCheck(node: GlassTreeNode) {
  if (isDisabled.value || node.disabled) return
  const leaves = selectableLeaves(node)
  if (leaves.length === 0) return
  const nextSet = new Set(selectedKeys.value)
  const shouldCheck = !isChecked(node)
  for (const leaf of leaves) {
    if (shouldCheck) nextSet.add(leaf.value)
    else nextSet.delete(leaf.value)
  }
  const next = [...nextSet]
  model.value = next
  emit('change', next)
  emit('check', next)
  validate()
}

function toggleExpand(node: GlassTreeNode) {
  if (!node.children || node.children.length === 0) return
  const isExpanded = expanded.value.includes(node.value)
  expanded.value = isExpanded
    ? expanded.value.filter((value) => value !== node.value)
    : [...expanded.value, node.value]
  emit('node-expand', node, !isExpanded)
}

function onNodeClick(item: FlatTreeNode, event: MouseEvent) {
  emit('node-click', item.node, event)
  if (isDisabled.value || item.node.disabled) return
  if (props.expandOnClickNode && item.hasChildren) toggleExpand(item.node)
  if (!props.showCheckbox && model.value !== item.node.value) {
    model.value = item.node.value
    emit('change', item.node.value)
    validate()
  }
}
</script>

<template>
  <div
    class="gu-tree"
    :class="[themeClass, sizeClass, { 'is-plain': !bordered, 'is-disabled': isDisabled }]"
    :style="accentStyle"
    role="tree"
    :aria-label="t('tree.label')"
    :aria-labelledby="labelledBy"
  >
    <div v-if="flatNodes.length === 0" class="gu-tree__empty">{{ emptyTextValue }}</div>
    <div
      v-for="item in flatNodes"
      :key="item.node.value"
      class="gu-tree__node"
      :class="{
        'is-expanded': item.expanded,
        'is-selected': isSelectedNode(item.node),
        'is-disabled': item.node.disabled,
      }"
      role="treeitem"
      :aria-expanded="item.hasChildren ? item.expanded : undefined"
      :aria-selected="showCheckbox ? isChecked(item.node) : isSelectedNode(item.node)"
      :style="{ paddingLeft: `calc(${item.depth} * var(--glass-space-md))` }"
    >
      <button
        v-if="item.hasChildren"
        type="button"
        class="gu-tree__toggle"
        :aria-label="item.expanded ? t('tree.collapse') : t('tree.expand')"
        :disabled="isDisabled"
        @click.stop="toggleExpand(item.node)"
      >
        <GlassIcon class="gu-tree__caret" :class="{ 'is-expanded': item.expanded }" icon="ep:caret-right" />
      </button>
      <span v-else class="gu-tree__toggle gu-tree__toggle--placeholder" aria-hidden="true"></span>
      <input
        v-if="showCheckbox"
        type="checkbox"
        class="gu-tree__checkbox"
        :checked="isChecked(item.node)"
        :indeterminate.prop="isIndeterminate(item.node)"
        :disabled="isDisabled || item.node.disabled"
        :aria-label="item.node.label"
        @change="toggleCheck(item.node)"
        @click.stop
      />
      <button
        type="button"
        class="gu-tree__label"
        :disabled="isDisabled || item.node.disabled"
        @click="onNodeClick(item, $event)"
      >
        <slot name="node" :node="item.node" :depth="item.depth">{{ item.node.label }}</slot>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-tree {
  @include mix.glass-surface;

  width: var(--glass-card-width);
  max-width: 100%;
  padding: var(--glass-space-xs);
  border-radius: var(--glass-radius);
  color: var(--glass-text-color);
  font-size: var(--glass-font-size);

  &.is-plain {
    width: 100%;
    padding: 0;
    border: none;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;

    &::before,
    &::after {
      display: none;
    }
  }

  &.is-disabled {
    @include mix.glass-disabled;
  }
}

.gu-tree__empty {
  padding: var(--glass-space-md);
  @include mix.glass-caption-font;
  text-align: center;
}

.gu-tree__node {
  display: flex;
  align-items: center;
  gap: var(--glass-space-xs);
  min-height: calc(var(--glass-control-height) * 0.82);
  padding: var(--glass-space-xs) var(--glass-space-sm);
  border-radius: calc(var(--glass-radius) * var(--glass-menu-radius-ratio));
  transition: background-color var(--glass-motion-fast) var(--glass-ease-standard);

  &:hover {
    background: var(--glass-bg-surface-hover);
  }

  &.is-selected {
    background: color-mix(in srgb, var(--glass-accent) var(--glass-tint-sm), transparent);

    .gu-tree__label {
      color: var(--glass-accent);
      font-weight: 600;
    }
  }

  &.is-disabled {
    opacity: var(--glass-disabled-opacity);
  }
}

.gu-tree__toggle {
  @include mix.glass-tree-toggle;

  &--placeholder {
    visibility: hidden;
    pointer-events: none;
  }
}

.gu-tree__caret {
  @include mix.glass-caret;
}

.gu-tree__checkbox {
  flex-shrink: 0;
  width: calc(var(--glass-font-size) * 1.05);
  height: calc(var(--glass-font-size) * 1.05);
  margin: 0;
  accent-color: var(--glass-accent);
  cursor: pointer;
}

.gu-tree__label {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--glass-text-color);
  font: inherit;
  line-height: var(--glass-leading-body);
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }

  &:disabled {
    color: var(--glass-text-secondary);
    cursor: not-allowed;
  }
}
</style>
