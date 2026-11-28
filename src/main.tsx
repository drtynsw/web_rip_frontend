import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App'
import { store } from './store'
import { registerSW } from 'virtual:pwa-register'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)

// PWA: регистрация service worker (vite-plugin-pwa), кеширует файлы приложения для офлайн-работы
if ('serviceWorker' in navigator) {
  registerSW({ immediate: true })
}
