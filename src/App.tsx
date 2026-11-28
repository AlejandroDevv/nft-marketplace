import { Route, Routes } from 'react-router-dom'
import CatalogPage from './pages/CatalogPage'
import NftDetailPage from './pages/NftDetailPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/nft/:id" element={<NftDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}