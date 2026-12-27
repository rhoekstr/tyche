import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { pages } from './scripts/pages.ts'

const envPort = process.env.PORT ? Number(process.env.PORT) : undefined

export default defineConfig({
  plugins: [tailwindcss(), pages()],
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // The app runs on Preact. The code still imports from "react", because
      // oxlint only applies its full set of React rules to that name.
      // tsconfig.app.json points the types at Preact in the same way.
      'react-dom/client': 'preact/compat/client',
      react: 'preact/compat',
    },
  },
  server: envPort ? { port: envPort, strictPort: true } : undefined,
})
