import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The resume links appear only when public/resume.pdf exists at build time, so a visitor never gets a 404.
const resumeAvailable = existsSync(fileURLToPath(new URL('./public/resume.pdf', import.meta.url)))

export default defineConfig({
  base: '/',
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
})
