<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGlassConfig } from '../../composables/useGlassConfig'
import { useGlassModel } from '../../composables/useGlassModel'
import { useI18n } from '../../i18n'
import { getPathValue } from '../../utils/path'
import GlassIcon from '../icon/GlassIcon.vue'
import type { GlassTableColumn, GlassTableEmits, GlassTableProps, GlassTableSortOrder } from './types'

type TableRow = Record<string, unknown>
interface RowEntry {
  row: TableRow
  depth: number
  key: string | number
  path: string
  hasChildren: boolean
  expanded: boolean
}

const props = withDefaults(defineProps<GlassTableProps>(), {
  data: () => [],
  columns: () => [],
  rowKey: 'id',
  childrenKey: 'children',
  defaultExpandAll: false,
  selection: false,
  selectedKeys: () => [],
  stripe: false,
  border: false,
  emptyText: undefined,
  size: undefined,
  glassTheme: undefined,
  color: undefined,
})

const emit = defineEmits<GlassTableEmits>()
const { localThemeClass: themeClass, localSizeClass: sizeClass, accentStyle } = useGlassConfig(props)
const { t } = useI18n()

const sortProp = ref('')
const sortOrder = ref<GlassTableSortOrder>('')
const emptyTextValue = computed(() => props.emptyText ?? t('common.empty'))
const selectedKeysModel = useGlassModel<Array<string | number>>(props, emit, [], 'selectedKeys')

function rowChildren(row: TableRow): TableRow[] {
  const children = row[props.childrenKey]
  return Array.isArray(children) ? (children as TableRow[]) : []
}

function resolveRowKey(row: TableRow, path: string): string | number {
  const raw = props.rowKey ? getPathValue(row, props.rowKey) : undefined
  return typeof raw === 'string' || typeof raw === 'number' ? raw : path
}

function collectBranchKeys(rows: TableRow[], parentPath = ''): Array<string | number> {
  const keys: Array<string | number> = []
  rows.forEach((row, index) => {
    const path = parentPath ? `${parentPath}.${index}` : String(index)
    const children = rowChildren(row)
    if (children.length > 0) {
      keys.push(resolveRowKey(row, path))
      keys.push(...collectBranchKeys(children, path))
    }
  })
  return keys
}

const expandedKeys = ref<Array<string | number>>([])
watch(
  () => [props.data, props.defaultExpandAll] as const,
  () => {
    if (props.defaultExpandAll) expandedKeys.value = collectBranchKeys(props.data)
  },
  { immediate: true },
)

function hasTreeData(rows: TableRow[]): boolean {
  return rows.some((row) => {
    const children = rowChildren(row)
    return children.length > 0 || hasTreeData(children)
  })
}
const isTree = computed(() => hasTreeData(props.data))

function compareRows(a: TableRow, b: TableRow): number {
  if (!sortProp.value) return 0
  const direction = sortOrder.value === 'asc' ? 1 : -1
  const left = getPathValue(a, sortProp.value)
  const right = getPathValue(b, sortProp.value)
  if (left === right) return 0
  if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction
  return String(left ?? '').localeCompare(String(right ?? '')) * direction
}

function sortTree(rows: TableRow[]): TableRow[] {
  return rows
    .map((row) => {
      const children = rowChildren(row)
      if (children.length === 0) return row
      return { ...row, [props.childrenKey]: sortTree(children) }
    })
    .sort(compareRows)
}

const processedData = computed<TableRow[]>(() => {
  if (!sortProp.value || !sortOrder.value) return props.data
  return sortTree(props.data)
})

function collectEntries(rows: TableRow[], visibleOnly: boolean): RowEntry[] {
  const expandedSet = new Set(expandedKeys.value)
  const entries: RowEntry[] = []
  const walk = (list: TableRow[], depth: number, parentPath: string) => {
    list.forEach((row, index) => {
      const path = parentPath ? `${parentPath}.${index}` : String(index)
      const children = rowChildren(row)
      const hasChildren = children.length > 0
      const key = resolveRowKey(row, path)
      const expanded = hasChildren && expandedSet.has(key)
      entries.push({ row, depth, key, path, hasChildren, expanded })
      if (hasChildren && (!visibleOnly || expanded)) walk(children, depth + 1, path)
    })
  }
  walk(rows, 0, '')
  return entries
}

const flatRows = computed<RowEntry[]>(() => collectEntries(processedData.value, true))
const allRowEntries = computed<RowEntry[]>(() => collectEntries(processedData.value, false))

const selectedSet = computed(() => new Set(selectedKeysModel.value))
const allSelectableKeys = computed(() => allRowEntries.value.map((entry) => entry.key))
const allSelected = computed(
  () => allSelectableKeys.value.length > 0 && allSelectableKeys.value.every((key) => selectedSet.value.has(key)),
)
const someSelected = computed(
  () => allSelectableKeys.value.some((key) => selectedSet.value.has(key)) && !allSelected.value,
)

function emitSelection(nextKeys: Array<string | number>) {
  selectedKeysModel.value = nextKeys
  const nextSet = new Set(nextKeys)
  const rows = allRowEntries.value.filter((entry) => nextSet.has(entry.key)).map((entry) => entry.row)
  emit('selection-change', rows)
}

function toggleRow(entry: RowEntry) {
  const next = selectedSet.value.has(entry.key)
    ? selectedKeysModel.value.filter((key) => key !== entry.key)
    : [...selectedKeysModel.value, entry.key]
  emitSelection(next)
}

function toggleAll() {
  emitSelection(allSelected.value ? [] : allSelectableKeys.value)
}

function toggleExpand(key: string | number) {
  expandedKeys.value = expandedKeys.value.includes(key)
    ? expandedKeys.value.filter((item) => item !== key)
    : [...expandedKeys.value, key]
}

function toggleSort(column: GlassTableColumn) {
  if (!column.sortable) return
  if (sortProp.value !== column.prop) {
    sortProp.value = column.prop
    sortOrder.value = 'asc'
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc'
  } else if (sortOrder.value === 'desc') {
    sortOrder.value = ''
    sortProp.value = ''
  } else {
    sortOrder.value = 'asc'
  }
  emit('sort-change', { prop: sortProp.value, order: sortOrder.value })
}

function sortLabel(column: GlassTableColumn): string {
  if (sortProp.value !== column.prop) return t('table.sortAsc')
  if (sortOrder.value === 'asc') return t('table.sortDesc')
  if (sortOrder.value === 'desc') return t('table.clearSort')
  return t('table.sortAsc')
}

function ariaSort(column: GlassTableColumn) {
  if (sortProp.value !== column.prop) return undefined
  if (sortOrder.value === 'asc') return 'ascending'
  if (sortOrder.value === 'desc') return 'descending'
  return undefined
}

function sortIcon(column: GlassTableColumn): string {
  if (sortProp.value !== column.prop) return 'ep:sort'
  if (sortOrder.value === 'asc') return 'ep:sort-up'
  if (sortOrder.value === 'desc') return 'ep:sort-down'
  return 'ep:sort'
}

function columnWidth(column: GlassTableColumn) {
  if (column.width === undefined) return undefined
  return typeof column.width === 'number' ? `${column.width}px` : column.width
}

function cellValue(row: TableRow, column: GlassTableColumn) {
  const value = getPathValue(row, column.prop)
  return value === undefined || value === null ? '' : String(value)
}
</script>

<template>
  <div class="gu-table" :class="[themeClass, sizeClass]" :style="accentStyle">
    <table class="gu-table__table" :class="{ 'is-stripe': stripe, 'is-border': border }">
      <thead>
        <tr>
          <th v-if="selection" class="gu-table__th gu-table__selection" scope="col">
            <input
              type="checkbox"
              class="gu-table__check"
              :checked="allSelected"
              :indeterminate.prop="someSelected"
              :aria-label="t('table.selectAll')"
              @change="toggleAll"
            />
          </th>
          <th
            v-for="column in columns"
            :key="column.prop"
            class="gu-table__th"
            :style="{ width: columnWidth(column), textAlign: column.align ?? 'left' }"
            :aria-sort="ariaSort(column)"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="gu-table__sort"
              :class="{ 'is-active': sortProp === column.prop && sortOrder }"
              :aria-label="`${column.label} ${sortLabel(column)}`"
              :title="`${column.label} ${sortLabel(column)}`"
              @click="toggleSort(column)"
            >
              <span>{{ column.label }}</span>
              <GlassIcon class="gu-table__sort-icon" :icon="sortIcon(column)" />
            </button>
            <template v-else>{{ column.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(entry, rowIndex) in flatRows"
          :key="entry.key"
          class="gu-table__row"
          @click="emit('row-click', entry.row, rowIndex, $event)"
        >
          <td v-if="selection" class="gu-table__td gu-table__selection" @click.stop>
            <input
              type="checkbox"
              class="gu-table__check"
              :checked="selectedSet.has(entry.key)"
              :aria-label="t('table.selectRow')"
              @change="toggleRow(entry)"
            />
          </td>
          <td
            v-for="(column, columnIndex) in columns"
            :key="column.prop"
            class="gu-table__td"
            :style="{ textAlign: column.align ?? 'left' }"
          >
            <span
              v-if="isTree && columnIndex === 0"
              class="gu-table__tree-cell"
              :style="{ paddingLeft: `calc(${entry.depth} * var(--glass-space-md))` }"
            >
              <button
                v-if="entry.hasChildren"
                type="button"
                class="gu-table__expand"
                :aria-label="entry.expanded ? t('tree.collapse') : t('tree.expand')"
                :aria-expanded="entry.expanded"
                @click.stop="toggleExpand(entry.key)"
              >
                <GlassIcon class="gu-table__caret" :class="{ 'is-expanded': entry.expanded }" icon="ep:caret-right" />
              </button>
              <span v-else class="gu-table__expand gu-table__expand--placeholder" aria-hidden="true"></span>
            </span>
            <slot :name="`cell-${column.prop}`" :row="entry.row" :index="rowIndex" :value="cellValue(entry.row, column)">
              {{ cellValue(entry.row, column) }}
            </slot>
          </td>
        </tr>
        <tr v-if="flatRows.length === 0">
          <td class="gu-table__empty" :colspan="(columns.length || 1) + (selection ? 1 : 0)">
            <slot name="empty">{{ emptyTextValue }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-table {
  @include mix.glass-surface;
  @include mix.glass-scrollbar;

  width: 100%;
  overflow-x: auto;
  border-radius: var(--glass-radius);
  font-size: var(--glass-font-size);
  color: var(--glass-text-color);
}

.gu-table__table {
  width: 100%;
  border-collapse: collapse;

  &.is-border {
    .gu-table__th,
    .gu-table__td {
      border-right: var(--glass-border-width) solid var(--glass-divider-color);

      &:last-child {
        border-right: none;
      }
    }
  }
}

.gu-table__th {
  padding: calc(var(--glass-space-sm) * var(--glass-table-cell-pad-y)) calc(var(--glass-padding-x) * var(--glass-table-cell-pad-x));
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);
  background: var(--glass-bg-surface-hover);
  color: var(--glass-text-color);
  font-weight: 600;
  line-height: var(--glass-leading-tight);
  white-space: nowrap;
}

.gu-table__td {
  padding: calc(var(--glass-space-sm) * var(--glass-table-cell-pad-y)) calc(var(--glass-padding-x) * var(--glass-table-cell-pad-x));
  border-bottom: var(--glass-border-width) solid var(--glass-divider-color);
  line-height: var(--glass-leading-body);
}

.gu-table__row:last-child .gu-table__td {
  border-bottom: none;
}

.gu-table__table.is-stripe .gu-table__row:nth-child(even) .gu-table__td {
  background: var(--glass-bg-surface-faint);
}

.gu-table__row:hover .gu-table__td {
  background: var(--glass-bg-surface-hover);
}

.gu-table__th.gu-table__selection,
.gu-table__td.gu-table__selection {
  width: calc(var(--glass-control-height) * 1.25);
  padding-right: var(--glass-space-xs);
  padding-left: var(--glass-space-md);
  text-align: center;
}

.gu-table__check {
  width: calc(var(--glass-control-height) * var(--glass-check-size-ratio));
  height: calc(var(--glass-control-height) * var(--glass-check-size-ratio));
  margin: 0;
  accent-color: var(--glass-accent);
  vertical-align: middle;
  cursor: pointer;

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-table__tree-cell {
  display: inline-flex;
  align-items: center;
  margin-right: var(--glass-space-xs);
  vertical-align: middle;
}

.gu-table__expand {
  @include mix.glass-tree-toggle;

  &--placeholder {
    visibility: hidden;
    pointer-events: none;
  }
}

.gu-table__caret {
  @include mix.glass-caret;
}

.gu-table__sort {
  display: inline-flex;
  align-items: center;
  gap: var(--glass-space-xs);
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: inherit;
  cursor: pointer;

  &:hover,
  &.is-active {
    color: var(--glass-accent);
  }

  &:focus-visible {
    @include mix.glass-focus-ring;
  }
}

.gu-table__sort-icon {
  @include mix.glass-caption-font;
}

.gu-table__empty {
  padding: var(--glass-space-xl);
  color: var(--glass-text-secondary);
  font-size: calc(var(--glass-font-size) * var(--glass-caption-scale));
  text-align: center;
}
</style>
