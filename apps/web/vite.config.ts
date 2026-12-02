import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { staticArticles } from './src/features/leadership-portfolio/static-articles'

export default defineConfig({
  plugins: [react(), staticArticles()],
})
