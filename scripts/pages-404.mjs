// GitHub Pages отдаёт 404.html для неизвестных путей (например, /web_rip_frontend/feed/2):
// копия index.html позволяет React Router открыть такую страницу напрямую
import fs from 'node:fs'

fs.copyFileSync('dist/index.html', 'dist/404.html')
console.log('dist/404.html создан')
