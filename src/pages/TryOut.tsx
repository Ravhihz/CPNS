import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import topicsData from '../data/topics.json'
import type { Topic } from '../types'
import { DURASI_FULL, DURASI_PER_TOPIK, SOAL_PER_TOPIK, PASSING_GRADE } from '../types'
import { getSoalFromTopik, getSoalFullSKD } from '../utils/materi'
import { useTryOutStore } from '../store/tryoutStore'
import LoadingSpinner from '../components/LoadingSpinner'

const topics = (topicsData as Topic[]).filter((t) => t.tersedia)

export default function TryOut() {
  const [searchParams] = useSearchParams()
  const defaultTopik = searchParams.get('topik') ?? ''
  const [mode, setMode] = useState<'per-topik' | 'full'>('per-topik')
  const [topikDipilih, setTopikDipilih] = useState(defaultTopik)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const mulai = useTryOutStore((s) => s.mulai)

  async function handleMulai() {
    setLoading(true)
    try {
      if (mode === 'per-topik') {
        const topik = topics.find((t) => t.id === topikDipilih)
        if (!topik) return
        const soalList = await getSoalFromTopik(topik, SOAL_PER_TOPIK)
        mulai({ mode: 'per-topik', topikId: topikDipilih, soalList, referensiDurasi: DURASI_PER_TOPIK })
      } else {
        const soalList = await getSoalFullSKD(topicsData as Topic[])
        mulai({ mode: 'full', soalList, referensiDurasi: DURASI_FULL })
      }
      navigate('/tryout/sesi')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner text="Menyiapkan soal..." />

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">📝 Try Out SKD</h1>
        <p className="text-sm text-gray-500 mt-1">Pilih mode latihan sesuai kebutuhanmu</p>
      </div>

      {/* Mode cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => setMode('per-topik')}
          className={`p-5 rounded-xl border-2 text-left transition-all ${
            mode === 'per-topik'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 bg-white hover:border-blue-300'
          }`}
        >
          <div className="text-3xl mb-3">🎯</div>
          <h3 className="font-bold text-gray-800">Per Topik</h3>
          <p className="text-xs text-gray-500 mt-1">
            {SOAL_PER_TOPIK} soal · {DURASI_PER_TOPIK / 60} menit · Fokus satu topik
          </p>
        </button>

        <button
          onClick={() => setMode('full')}
          className={`p-5 rounded-xl border-2 text-left transition-all ${
            mode === 'full'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 bg-white hover:border-blue-300'
          }`}
        >
          <div className="text-3xl mb-3">🏆</div>
          <h3 className="font-bold text-gray-800">Full SKD</h3>
          <p className="text-xs text-gray-500 mt-1">
            ~110 soal · 100 menit · Simulasi ujian nyata
          </p>
        </button>
      </div>

      {/* Pilih topik */}
      {mode === 'per-topik' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Topik</label>
          <select
            value={topikDipilih}
            onChange={(e) => setTopikDipilih(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— Pilih topik —</option>
            {(['TIU', 'TWK', 'TKP'] as const).map((kat) => (
              <optgroup key={kat} label={kat}>
                {topics.filter((t) => t.kategori === kat).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.ikon} {t.nama}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      {/* Info passing grade */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">📋 Passing Grade SKD</h3>
        <div className="grid grid-cols-3 gap-3">
          {(['TWK', 'TIU', 'TKP'] as const).map((k) => (
            <div key={k} className="text-center">
              <p className="text-lg font-bold text-gray-800">{PASSING_GRADE[k]}</p>
              <p className="text-xs text-gray-500">{k}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 text-center">
          TWK & TIU: benar=5 poin · TKP: skala 1–5, tidak ada jawaban salah
        </p>
      </div>

      {/* Tombol mulai */}
      <button
        onClick={handleMulai}
        disabled={(mode === 'per-topik' && !topikDipilih) || loading}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-sm"
      >
        Mulai Try Out →
      </button>
    </div>
  )
}
