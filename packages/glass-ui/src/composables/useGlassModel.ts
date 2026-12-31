import type { Ref } from 'vue'
import { useVModel } from '@vueuse/core'

/**
 * 组件统一 v-model 入口（受控与非受控双模式）。
 * 基于 VueUse useVModel 的 passive 模式：本地维护状态代理，同时同步外部 prop 变化并发出 update:modelValue，
 * 避免非 passive 模式下未传 v-model 时组件内部交互被 props 默认值锁死的问题。
 * 默认绑定 modelValue，可通过 key 绑定其他受控属性（如 currentPage / pageSize / visible）。
 */
export function useGlassModel<T>(
  props: object,
  emit: (event: any, ...args: any[]) => void,
  defaultValue: T,
  key = 'modelValue',
): Ref<T> {
  return useVModel(props as Record<string, any>, key, emit, {
    passive: true,
    defaultValue,
    clone: false,
  }) as Ref<T>
}
