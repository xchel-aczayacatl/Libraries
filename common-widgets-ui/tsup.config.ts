import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    'common-ui': 'src/common-ui.ts'
  },

  format: ['esm', 'cjs'],

  dts: true,
  sourcemap: true,
  clean: true,

  splitting: false,
  bundle: true,

  external: [
    'react',
    'react-dom',
    'react/jsx-runtime'
  ],

  loader: {
    '.css': 'css'
  }
});