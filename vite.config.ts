import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const REPO = 'web_rip_frontend'

// HTTPS: сертификат из папки cert/ (npm run cert), ключи в git не попадают
const certDir = path.resolve(process.cwd(), 'cert')
const https = fs.existsSync(path.join(certDir, 'cert.key'))
  ? {
      key: fs.readFileSync(path.join(certDir, 'cert.key')),
      cert: fs.readFileSync(path.join(certDir, 'cert.crt')),
    }
  : undefined

export default defineConfig(({ mode }) => {
  // GitHub Pages: приложение лежит в /web_rip_frontend/, локально — в корне
  const base = mode === 'pages' ? `/${REPO}/` : '/'

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        devOptions: { enabled: true },
        includeAssets: ['DefaultImage.jpg', 'DefaultVideo.mp4', 'icons/*.png'],
        manifest: {
          name: 'Оценка уязвимости системы — векторы атак',
          short_name: 'Векторы атак',
          description: 'Каталог векторов атак: базовая опасность и год первой массовой фиксации',
          lang: 'ru',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'portrait',
          background_color: '#16232c',
          theme_color: '#2a6db0',
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // офлайн: кешируются файлы приложения и mock-медиа (видео до 5 МБ)
          globPatterns: ['**/*.{js,css,html,png,jpg,svg,mp4}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: 'index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/minio\//],
        },
      }),
    ],
    server: {
      port: 5173,
      host: true, // доступ с телефона по IP ноутбука
      https,
      // реверс-прокси: браузер обращается только к фронтенду, CORS не нужен
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
        '/minio': {
          target: 'http://localhost:9000',
          changeOrigin: true,
          rewrite: (p: string) => p.replace(/^\/minio/, ''),
        },
      },
    },
  }
})
