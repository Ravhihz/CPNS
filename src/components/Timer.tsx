import { useEffect, useRef } from 'react'
import { formatDurasi } from '../utils/scoring'
import { useTryOutStore } from '../store/tryoutStore'

interface Props {
  onHabis: () => void
}

export default function Timer({ onHabis }: Props) {
  const waktuTersisa = useTryOutStore((s) => s.waktuTersisa)
  const durasiMaksimal = useTryOutStore((s) => s.durasiMaksimal)
  const sedangBerjalan = useTryOutStore((s) => s.sedangBerjalan)
  const tickTimer = useTryOutStore((s) => s.tickTimer)
  const onHabisRef = useRef(onHabis)
  onHabisRef.current = onHabis

  useEffect(() => {
    if (!sedangBerjalan) return
    const interval = setInterval(() => {
      tickTimer()
    }, 1000)
    return () => clearInterval(interval)
  }, [sedangBerjalan, tickTimer])

  useEffect(() => {
    if (sedangBerjalan && waktuTersisa === 0) {
      onHabisRef.current()
    }
  }, [waktuTersisa, sedangBerjalan])

  const persen = durasiMaksimal > 0 ? (waktuTersisa / durasiMaksimal) * 100 : 0
  const isKritis = persen <= 10
  const isMenipis = persen <= 25

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg font-mono font-bold text-lg transition-colors ${
        isKritis
          ? 'bg-red-100 text-red-700 animate-pulse'
          : isMenipis
          ? 'bg-orange-100 text-orange-700'
          : 'bg-gray-100 text-gray-700'
      }`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" strokeWidth={2} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
      </svg>
      {formatDurasi(waktuTersisa)}
    </div>
  )
}
