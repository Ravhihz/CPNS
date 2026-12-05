import { useState } from 'react'

interface Props {
  nomor: number
  soal: string
  opsi: string[]
  jawabanBenar?: number      // wajib di mode review
  jawabanDipilih: number | null
  onPilih?: (index: number) => void
  pembahasan?: string
  mode: 'aktif' | 'review'
}

const HURUF = ['A', 'B', 'C', 'D', 'E']

export default function QuestionCard({
  nomor,
  soal,
  opsi,
  jawabanBenar,
  jawabanDipilih,
  onPilih,
  pembahasan,
  mode,
}: Props) {
  const [showPembahasan, setShowPembahasan] = useState(false)

  function getOpsiClass(idx: number) {
    const base =
      'w-full text-left px-4 py-3 rounded-lg border-2 text-sm transition-all flex items-start gap-3'

    if (mode === 'aktif') {
      if (jawabanDipilih === idx) {
        return `${base} border-blue-500 bg-blue-50 text-blue-800 font-medium`
      }
      return `${base} border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50 cursor-pointer`
    }

    // mode review
    if (idx === jawabanBenar) {
      return `${base} border-green-500 bg-green-50 text-green-800 font-medium`
    }
    if (jawabanDipilih === idx && idx !== jawabanBenar) {
      return `${base} border-red-400 bg-red-50 text-red-800`
    }
    return `${base} border-gray-100 bg-gray-50 text-gray-500`
  }

  function getOpsiIcon(idx: number) {
    if (mode === 'review') {
      if (idx === jawabanBenar) return '✓'
      if (jawabanDipilih === idx && idx !== jawabanBenar) return '✗'
    }
    return HURUF[idx]
  }

  const statusReview =
    mode === 'review'
      ? jawabanDipilih === null
        ? 'kosong'
        : jawabanDipilih === jawabanBenar
        ? 'benar'
        : 'salah'
      : null

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header soal */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600">
            {nomor}
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {statusReview && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    statusReview === 'benar'
                      ? 'bg-green-100 text-green-700'
                      : statusReview === 'salah'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {statusReview === 'benar' ? '✓ Benar' : statusReview === 'salah' ? '✗ Salah' : '— Tidak dijawab'}
                </span>
              )}
            </div>
            {/* Render soal dengan whitespace */}
            <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-line">{soal}</p>
          </div>
        </div>
      </div>

      {/* Opsi */}
      <div className="p-4 space-y-2">
        {opsi.map((o, idx) => (
          <button
            key={idx}
            className={getOpsiClass(idx)}
            onClick={() => mode === 'aktif' && onPilih?.(idx)}
            disabled={mode === 'review'}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                mode === 'review' && idx === jawabanBenar
                  ? 'bg-green-500 text-white'
                  : mode === 'review' && jawabanDipilih === idx && idx !== jawabanBenar
                  ? 'bg-red-400 text-white'
                  : jawabanDipilih === idx && mode === 'aktif'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {getOpsiIcon(idx)}
            </span>
            <span className="flex-1 text-left">{o}</span>
          </button>
        ))}
      </div>

      {/* Pembahasan (mode review) */}
      {mode === 'review' && pembahasan && (
        <div className="border-t border-gray-100">
          <button
            onClick={() => setShowPembahasan((v) => !v)}
            className="w-full px-4 py-3 text-sm text-blue-600 font-medium flex items-center justify-between hover:bg-blue-50 transition-colors"
          >
            <span>💡 Lihat Pembahasan</span>
            <svg
              className={`w-4 h-4 transition-transform ${showPembahasan ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showPembahasan && (
            <div className="px-4 pb-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                <p className="text-sm text-blue-900 leading-relaxed whitespace-pre-line">{pembahasan}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
