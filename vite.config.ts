import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Stability hardening:
// If a dependency ships a corrupted *.map, Vite's esbuild-based dep optimizer can crash.
// Disabling sourcemap parsing here prevents errors like:
// "Unexpected end of file in source map".
export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Applies to Vite's internal esbuild transform
  esbuild: {
    sourcemap: false,
  },
  // Applies to dev dependency pre-bundling (optimizer)
  optimizeDeps: {
    esbuildOptions: {
      sourcemap: false,
    },
  },
  // Just to be explicit
  build: {
    sourcemap: false,
  },
})
