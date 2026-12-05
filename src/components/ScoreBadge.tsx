import type { Kategori } from '../types'
import { PASSING_GRADE } from '../types'

interface Props {
  kategori: Kategori
  skor: number
  lulus: boolean
  showPassingGrade?: boolean
}

const config: Record<Kategori, { label: string; color: string; bg: string }> = {
  TWK: { label: 'TWK', color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  TIU: { label: 'TIU', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  TKP: { label: 'TKP', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
}

export default function ScoreBadge({ kategori, skor, lulus, showPassingGrade = true }: Props) {
  const c = config[kategori]
  const passing = PASSING_GRADE[kategori]

  return (
    <div className={`rounded-xl border-2 p-4 text-center ${c.bg} ${lulus ? '' : 'border-red-200 bg-red-50'}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${lulus ? c.color : 'text-red-500'}`}>
        {c.label}
      </p>
      <p className={`text-3xl font-bold ${lulus ? c.color : 'text-red-600'}`}>{skor}</p>
      {showPassingGrade && (
        <p className="text-xs text-gray-500 mt-1">
          Minimal {passing}
        </p>
      )}
      <span
        className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-medium ${
          lulus ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}
      >
        {lulus ? '✓ Lulus' : '✗ Tidak Lulus'}
      </span>
    </div>
  )
}
