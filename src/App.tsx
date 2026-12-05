import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import LoadingSpinner from './components/LoadingSpinner'

// Lazy-load semua halaman agar bundle awal ringan
const Dashboard   = lazy(() => import('./pages/Dashboard'))
const Belajar     = lazy(() => import('./pages/Belajar'))
const MateriDetail = lazy(() => import('./pages/MateriDetail'))
const CaraCepat   = lazy(() => import('./pages/CaraCepat'))
const TryOut      = lazy(() => import('./pages/TryOut'))
const SesiTryOut  = lazy(() => import('./pages/SesiTryOut'))
const HasilTryOut = lazy(() => import('./pages/HasilTryOut'))
const Pembahasan  = lazy(() => import('./pages/Pembahasan'))
const BankSoal    = lazy(() => import('./pages/BankSoal'))
const Riwayat     = lazy(() => import('./pages/Riwayat'))

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <LoadingSpinner />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/"               element={<Dashboard />} />
              <Route path="/belajar"        element={<Belajar />} />
              <Route path="/belajar/:topikId" element={<MateriDetail />} />
              <Route path="/cara-cepat"     element={<CaraCepat />} />
              <Route path="/tryout"         element={<TryOut />} />
              <Route path="/tryout/sesi"    element={<SesiTryOut />} />
              <Route path="/tryout/hasil/:id" element={<HasilTryOut />} />
              <Route path="/pembahasan"     element={<BankSoal />} />
              <Route path="/pembahasan/:id" element={<Pembahasan />} />
              <Route path="/riwayat"        element={<Riwayat />} />
              {/* Fallback */}
              <Route path="*"               element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white mt-8 py-4 text-center text-xs text-gray-400">
          Belajar CPNS SKD · Data tersimpan di browser · Semangat lolos! 🎯
        </footer>
      </div>
    </BrowserRouter>
  )
}
