import { Link } from 'react-router-dom'
import topicsData from '../data/topics.json'
import type { Topic, Kategori } from '../types'
import { useProgressStore } from '../store/progressStore'
import { useHistoryStore } from '../store/historyStore'
import TopicCard from '../components/TopicCard'
import ProgressBar from '../components/ProgressBar'

const topics = topicsData as Topic[]

const KATEGORI_INFO: Record<Kategori, { label: string; desc: string; color: string; bg: string }> = {
  TIU: { label: 'TIU', desc: 'Tes Intelegensia Umum', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  TWK: { label: 'TWK', desc: 'Tes Wawasan Kebangsaan', color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  TKP: { label: 'TKP', desc: 'Tes Karakteristik Pribadi', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
}

export default function Dashboard() {
  const selesai = useProgressStore((s) => s.selesai)
  const sessions = useHistoryStore((s) => s.sessions)

  const tersedia = topics.filter((t) => t.tersedia)
  const belumTersedia = topics.filter((t) => !t.tersedia)
  const jumlahSelesai = tersedia.filter((t) => selesai[t.id]).length
  const persenProgress = tersedia.length > 0 ? Math.round((jumlahSelesai / tersedia.length) * 100) : 0
  const skorTerakhir = sessions[0]?.skor.total ?? null

  const grouped = (['TIU', 'TWK', 'TKP'] as Kategori[]).map((kat) => ({
    kategori: kat,
    topics: tersedia.filter((t) => t.kategori === kat),
  }))

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-1">Halo, Calon ASN! 👋</h1>
        <p className="text-blue-100 text-sm mb-4">
          Siapkan dirimu untuk lolos SKD CPNS. Belajar konsisten setiap hari!
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link
            to="/belajar"
            className="px-4 py-2 bg-white text-blue-700 font-semibold rounded-lg text-sm hover:bg-blue-50 transition-colors"
          >
            📚 Mulai Belajar
          </Link>
          <Link
            to="/tryout"
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg text-sm border border-blue-400 hover:bg-blue-400 transition-colors"
          >
            📝 Try Out Sekarang
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{jumlahSelesai}</p>
          <p className="text-xs text-gray-500 mt-1">Topik Selesai</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{sessions.length}</p>
          <p className="text-xs text-gray-500 mt-1">Sesi Try Out</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">
            {skorTerakhir !== null ? skorTerakhir : '—'}
          </p>
          <p className="text-xs text-gray-500 mt-1">Skor Terakhir</p>
        </div>
      </div>

      {/* Progress belajar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-800">Progress Belajar</h2>
          <span className="text-sm font-bold text-blue-600">{persenProgress}%</span>
        </div>
        <ProgressBar value={persenProgress} color="blue" />
        <p className="text-xs text-gray-500 mt-2">
          {jumlahSelesai} dari {tersedia.length} topik sudah dipelajari
        </p>
      </div>

      {/* Topik per kategori */}
      {grouped.map(({ kategori, topics: kt }) => {
        if (kt.length === 0) return null
        const info = KATEGORI_INFO[kategori]
        return (
          <div key={kategori}>
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border mb-3 ${info.bg}`}>
              <span className={`font-bold text-sm ${info.color}`}>{info.label}</span>
              <span className="text-xs text-gray-500">— {info.desc}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {kt.map((t) => (
                <TopicCard key={t.id} topic={t} selesai={!!selesai[t.id]} jumlahSoal={15} />
              ))}
            </div>
          </div>
        )
      })}

      {/* Topik belum tersedia */}
      {belumTersedia.length > 0 && (
        <div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-orange-200 bg-orange-50 mb-3">
            <span className="text-orange-600 text-sm">🕐</span>
            <span className="text-sm text-orange-700 font-medium">
              {belumTersedia.length} topik lagi akan hadir setelah sesi bimbel berikutnya
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {belumTersedia.map((t) => (
              <TopicCard key={t.id} topic={t} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
