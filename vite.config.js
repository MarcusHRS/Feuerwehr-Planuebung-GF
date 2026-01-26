import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Hier die neuen Namen eintragen:
      includeAssets: ['favicon.ico', 'apple-touch-icon-v2.png', 'masked-icon.svg'],
      manifest: {
        name: 'Feuerwehr Planübung',
        short_name: 'Planübung',
        description: 'Digitale Führungssimulation für die Feuerwehr',
        theme_color: '#020617',
        background_color: '#020617',
        display: 'standalone',
        orientation: 'landscape',
        icons: [
          {
            src: 'icon-v2-192.png', // <--- NEU V2
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-v2-512.png', // <--- NEU V2
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icon-v2-512.png', // <--- NEU V2
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})