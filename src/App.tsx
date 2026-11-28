import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import { ROUTES } from './Routes'
import { TilesPage } from './pages/TilesPage'
import { FeedPage } from './pages/FeedPage'
import { AddPage } from './pages/AddPage'
import { LoginPage } from './pages/LoginPage'
import { BASE_URL } from './modules/env'

function App() {
  return (
    // basename: '/' локально, '/web_rip_frontend/' на GitHub Pages
    <BrowserRouter basename={BASE_URL}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.TILES} element={<TilesPage />} />
          <Route path={ROUTES.FEED} element={<FeedPage />} />
          <Route path={`${ROUTES.FEED}/:id`} element={<FeedPage />} />
          <Route path={ROUTES.ADD} element={<AddPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
