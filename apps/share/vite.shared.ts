export function manualChunks(id: string) {
  const normalized = id.replace(/\\/g, '/')
  if (!normalized.includes('node_modules')) return undefined
  if (normalized.includes('/@vueuse/')) return 'vendor-vueuse'
  if (normalized.includes('/vue/') || normalized.includes('/@vue/')) return 'vendor-vue'
  return 'vendor'
}

export const sharedResolve = {
  dedupe: ['vue'],
}

export const sharedOptimizeDeps = {
  include: ['vue', '@vueuse/core'],
}
