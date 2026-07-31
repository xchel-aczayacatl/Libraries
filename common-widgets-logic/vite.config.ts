import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/common-logic.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => format === 'es' ? 'common-logic.js' : 'common-logic.cjs'
    },
    rollupOptions: {
      external: ['socket.io-client']
    }
  }
})
