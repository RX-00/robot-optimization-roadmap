import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: { output: { entryFileNames: 'roadmap.js' } },
  },
  plugins: [react()],
})
