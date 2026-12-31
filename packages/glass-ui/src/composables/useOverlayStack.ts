import { onWatcherCleanup, watch, type Ref } from 'vue'

const openStack: symbol[] = []

function removeFromStack(id: symbol) {
  const idx = openStack.indexOf(id)
  if (idx >= 0) openStack.splice(idx, 1)
}

/**
 * 全局弹层开启顺序栈：用于多层弹窗/抽屉按 Esc 时只关闭最上层。
 * 通过 onWatcherCleanup 在组件卸载或状态关闭时自动移出栈；纯内存操作，SSR 安全。
 */
export function useOverlayStack(id: symbol, active: Ref<boolean>) {
  watch(
    active,
    (on) => {
      removeFromStack(id)
      if (on) openStack.push(id)
      onWatcherCleanup(() => removeFromStack(id))
    },
    { immediate: true },
  )

  return {
    isTopmost: () => openStack[openStack.length - 1] === id,
  }
}
