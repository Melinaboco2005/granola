import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Chemins relatifs : le site est servi sous /granola/ sur GitHub Pages
  base: './',
  plugins: [react(), tailwindcss()],
})
