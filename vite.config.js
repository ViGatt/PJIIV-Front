import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vitejs.dev/config/
// Adicionar a propriedade 'base' para deploy no GitHub Pages.
// Base path configurado para o GitHub Pages.
export default defineConfig({
  base: '/PJIIV-Front/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

