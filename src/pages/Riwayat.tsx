import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useHistoryStore } from '../store/historyStore'
import { useProgressStore } from '../store/progressStore'
import { clearAllData } from '../utils/storage'
import { formatDurasi } from '../utils/scoring'
import Chart from '../components/Chart'
import EmptyState from '../components/EmptyState'

export default function Riwayat() {
  const sessions = useHistoryStore((s) => s.sessions)
  const hapusSemua = useHistoryStore((s) => s.hapusSemua)
  const resetProgress = useProgressStore((s) => s.reset)
  const [showKonfirmasi, setShowKonfirmasi] = useState(false)

  function handleHapusSemua() {
    hapusSemua()
    resetProgress()
    clearAllData()
    setShowKonfirmasi(false)
  }

  if (sessions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">📊 Riwayat Try Out</h1>
        <EmptyState
          ikon="📝"
          judul="Belum ada riwayat try out"
          deskripsi="Kerjakan try out pertamamu untuk melihat perkembangan skor dari waktu ke waktu."
          cta={{ label: 'Mulai Try Out Pertama', to: '/tryout' }}
        />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">📊 Riwayat Try Out</h1>
          <p className="text-sm text-gray-500 mt-1">{sessions.length} sesi tersimpan</p>
        </div>
        <button
          onClick={() => setShowKonfirmasi(true)}
          className="px-3 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
        >
          🗑️ Hapus Semua
        </button>
      </div>

      {/* Grafik tren */}
      {sessions.length >= 2 && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h3 className="font-semibold text-gray-800 mb-3 text-sm">Tren Skor Total</h3>
          <Chart sessions={sessions} />
        </div>
      )}

      {/* Statistik ringkas */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-gray-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-blue-600">
            {Math.max(...sessions.map((s) => s.skor.total))}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">Skor Tertinggi</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-green-600">
            {Math.round(sessions.reduce((a, s) => a + s.skor.total, 0) / sessions.length)}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">Rata-rata</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-purple-600">
            {sessions.filter((s) => s.passingStatus.semua).length}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">Semua Lulus</p>
        </div>
      </div>

      {/* List riwayat */}
      <div className="space-y-3">
        {sessions.map((s, i) => {
          const tanggal = new Date(s.tanggal).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit',
          })
          return (
            <Link
              key={s.id}
              to={`/tryout/hasil/${s.id}`}
              className="block bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-sm font-semibold text-gray-800">
                      {s.mode === 'full' ? '🏆 Full SKD' : `🎯 ${s.topik ?? 'Per Topik'}`}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        s.passingStatus.semua
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {s.passingStatus.semua ? '✓ Lulus Semua' : 'Belum Lulus Semua'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{tanggal} · {formatDurasi(s.durasi)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-2xl font-bold text-blue-600">{s.skor.total}</p>
                  <div className="flex gap-1 text-xs text-gray-500 mt-0.5 justify-end">
                    <span className={s.passingStatus.twk ? 'text-green-600' : 'text-red-500'}>
                      TWK:{s.skor.twk}
                    </span>
                    <span>·</span>
                    <span className={s.passingStatus.tiu ? 'text-green-600' : 'text-red-500'}>
                      TIU:{s.skor.tiu}
                    </span>
                    <span>·</span>
                    <span className={s.passingStatus.tkp ? 'text-green-600' : 'text-red-500'}>
                      TKP:{s.skor.tkp}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Modal konfirmasi hapus */}
      {showKonfirmasi && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="text-center mb-4">
              <span className="text-5xl">🗑️</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-2">
              Hapus Semua Data?
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              Semua riwayat try out dan progres belajar akan dihapus permanen.
              Tindakan ini tidak bisa dibatalkan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowKonfirmasi(false)}
                className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={handleHapusSemua}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"
              >
                Ya, Hapus Semua
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
