import { useState } from 'react'
import topicsData from '../data/topics.json'
import type { Topic, Kategori } from '../types'
import { useProgressStore } from '../store/progressStore'
import TopicCard from '../components/TopicCard'

const topics = topicsData as Topic[]
const SEMUA = 'SEMUA' as const
type Filter = Kategori | typeof SEMUA

const filterOptions: { value: Filter; label: string }[] = [
  { value: 'SEMUA', label: 'Semua' },
  { value: 'TIU', label: 'TIU' },
  { value: 'TWK', label: 'TWK' },
  { value: 'TKP', label: 'TKP' },
]

export default function Belajar() {
  const [filter, setFilter] = useState<Filter>('SEMUA')
  const [showBelumTersedia, setShowBelumTersedia] = useState(false)
  const selesai = useProgressStore((s) => s.selesai)

  const filtered = topics.filter((t) => {
    if (!showBelumTersedia && !t.tersedia) return false
    if (filter !== 'SEMUA' && t.kategori !== filter) return false
    return true
  })

  const tersedia = topics.filter((t) => t.tersedia)
  const jumlahSelesai = tersedia.filter((t) => selesai[t.id]).length

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Materi Belajar</h1>
        <p className="text-sm text-gray-500 mt-1">
          {jumlahSelesai}/{tersedia.length} topik selesai dipelajari
        </p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              filter === opt.value
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
        <button
          onClick={() => setShowBelumTersedia((v) => !v)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ml-auto ${
            showBelumTersedia
              ? 'bg-orange-100 text-orange-700 border-orange-300'
              : 'bg-white text-gray-500 border-gray-200 hover:border-orange-300'
          }`}
        >
          🕐 Segera Hadir
        </button>
      </div>

      {/* Grid topik */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-sm">Tidak ada topik untuk filter ini</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((t) => (
            <TopicCard key={t.id} topic={t} selesai={!!selesai[t.id]} jumlahSoal={15} />
          ))}
        </div>
      )}
    </div>
  )
}
