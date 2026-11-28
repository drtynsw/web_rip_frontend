// Сборка для GitHub Pages (vite build --mode pages): веб-сервиса нет, данные только из mock
export const IS_PAGES = import.meta.env.MODE === 'pages'

// '/' локально, '/web_rip_frontend/' на GitHub Pages
export const BASE_URL = import.meta.env.BASE_URL

export const withBase = (path: string): string => `${BASE_URL}${path.replace(/^\//, '')}`
