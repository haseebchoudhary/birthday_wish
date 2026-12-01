import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The production build is served from GitHub Pages at /birthday_wish/.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/birthday_wish/' : '/',
  plugins: [react()],
}))
