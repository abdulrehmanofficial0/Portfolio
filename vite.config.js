import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Set VITE_BASE_PATH="/your-repo-name/" when deploying to GitHub Pages
// (project sites are served from a sub-path), leave unset for Vercel/Netlify.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    react(),
    {
      name: 'pdf-headers',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url && req.url.includes('.pdf')) {
            const cleanUrl = req.url.split('?')[0]
            const filename = cleanUrl.split('/').pop() || 'Abdul-Rehman-Resume.pdf'
            res.setHeader('Content-Type', 'application/pdf')
            res.setHeader('Content-Disposition', `inline; filename="${filename}"`)
          }
          next()
        })
      },
    },
  ],
})
