import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTryOutStore } from '../store/tryoutStore'
import QuestionCard from '../components/QuestionCard'
import Timer from '../components/Timer'

export default function SesiTryOut() {
  const navigate = useNavigate()
  const soalList = useTryOutStore((s) => s.soalList)
  const jawabanMap = useTryOutStore((s) => s.jawabanMap)
  const soalAktifIndex = useTryOutStore((s) => s.soalAktifIndex)
  const sedangBerjalan = useTryOutStore((s) => s.sedangBerjalan)
  const jawab = useTryOutStore((s) => s.jawab)
  const navigasiSoal = useTryOutStore((s) => s.navigasiSoal)
  const submit = useTryOutStore((s) => s.submit)
  const [showKonfirmasi, setShowKonfirmasi] = useState(false)
  const submitRef = useRef(submit)
  submitRef.current = submit

  // Guard: jika tidak ada sesi aktif, kembali ke halaman tryout
  useEffect(() => {
    if (soalList.length === 0) {
      navigate('/tryout', { replace: true })
    }
  }, [])

  if (soalList.length === 0) return null

  const soalAktif = soalList[soalAktifIndex]
  const jumlahDijawab = Object.values(jawabanMap).filter((v) => v !== null).length
  const jumlahBelum = soalList.length - jumlahDijawab

  function handleSubmit() {
    const session = submitRef.current()
    navigate(`/tryout/hasil/${session.id}`, { replace: true })
  }

  function handleWaktuHabis() {
    handleSubmit()
  }

  function konfirmasiSubmit() {
    if (jumlahBelum > 0) {
      setShowKonfirmasi(true)
    } else {
      handleSubmit()
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 sticky top-14 z-10 shadow-sm">
        <div className="text-sm text-gray-600">
          <span className="font-semibold text-gray-800">{soalAktifIndex + 1}</span>
          <span className="text-gray-400"> / {soalList.length}</span>
        </div>
        <Timer onHabis={handleWaktuHabis} />
        <button
          onClick={konfirmasiSubmit}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Selesai
        </button>
      </div>

      {/* Navigasi nomor soal */}
      <div className="bg-white border border-gray-200 rounded-xl p-3">
        <p className="text-xs text-gray-500 mb-2">
          Dijawab: <strong>{jumlahDijawab}</strong> · Belum: <strong className="text-orange-600">{jumlahBelum}</strong>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {soalList.map((_, i) => {
            const dijawab = jawabanMap[soalList[i].id] !== null
            const aktif = i === soalAktifIndex
            return (
              <button
                key={i}
                onClick={() => navigasiSoal(i)}
                className={`w-8 h-8 rounded text-xs font-medium transition-colors ${
                  aktif
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                    : dijawab
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>
      </div>

      {/* Soal aktif */}
      <QuestionCard
        nomor={soalAktifIndex + 1}
        soal={soalAktif.soal}
        opsi={soalAktif.opsi}
        jawabanDipilih={jawabanMap[soalAktif.id] ?? null}
        onPilih={(idx) => jawab(soalAktif.id, idx)}
        mode="aktif"
      />

      {/* Navigasi prev/next */}
      <div className="flex gap-3">
        <button
          onClick={() => navigasiSoal(soalAktifIndex - 1)}
          disabled={soalAktifIndex === 0}
          className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ← Sebelumnya
        </button>
        <button
          onClick={() => navigasiSoal(soalAktifIndex + 1)}
          disabled={soalAktifIndex === soalList.length - 1}
          className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Berikutnya →
        </button>
      </div>

      {/* Modal konfirmasi submit */}
      {showKonfirmasi && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="text-center mb-4">
              <span className="text-4xl">⚠️</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-2">
              Masih ada soal belum dijawab
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              <strong className="text-orange-600">{jumlahBelum} soal</strong> belum dijawab.
              Lanjutkan submit atau kembali mengerjakan?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowKonfirmasi(false)}
                className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Lanjut Kerjakan
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"
              >
                Submit Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
