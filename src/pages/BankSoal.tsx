import { useEffect, useState } from 'react'
import topicsData from '../data/topics.json'
import type { Topic, MateriData, Soal } from '../types'
import { loadMateri } from '../utils/materi'
import LoadingSpinner from '../components/LoadingSpinner'

const topics = (topicsData as Topic[]).filter((t) => t.tersedia)

interface SoalWithMeta extends Soal {
  topikId: string
  topikNama: string
}

const PAGE_SIZE = 20

export default function BankSoal() {
  const [allSoal, setAllSoal] = useState<SoalWithMeta[]>([])
  const [loading, setLoading] = useState(true)
  const [filterTopik, setFilterTopik] = useState('')
  const [page, setPage] = useState(1)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  useEffect(() => {
    Promise.all(
      topics.map(async (t) => {
        const m: MateriData | null = await loadMateri(t.id)
        if (!m) return []
        return m.bankSoal.map((s) => ({
          ...s,
          topikId: t.id,
          topikNama: t.nama,
        }))
      })
    ).then((results) => {
      setAllSoal(results.flat())
      setLoading(false)
    })
  }, [])

  const filtered = allSoal.filter(
    (s) => !filterTopik || s.topikId === filterTopik
  )

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleFilterChange(topikId: string) {
    setFilterTopik(topikId)
    setPage(1)
    setExpanded({})
  }

  const HURUF = ['A', 'B', 'C', 'D', 'E']

  if (loading) return <LoadingSpinner text="Memuat bank soal..." />

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🔍 Bank Soal</h1>
        <p className="text-sm text-gray-500 mt-1">
          {filtered.length} soal tersedia — klik soal untuk melihat pembahasan
        </p>
      </div>

      {/* Filter topik */}
      <select
        value={filterTopik}
        onChange={(e) => handleFilterChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Semua Topik</option>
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

      {/* Soal list */}
      <div className="space-y-3">
        {paged.map((soal, i) => {
          const nomor = (page - 1) * PAGE_SIZE + i + 1
          const isOpen = expanded[soal.id]
          return (
            <div
              key={soal.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden"
            >
              {/* Soal header - clickable */}
              <button
                className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                onClick={() =>
                  setExpanded((v) => ({ ...v, [soal.id]: !isOpen }))
                }
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-100 text-xs flex items-center justify-center font-bold text-gray-500">
                    {nomor}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                        {soal.topikNama}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        soal.tingkat === 'mudah' ? 'bg-green-100 text-green-700' :
                        soal.tingkat === 'sedang' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {soal.tingkat}
                      </span>
                    </div>
                    <p className="text-sm text-gray-800 line-clamp-2 whitespace-pre-line leading-relaxed">
                      {soal.soal}
                    </p>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Expanded content */}
              {isOpen && (
                <div className="border-t border-gray-100 p-4 space-y-3">
                  {/* Teks soal lengkap */}
                  <p className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                    {soal.soal}
                  </p>
                  {/* Opsi */}
                  <div className="space-y-1.5">
                    {soal.opsi.map((o, oi) => (
                      <div
                        key={oi}
                        className={`flex items-start gap-2 px-3 py-2 rounded-lg text-sm ${
                          oi === soal.jawaban
                            ? 'bg-green-50 border border-green-300 text-green-800 font-medium'
                            : 'bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                          oi === soal.jawaban ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {oi === soal.jawaban ? '✓' : HURUF[oi]}
                        </span>
                        {o}
                      </div>
                    ))}
                  </div>
                  {/* Pembahasan */}
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                    <p className="text-xs font-semibold text-blue-700 mb-1">💡 Pembahasan</p>
                    <p className="text-sm text-blue-900 leading-relaxed">{soal.pembahasan}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Paginasi */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ←
          </button>
          <span className="text-sm text-gray-600">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
