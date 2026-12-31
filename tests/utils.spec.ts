import { describe, expect, it } from 'vitest'
import { getPathValue, setPathValue } from '../packages/glass-ui/src/utils/path'
import {
  collectBranchValues,
  collectLeaves,
  findNodeLabel,
  findTreeNode,
  flattenTree,
} from '../packages/glass-ui/src/utils/tree'
import { computeFixedPosition } from '../packages/glass-ui/src/utils/position'
import type { GlassTreeNode } from '../packages/glass-ui/src/types'

const treeData: GlassTreeNode[] = [
  {
    label: '华东',
    value: 'east',
    children: [
      { label: '上海', value: 'sh' },
      { label: '杭州', value: 'hz', disabled: true },
    ],
  },
  { label: '北京', value: 'bj' },
]

describe('路径工具 getPathValue / setPathValue', () => {
  it('支持嵌套对象与数组下标路径读写', () => {
    const target: Record<string, unknown> = { a: { b: [{ c: 1 }, { c: 2 }] } }
    expect(getPathValue(target, 'a.b[1].c')).toBe(2)
    expect(getPathValue(target, '')).toBe(target)
    expect(getPathValue(target, 'a.missing.x')).toBeUndefined()
    setPathValue(target, 'a.b[0].c', 9)
    expect(getPathValue(target, 'a.b[0].c')).toBe(9)
    setPathValue(target, 'a.d.e', 'created')
    expect(getPathValue(target, 'a.d.e')).toBe('created')
    setPathValue(target, '', 'ignored')
    expect(Object.prototype.hasOwnProperty.call(target, '')).toBe(false)
  })
})

describe('树工具函数', () => {
  it('收集分支值、叶子节点与查找节点', () => {
    expect(collectBranchValues(treeData)).toEqual(['east'])
    expect(collectLeaves(treeData).map((node) => node.value)).toEqual(['sh', 'hz', 'bj'])
    expect(findTreeNode(treeData, 'hz')?.label).toBe('杭州')
    expect(findTreeNode(treeData, 'none')).toBeUndefined()
    expect(findNodeLabel(treeData, 'sh')).toBe('上海')
    expect(findNodeLabel(treeData, 'none')).toBeUndefined()
  })

  it('flattenTree 根据展开键输出可见节点与深度', () => {
    expect(flattenTree(treeData, []).map((item) => item.node.value)).toEqual(['east', 'bj'])
    const expanded = flattenTree(treeData, ['east'])
    expect(expanded.map((item) => item.node.value)).toEqual(['east', 'sh', 'hz', 'bj'])
    expect(expanded[2]).toMatchObject({ depth: 1, hasChildren: false, expanded: false })
    expect(expanded[0]).toMatchObject({ depth: 0, hasChildren: true, expanded: true })
  })
})

describe('浮层定位 computeFixedPosition', () => {
  const rect = { top: 100, left: 200, width: 100, height: 40, right: 300, bottom: 140 } as DOMRect

  it('四种方位返回对应坐标与位移', () => {
    expect(computeFixedPosition(rect, 'top', 10)).toEqual({ top: 90, left: 250, transform: 'translate(-50%, -100%)' })
    expect(computeFixedPosition(rect, 'bottom', 10)).toEqual({ top: 150, left: 250, transform: 'translate(-50%, 0)' })
    expect(computeFixedPosition(rect, 'left', 10)).toEqual({ top: 120, left: 190, transform: 'translate(-100%, -50%)' })
    expect(computeFixedPosition(rect, 'right', 10)).toEqual({ top: 120, left: 310, transform: 'translate(0, -50%)' })
  })
})
