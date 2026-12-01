import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Vercel serves the site from the domain root; GitHub Pages serves it from /birthday_wish/.
export default defineConfig(({ command, isPreview }) => ({
  base: process.env.VERCEL ? '/' : command === 'build' || isPreview ? '/birthday_wish/' : '/',
  plugins: [react()],
}))
