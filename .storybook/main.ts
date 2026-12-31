import { mergeConfig } from 'vite'
import { defineMain } from '@storybook/vue3-vite/node'

export default defineMain({
  stories: ['../packages/glass-ui/src/**/*.stories.ts'],
  staticDirs: ['../public'],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  addons: [],
  async viteFinal(config) {
    const merged = mergeConfig(config, {
      resolve: {
        dedupe: ['vue'],
      },
      optimizeDeps: {
        include: ['vue', '@vueuse/core'],
      },
    })
    if (merged.optimizeDeps?.include) {
      merged.optimizeDeps.include = [...new Set(merged.optimizeDeps.include)]
    }
    if (process.env.STORYBOOK_BASE) merged.base = process.env.STORYBOOK_BASE
    return merged
  },
})
