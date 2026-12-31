import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { manualChunks, sharedOptimizeDeps, sharedResolve } from '../share/vite.shared'

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue()],
  resolve: {
    ...sharedResolve,
    alias: {
      '@dhlx/glass-ui': fileURLToPath(new URL('../../packages/glass-ui/src/index.ts', import.meta.url)),
    },
  },
  optimizeDeps: sharedOptimizeDeps,
  server: {
    port: 6007,
    host: '127.0.0.1',
  },
  preview: {
    port: 6007,
    host: '127.0.0.1',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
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
