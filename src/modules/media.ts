import { withBase } from './env'

export const DEFAULT_IMAGE = withBase('DefaultImage.jpg')
export const DEFAULT_VIDEO = withBase('DefaultVideo.mp4')

// Адрес MinIO из ответа веб-сервиса переписывается на маршрут прокси /minio,
// пути mock-файлов из public/ — на базовый путь приложения (на GitHub Pages — /web_rip_frontend/)
const MINIO_ORIGIN = /^https?:\/\/[^/]+:9000\//
export const s3Url = (url: string): string =>
  MINIO_ORIGIN.test(url) ? url.replace(MINIO_ORIGIN, withBase('minio/')) : withBase(url)

export const imageOrDefault = (url: string | null | undefined): string => (url ? s3Url(url) : DEFAULT_IMAGE)
export const videoOrDefault = (url: string | null | undefined): string => (url ? s3Url(url) : DEFAULT_VIDEO)
