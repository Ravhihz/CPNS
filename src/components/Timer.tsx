import { useEffect } from 'react'
import { formatDurasi } from '../utils/scoring'
import { useTryOutStore } from '../store/tryoutStore'

export default function Timer() {
  const waktuBerjalan = useTryOutStore((s) => s.waktuBerjalan)
  const referensiDurasi = useTryOutStore((s) => s.referensiDurasi)
  const sedangBerjalan = useTryOutStore((s) => s.sedangBerjalan)
  const tickTimer = useTryOutStore((s) => s.tickTimer)

  useEffect(() => {
    if (!sedangBerjalan) return
    const interval = setInterval(tickTimer, 1000)
    return () => clearInterval(interval)
  }, [sedangBerjalan, tickTimer])

  // Warna berubah saat melewati referensi waktu (informatif, bukan peringatan panik)
  const lewatReferensi = referensiDurasi > 0 && waktuBerjalan > referensiDurasi

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono font-bold text-lg transition-colors ${
          lewatReferensi
            ? 'bg-orange-100 text-orange-700'
            : 'bg-gray-100 text-gray-700'
        }`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth={2} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
        </svg>
        {formatDurasi(waktuBerjalan)}
      </div>

      {/* Label referensi — tidak menghitung mundur, hanya info */}
      {referensiDurasi > 0 && (
        <span className={`text-xs font-medium ${lewatReferensi ? 'text-orange-500' : 'text-gray-400'}`}>
          {lewatReferensi
            ? `+${formatDurasi(waktuBerjalan - referensiDurasi)} dari standar`
            : `/ ${formatDurasi(referensiDurasi)}`}
        </span>
      )}
    </div>
  )
}
