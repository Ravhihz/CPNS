import { useEffect, useState } from 'react'
import topicsData from '../data/topics.json'
import type { Topic, MateriData, Kategori } from '../types'
import { loadMateri } from '../utils/materi'

const topics = topicsData as Topic[]
const tersedia = topics.filter((t) => t.tersedia)

type Filter = Kategori | 'SEMUA'

interface TopikRingkasan {
  topic: Topic
  materi: MateriData | null
}

export default function CaraCepat() {
  const [data, setData] = useState<TopikRingkasan[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<Filter>('SEMUA')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  useEffect(() => {
    Promise.all(
      tersedia.map(async (t) => ({
        topic: t,
        materi: await loadMateri(t.id),
      }))
    ).then((results) => {
      setData(results)
      setLoading(false)
    })
  }, [])

  const filtered = data.filter(
    (d) => filter === 'SEMUA' || d.topic.kategori === filter
  )

  const warnaConfig = {
    tiu: { border: 'border-blue-200', bg: 'bg-blue-50', badge: 'bg-blue-100 text-blue-700', title: 'text-blue-800' },
    twk: { border: 'border-green-200', bg: 'bg-green-50', badge: 'bg-green-100 text-green-700', title: 'text-green-800' },
    tkp: { border: 'border-purple-200', bg: 'bg-purple-50', badge: 'bg-purple-100 text-purple-700', title: 'text-purple-800' },
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5 print:max-w-none print:py-2">
      {/* Header */}
      <div className="flex items-start justify-between print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">⚡ Cara Cepat</h1>
          <p className="text-sm text-gray-500 mt-1">Ringkasan materi — baca 2 menit per topik</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
        >
          🖨️ Cetak
        </button>
      </div>

      {/* Print title */}
      <div className="hidden print:block mb-4">
        <h1 className="text-xl font-bold">Cara Cepat Belajar CPNS SKD</h1>
        <p className="text-sm text-gray-500">Ringkasan materi untuk review cepat</p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap print:hidden">
        {(['SEMUA', 'TIU', 'TWK', 'TKP'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-3" />
          <p className="text-sm">Memuat ringkasan...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
          {filtered.map(({ topic, materi }) => {
            const c = warnaConfig[topic.warna]
            const isOpen = expanded[topic.id] ?? true

            return (
              <div
                key={topic.id}
                className={`rounded-xl border-2 ${c.border} ${c.bg} overflow-hidden print:break-inside-avoid`}
              >
                {/* Card header */}
                <div
                  className="p-4 cursor-pointer print:cursor-default flex items-start justify-between"
                  onClick={() => setExpanded((v) => ({ ...v, [topic.id]: !isOpen }))}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{topic.ikon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className={`font-bold text-sm ${c.title}`}>{topic.nama}</h3>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${c.badge}`}>
                          {topic.kategori}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{topic.deskripsi}</p>
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-400 flex-shrink-0 mt-1 transition-transform print:hidden ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Card body */}
                {isOpen && (
                  <div className="px-4 pb-4 space-y-3 border-t border-opacity-50" style={{ borderColor: 'currentColor' }}>
                    {/* Tips */}
                    {materi?.tips && materi.tips.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-1.5 mt-3">⚡ Poin Kunci</p>
                        <ul className="space-y-1">
                          {materi.tips.map((tip, i) => (
                            <li key={i} className="text-xs text-gray-700 flex items-start gap-1.5">
                              <span className="text-gray-400 mt-0.5 flex-shrink-0">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Jebakan */}
                    {materi?.jebakanUmum && materi.jebakanUmum.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-red-600 mb-1.5">⚠️ Hindari</p>
                        <ul className="space-y-1">
                          {materi.jebakanUmum.map((j, i) => (
                            <li key={i} className="text-xs text-red-700 flex items-start gap-1.5">
                              <span className="mt-0.5 flex-shrink-0">✗</span>
                              {j}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!materi && (
                      <p className="text-xs text-gray-400 italic">Gagal memuat ringkasan</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
