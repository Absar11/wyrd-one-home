import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Using relative base so builds work cleanly on GitHub Pages, Vercel, or Netlify
export default defineConfig({
  base: './',
  plugins: [react()],
})
