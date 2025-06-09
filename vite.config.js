import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  root: './public',              // ← Dice a Vite: "la tua root è public/"
  publicDir: false,              // ← Disabilita cartella public di default
  build: {
    outDir: '../dist',           // ← Output nella root del progetto
    emptyOutDir: true            // Pulisce dist/ ad ogni build
  },
  server: {
  port: 3000
  }
})
