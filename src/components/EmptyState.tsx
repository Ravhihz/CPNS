import { Link } from 'react-router-dom'

interface Props {
  ikon?: string
  judul: string
  deskripsi?: string
  cta?: { label: string; to: string }
}

export default function EmptyState({ ikon = '📭', judul, deskripsi, cta }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <span className="text-5xl mb-4">{ikon}</span>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{judul}</h3>
      {deskripsi && <p className="text-sm text-gray-500 max-w-sm mb-6">{deskripsi}</p>}
      {cta && (
        <Link
          to={cta.to}
          className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          {cta.label}
        </Link>
      )}
    </div>
  )
}
