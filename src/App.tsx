import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ArchPage from './pages/ArchPage'
import BackPage from './pages/BackPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/arch" element={<ArchPage />} />
        <Route path="/back" element={<BackPage />} />
        <Route path="*"    element={<Navigate to="/arch" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
