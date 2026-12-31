import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { manualChunks, sharedOptimizeDeps, sharedResolve } from './apps/share/vite.shared'

export default defineConfig({
  plugins: [vue()],
  resolve: sharedResolve,
  optimizeDeps: sharedOptimizeDeps,
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks,
      },
    },
  },
})
