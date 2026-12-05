import { Link } from 'react-router-dom'
import type { Topic } from '../types'

interface Props {
  topic: Topic
  selesai?: boolean
  jumlahSoal?: number
}

const warnaConfig = {
  tiu: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    icon: 'bg-blue-100',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    check: 'text-blue-500',
  },
  twk: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    badge: 'bg-green-100 text-green-700',
    icon: 'bg-green-100',
    btn: 'bg-green-600 hover:bg-green-700 text-white',
    check: 'text-green-500',
  },
  tkp: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    badge: 'bg-purple-100 text-purple-700',
    icon: 'bg-purple-100',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    check: 'text-purple-500',
  },
}

export default function TopicCard({ topic, selesai = false, jumlahSoal }: Props) {
  const c = warnaConfig[topic.warna]

  if (!topic.tersedia) {
    return (
      <div className={`rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-4 opacity-60 relative`}>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">
            {topic.ikon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-500 text-sm">{topic.nama}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-500">
                {topic.kategori}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 font-medium">
                Segera Hadir
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1 line-clamp-2">{topic.deskripsi}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-3 italic">
          Materi sedang disiapkan, cek lagi nanti 🕐
        </p>
      </div>
    )
  }

  return (
    <Link
      to={`/belajar/${topic.id}`}
      className={`block rounded-xl border-2 ${c.bg} ${c.border} p-4 hover:shadow-md transition-all group`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg ${c.icon} flex items-center justify-center text-xl flex-shrink-0`}>
          {topic.ikon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800 text-sm group-hover:text-gray-900">
              {topic.nama}
            </h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.badge}`}>
              {topic.kategori}
            </span>
            {selesai && (
              <span className={`text-xs font-medium ${c.check}`}>✓ Selesai</span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{topic.deskripsi}</p>
        </div>
      </div>
      {jumlahSoal !== undefined && (
        <p className="text-xs text-gray-400 mt-3">{jumlahSoal} soal latihan tersedia</p>
      )}
    </Link>
  )
}
