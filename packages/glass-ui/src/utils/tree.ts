import type { GlassTreeNode } from '../types'

export interface FlatTreeNode {
  node: GlassTreeNode
  depth: number
  hasChildren: boolean
  expanded: boolean
}

export function collectBranchValues(nodes: GlassTreeNode[]): Array<string | number> {
  const values: Array<string | number> = []
  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      values.push(node.value)
      values.push(...collectBranchValues(node.children))
    }
  }
  return values
}

export function collectLeaves(nodes: GlassTreeNode[]): GlassTreeNode[] {
  const leaves: GlassTreeNode[] = []
  for (const node of nodes) {
    if (node.children && node.children.length > 0) leaves.push(...collectLeaves(node.children))
    else leaves.push(node)
  }
  return leaves
}

export function findTreeNode(nodes: GlassTreeNode[], value: string | number): GlassTreeNode | undefined {
  for (const node of nodes) {
    if (node.value === value) return node
    if (node.children && node.children.length > 0) {
      const found = findTreeNode(node.children, value)
      if (found) return found
    }
  }
  return undefined
}

export function findNodeLabel(nodes: GlassTreeNode[], value: string | number): string | undefined {
  return findTreeNode(nodes, value)?.label
}

export function flattenTree(
  nodes: GlassTreeNode[],
  expandedKeys: Array<string | number>,
): FlatTreeNode[] {
  const expandedSet = new Set(expandedKeys)
  const result: FlatTreeNode[] = []

  const walk = (list: GlassTreeNode[], depth: number) => {
    for (const node of list) {
      const hasChildren = Boolean(node.children && node.children.length > 0)
      const expanded = hasChildren && expandedSet.has(node.value)
      result.push({ node, depth, hasChildren, expanded })
      if (hasChildren && expanded) walk(node.children!, depth + 1)
    }
  }

  walk(nodes, 0)
  return result
}
