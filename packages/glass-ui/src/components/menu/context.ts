import type { InjectionKey, Ref } from 'vue'
import type { GlassMenuItem, GlassMenuKey, GlassMenuMode, GlassMenuTrigger } from './types'

export interface GlassMenuContext {
  selectedKey: Ref<GlassMenuKey>
  openKeys: Ref<GlassMenuKey[]>
  mode: Ref<GlassMenuMode>
  trigger: Ref<GlassMenuTrigger>
  disabled: Ref<boolean>
  isSelected: (key: GlassMenuKey) => boolean
  isOpen: (key: GlassMenuKey) => boolean
  selectItem: (item: GlassMenuItem) => void
  toggleOpen: (key: GlassMenuKey, siblingKeys: GlassMenuKey[]) => void
  openGroup: (key: GlassMenuKey, siblingKeys: GlassMenuKey[]) => void
  scheduleClose: (key: GlassMenuKey) => void
  cancelClose: (key: GlassMenuKey) => void
}

export const GlassMenuContextKey: InjectionKey<GlassMenuContext> = Symbol('GlassMenu')
