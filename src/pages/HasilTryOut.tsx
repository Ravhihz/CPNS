import { Link, useParams } from 'react-router-dom'
import { useHistoryStore } from '../store/historyStore'
import ScoreBadge from '../components/ScoreBadge'
import { formatDurasi, hitungStatistik } from '../utils/scoring'

export default function HasilTryOut() {
  const { id } = useParams<{ id: string }>()
  const getById = useHistoryStore((s) => s.getById)
  const session = id ? getById(id) : undefined

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-lg font-semibold text-gray-700">Sesi tidak ditemukan</h2>
        <Link to="/tryout" className="mt-4 inline-block text-blue-600 text-sm hover:underline">
          ← Kembali ke Try Out
        </Link>
      </div>
    )
  }

  const stat = hitungStatistik(session.soal)
  const { skor, passingStatus } = session

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* Header hasil */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
        <div className="text-5xl mb-3">
          {passingStatus.semua ? '🎉' : '📊'}
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          {passingStatus.semua ? 'Selamat! Semua Lulus!' : 'Hasil Try Out'}
        </h1>
        <p className="text-sm text-gray-500">
          {session.mode === 'full' ? 'Full SKD' : `Per Topik · ${session.topik ?? ''}`}
        </p>

        {/* Waktu pengerjaan vs referensi */}
        <div className="mt-4 inline-flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-5 py-3">
          <div className="text-center">
            <p className="text-xl font-bold font-mono text-gray-800">{formatDurasi(session.durasi)}</p>
            <p className="text-xs text-gray-500">Waktu kamu</p>
          </div>
          {session.durasiMaksimal > 0 && (
            <>
              <span className="text-gray-300 text-lg">vs</span>
              <div className="text-center">
                <p className="text-xl font-bold font-mono text-gray-400">{formatDurasi(session.durasiMaksimal)}</p>
                <p className="text-xs text-gray-400">Standar ujian</p>
              </div>
              <div className="text-center">
                {session.durasi <= session.durasiMaksimal ? (
                  <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                    ✓ Dalam waktu
                  </span>
                ) : (
                  <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded-full">
                    +{formatDurasi(session.durasi - session.durasiMaksimal)} overtime
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <div className="mt-4">
          <div className="text-4xl font-bold text-blue-600">{skor.total}</div>
          <div className="text-sm text-gray-500">Total Skor</div>
        </div>
      </div>

      {/* Score badges per kategori */}
      <div className="grid grid-cols-3 gap-3">
        <ScoreBadge kategori="TWK" skor={skor.twk} lulus={passingStatus.twk} />
        <ScoreBadge kategori="TIU" skor={skor.tiu} lulus={passingStatus.tiu} />
        <ScoreBadge kategori="TKP" skor={skor.tkp} lulus={passingStatus.tkp} />
      </div>

      {/* Statistik detail */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h3 className="font-semibold text-gray-800 mb-4">Statistik Jawaban</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-green-600">{stat.benar}</p>
            <p className="text-xs text-gray-500 mt-1">Benar</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-red-500">{stat.salah}</p>
            <p className="text-xs text-gray-500 mt-1">Salah</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-400">{stat.kosong}</p>
            <p className="text-xs text-gray-500 mt-1">Kosong</p>
          </div>
        </div>
        <div className="mt-4 bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-green-500 rounded-full"
            style={{ width: `${stat.persenBenar}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1 text-right">{stat.persenBenar}% benar</p>
      </div>

      {/* Status lulus */}
      {!passingStatus.semua && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <h3 className="font-semibold text-orange-800 mb-2">💪 Perlu Ditingkatkan</h3>
          <ul className="text-sm text-orange-700 space-y-1">
            {!passingStatus.twk && <li>• TWK: kurang {65 - skor.twk} poin dari passing grade</li>}
            {!passingStatus.tiu && <li>• TIU: kurang {80 - skor.tiu} poin dari passing grade</li>}
            {!passingStatus.tkp && <li>• TKP: kurang {166 - skor.tkp} poin dari passing grade</li>}
          </ul>
        </div>
      )}

      {/* CTA Buttons */}
      <div className="space-y-3">
        <Link
          to={`/pembahasan/${session.id}`}
          className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold rounded-xl text-sm transition-colors"
        >
          💡 Lihat Pembahasan Lengkap
        </Link>
        <Link
          to="/tryout"
          className="block w-full py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 text-center font-medium rounded-xl text-sm transition-colors"
        >
          🔄 Try Out Lagi
        </Link>
        <Link
          to="/"
          className="block w-full py-3 text-center text-sm text-gray-500 hover:text-gray-700"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
