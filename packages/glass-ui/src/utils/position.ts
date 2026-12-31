export type GlassPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface FixedPosition {
  top: number
  left: number
  transform: string
}

export function computeFixedPosition(rect: DOMRect, placement: GlassPlacement, gap = 10): FixedPosition {
  switch (placement) {
    case 'top':
      return { top: rect.top - gap, left: rect.left + rect.width / 2, transform: 'translate(-50%, -100%)' }
    case 'bottom':
      return { top: rect.bottom + gap, left: rect.left + rect.width / 2, transform: 'translate(-50%, 0)' }
    case 'left':
      return { top: rect.top + rect.height / 2, left: rect.left - gap, transform: 'translate(-100%, -50%)' }
    default:
      return { top: rect.top + rect.height / 2, left: rect.right + gap, transform: 'translate(0, -50%)' }
  }
}
