export type GlassTheme = 'light' | 'dark'

export type ComponentSize = 'large' | 'default' | 'small'

export type GlassType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface GlassTreeNode {
  label: string
  value: string | number
  disabled?: boolean
  children?: GlassTreeNode[]
}
