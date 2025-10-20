import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UserPage from './pages/UserPage'
import AdminLayout from './pages/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import DocumentManagement from './pages/DocumentManagement'
import IndexingManagement from './pages/IndexingManagement'
import ToneCustomization from './pages/ToneCustomization'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* User Pages */}
        <Route path="/" element={<UserPage />} />

        {/* Admin Pages */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="documents" element={<DocumentManagement />} />
          <Route path="indexing" element={<IndexingManagement />} />
          <Route path="tone" element={<ToneCustomization />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
