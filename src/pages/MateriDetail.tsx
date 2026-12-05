import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import topicsData from '../data/topics.json'
import type { Topic, MateriData } from '../types'
import { loadMateri } from '../utils/materi'
import { useProgressStore } from '../store/progressStore'
import LoadingSpinner from '../components/LoadingSpinner'
import QuestionCard from '../components/QuestionCard'

const topics = topicsData as Topic[]

type Tab = 'teori' | 'contoh' | 'tips'

export default function MateriDetail() {
  const { topikId } = useParams<{ topikId: string }>()
  const navigate = useNavigate()
  const [materi, setMateri] = useState<MateriData | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('teori')
  const [revealedContoh, setRevealedContoh] = useState<Record<number, boolean>>({})

  const selesai = useProgressStore((s) => s.selesai)
  const tandaiSelesai = useProgressStore((s) => s.tandaiSelesai)

  const topic = topics.find((t) => t.id === topikId)
  const topicIndex = topics.findIndex((t) => t.id === topikId && t.tersedia)
  const tersediaTopics = topics.filter((t) => t.tersedia)
  const prevTopic = tersediaTopics[topicIndex - 1]
  const nextTopic = tersediaTopics[topicIndex + 1]

  useEffect(() => {
    setLoading(true)
    setMateri(null)
    setTab('teori')
    setRevealedContoh({})
    if (!topikId) return
    loadMateri(topikId).then((m) => {
      setMateri(m)
      setLoading(false)
    })
  }, [topikId])

  if (!topic) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-lg font-semibold text-gray-700">Topik tidak ditemukan</h2>
        <Link to="/belajar" className="mt-4 inline-block text-blue-600 text-sm hover:underline">
          ← Kembali ke daftar topik
        </Link>
      </div>
    )
  }

  if (!topic.tersedia) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">🕐</p>
        <h2 className="text-lg font-semibold text-gray-700">Materi Segera Hadir</h2>
        <p className="text-sm text-gray-500 mt-2">
          Materi <strong>{topic.nama}</strong> sedang disiapkan dari sesi bimbel berikutnya.
        </p>
        <Link to="/belajar" className="mt-4 inline-block text-blue-600 text-sm hover:underline">
          ← Kembali ke daftar topik
        </Link>
      </div>
    )
  }

  const sudahSelesai = !!selesai[topic.id]

  const warnaTab =
    topic.warna === 'tiu' ? 'border-blue-500 text-blue-700' :
    topic.warna === 'twk' ? 'border-green-500 text-green-700' :
    'border-purple-500 text-purple-700'

  const warnaBadge =
    topic.warna === 'tiu' ? 'bg-blue-100 text-blue-700' :
    topic.warna === 'twk' ? 'bg-green-100 text-green-700' :
    'bg-purple-100 text-purple-700'

  const warnaBtn =
    topic.warna === 'tiu' ? 'bg-blue-600 hover:bg-blue-700' :
    topic.warna === 'twk' ? 'bg-green-600 hover:bg-green-700' :
    'bg-purple-600 hover:bg-purple-700'

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/belajar" className="hover:text-blue-600">Belajar</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{topic.nama}</span>
      </div>

      {/* Header topik */}
      <div className="flex items-start gap-4">
        <div className="text-4xl">{topic.ikon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h1 className="text-xl font-bold text-gray-900">{topic.nama}</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${warnaBadge}`}>
              {topic.kategori}
            </span>
            {sudahSelesai && (
              <span className="text-xs text-green-600 font-medium">✓ Sudah dipelajari</span>
            )}
          </div>
          <p className="text-sm text-gray-500">{topic.deskripsi}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {(['teori', 'contoh', 'tips'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === t
                ? `${warnaTab} -mb-px`
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'teori' ? '📖 Teori' : t === 'contoh' ? '✏️ Contoh Soal' : '⚡ Tips Cepat'}
          </button>
        ))}
      </div>

      {/* Konten tab */}
      {loading ? (
        <LoadingSpinner text="Memuat materi..." />
      ) : !materi ? (
        <div className="text-center py-16 text-gray-400">
          <p>Gagal memuat materi. Coba refresh halaman.</p>
        </div>
      ) : (
        <>
          {tab === 'teori' && (
            <div className="space-y-5">
              {materi.teori.map((section, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-gray-100 text-xs flex items-center justify-center font-bold text-gray-600">
                      {i + 1}
                    </span>
                    {section.judul}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {section.isi}
                  </p>
                </div>
              ))}

              {materi.jebakanUmum && materi.jebakanUmum.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                  <h3 className="font-semibold text-red-700 mb-3">⚠️ Jebakan Umum</h3>
                  <ul className="space-y-2">
                    {materi.jebakanUmum.map((j, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                        <span className="mt-0.5 flex-shrink-0">•</span>
                        {j}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {tab === 'contoh' && (
            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Coba jawab sendiri dulu sebelum melihat pembahasan.
              </p>
              {materi.contohSoal.map((cs, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-7 h-7 rounded-lg bg-gray-100 text-sm flex items-center justify-center font-bold text-gray-600">
                      {i + 1}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">Contoh Soal</span>
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line mb-4">
                    {cs.soal}
                  </p>
                  <div className="space-y-2 mb-4">
                    {cs.opsi.map((o, oi) => (
                      <div
                        key={oi}
                        className={`px-3 py-2 rounded-lg text-sm border ${
                          revealedContoh[i] && oi === cs.jawaban
                            ? 'bg-green-50 border-green-400 text-green-800 font-medium'
                            : 'bg-gray-50 border-gray-200 text-gray-700'
                        }`}
                      >
                        {o}
                      </div>
                    ))}
                  </div>
                  {!revealedContoh[i] ? (
                    <button
                      onClick={() => setRevealedContoh((v) => ({ ...v, [i]: true }))}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Lihat Pembahasan →
                    </button>
                  ) : (
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                      <p className="text-xs font-semibold text-blue-700 mb-1">💡 Pembahasan</p>
                      <p className="text-sm text-blue-900 leading-relaxed">{cs.pembahasan}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'tips' && (
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">
                <h3 className="font-semibold text-yellow-800 mb-4">⚡ Tips & Cara Cepat</h3>
                <ul className="space-y-3">
                  {materi.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-yellow-900">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-yellow-200 text-yellow-800 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {materi.jebakanUmum && materi.jebakanUmum.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                  <h3 className="font-semibold text-red-700 mb-3">⚠️ Hindari Jebakan Ini</h3>
                  <ul className="space-y-2">
                    {materi.jebakanUmum.map((j, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                        <span className="mt-0.5">✗</span>
                        {j}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Tombol selesai + navigasi */}
      {!loading && materi && (
        <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
          {!sudahSelesai ? (
            <button
              onClick={() => tandaiSelesai(topic.id)}
              className={`w-full py-3 rounded-lg text-white font-semibold text-sm transition-colors ${warnaBtn}`}
            >
              ✓ Tandai Sudah Dipelajari
            </button>
          ) : (
            <div className="text-center py-2 text-green-600 font-medium text-sm">
              ✓ Topik ini sudah ditandai selesai
            </div>
          )}

          <div className="flex gap-3">
            {prevTopic ? (
              <Link
                to={`/belajar/${prevTopic.id}`}
                className="flex-1 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 text-center hover:bg-gray-50 transition-colors"
              >
                ← {prevTopic.nama}
              </Link>
            ) : <div className="flex-1" />}
            {nextTopic ? (
              <Link
                to={`/belajar/${nextTopic.id}`}
                className="flex-1 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 text-center hover:bg-gray-50 transition-colors"
              >
                {nextTopic.nama} →
              </Link>
            ) : <div className="flex-1" />}
          </div>

          <Link
            to={`/tryout?topik=${topic.id}`}
            className="block w-full py-2 text-center text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            📝 Langsung Latihan Soal →
          </Link>
        </div>
      )}
    </div>
  )
}
