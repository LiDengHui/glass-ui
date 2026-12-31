import { createApp, h, nextTick, reactive, vaporInteropPlugin, type App, type Component } from 'vue'

export interface MountedGlass {
  host: HTMLDivElement
  props: Record<string, unknown>
  unmount: () => void
  tick: () => Promise<void>
}

/**
 * 基于 Vue createApp 的真实 DOM 挂载工具（不依赖带 Vue peer 限制的 @vue/test-utils）。
 * vModel 为 true 时模拟父组件 v-model 回写；为 false 时不回写 prop（测试非受控场景）。
 */
export function mountGlass(
  component: Component,
  initialProps: Record<string, unknown> = {},
  options: { vModel?: boolean; slots?: Record<string, (...args: any[]) => unknown>; vModelKey?: string } = {},
): MountedGlass {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const vModel = options.vModel ?? true
  const vModelKey = options.vModelKey ?? 'modelValue'
  const props = reactive<Record<string, unknown>>({ ...initialProps })

  const app: App = createApp({
    render() {
      const bound: Record<string, unknown> = { ...props }
      if (vModel && !(`onUpdate:${vModelKey}` in props)) {
        bound[`onUpdate:${vModelKey}`] = (v: unknown) => {
          props[vModelKey] = v
        }
      }
      return h(component, bound, options.slots)
    },
  })
  app.use(vaporInteropPlugin)
  app.mount(host)

  return {
    host,
    props,
    unmount: () => {
      app.unmount()
      host.remove()
      document.body.style.overflow = ''
    },
    tick: () => nextTick(),
  }
}

export function fireClick(el: Element | null) {
  if (!el) throw new Error('fireClick 目标元素不存在')
  ;(el as HTMLElement).click()
}
