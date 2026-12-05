import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useHistoryStore } from '../store/historyStore'
import QuestionCard from '../components/QuestionCard'
import type { SoalResult } from '../types'

type Filter = 'semua' | 'benar' | 'salah' | 'kosong'

export default function Pembahasan() {
  const { id } = useParams<{ id: string }>()
  const getById = useHistoryStore((s) => s.getById)
  const session = id ? getById(id) : undefined
  const [filter, setFilter] = useState<Filter>('semua')

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-lg font-semibold text-gray-700">Pembahasan tidak ditemukan</h2>
        <Link to="/riwayat" className="mt-4 inline-block text-blue-600 text-sm hover:underline">
          ← Lihat Riwayat
        </Link>
      </div>
    )
  }

  function applyFilter(soal: SoalResult): boolean {
    if (filter === 'benar') return soal.benar
    if (filter === 'salah') return soal.jawabanPengguna !== null && !soal.benar
    if (filter === 'kosong') return soal.jawabanPengguna === null
    return true
  }

  const filtered = session.soal.filter(applyFilter)
  const counts = {
    semua: session.soal.length,
    benar: session.soal.filter((s) => s.benar).length,
    salah: session.soal.filter((s) => s.jawabanPengguna !== null && !s.benar).length,
    kosong: session.soal.filter((s) => s.jawabanPengguna === null).length,
  }

  const filterBtns: { key: Filter; label: string; color: string }[] = [
    { key: 'semua', label: `Semua (${counts.semua})`, color: 'gray' },
    { key: 'benar', label: `✓ Benar (${counts.benar})`, color: 'green' },
    { key: 'salah', label: `✗ Salah (${counts.salah})`, color: 'red' },
    { key: 'kosong', label: `— Kosong (${counts.kosong})`, color: 'orange' },
  ]

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">💡 Pembahasan</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {session.mode === 'full' ? 'Full SKD' : `Topik: ${session.topik}`}
            {' · '}
            {new Date(session.tanggal).toLocaleDateString('id-ID', {
              day: 'numeric', month: 'short', year: 'numeric',
            })}
          </p>
        </div>
        <Link
          to={`/tryout/hasil/${session.id}`}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Lihat Hasil
        </Link>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {filterBtns.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filter === f.key
                ? f.color === 'green'
                  ? 'bg-green-600 text-white border-green-600'
                  : f.color === 'red'
                  ? 'bg-red-500 text-white border-red-500'
                  : f.color === 'orange'
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-gray-700 text-white border-gray-700'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Soal list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-sm">Tidak ada soal untuk filter ini</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((soal, i) => {
            // Cari nomor urut asli
            const nomorAsli = session.soal.findIndex((s) => s.soalId === soal.soalId) + 1
            return (
              <QuestionCard
                key={soal.soalId}
                nomor={nomorAsli}
                soal={soal.soal}
                opsi={soal.opsi}
                jawabanBenar={soal.jawaban}
                jawabanDipilih={soal.jawabanPengguna}
                pembahasan={soal.pembahasan}
                mode="review"
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
