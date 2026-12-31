import fs from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const srcRoot = resolve(__dirname, 'packages/glass-ui/src')
const componentsDir = resolve(srcRoot, 'components')

const componentEntries = Object.fromEntries(
  fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => [`components/${entry.name}/index`, resolve(componentsDir, entry.name, 'index.ts')]),
)

export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: 'packages/glass-ui/dist',
    emptyOutDir: true,
    target: 'esnext',
    cssCodeSplit: false,
    lib: {
      entry: {
        index: resolve(srcRoot, 'index.ts'),
        ...componentEntries,
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ['vue', '@vueuse/core'],
      output: {
        preserveModules: true,
        preserveModulesRoot: srcRoot,
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: (assetInfo) =>
          assetInfo.names?.some((name) => name.endsWith('.css')) ? 'style.css' : 'assets/[name][extname]',
      },
    },
  },
})
