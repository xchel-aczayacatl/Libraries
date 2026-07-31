import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/common-ui.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => format === 'es' ? 'common-ui.js' : 'common-ui.cjs'
    },
  }
})
