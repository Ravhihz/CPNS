import type { MateriData, ActiveSoal, Topic } from '../types'
import { sampleN } from './shuffle'

/**
 * Lazy-load JSON materi per topik.
 * Vite akan split setiap import() jadi chunk terpisah.
 */
export async function loadMateri(topikId: string): Promise<MateriData | null> {
  try {
    const mod = await import(`../data/materi/${topikId}.json`)
    return mod.default as MateriData
  } catch {
    return null
  }
}

/**
 * Ambil N soal acak dari satu topik, sudah dilengkapi topikId & kategori.
 */
export async function getSoalFromTopik(
  topik: Topic,
  jumlah: number
): Promise<ActiveSoal[]> {
  const materi = await loadMateri(topik.id)
  if (!materi) return []

  const sampled = sampleN(materi.bankSoal, jumlah)
  return sampled.map((s) => ({
    ...s,
    topikId: topik.id,
    kategori: topik.kategori,
  }))
}

/**
 * Ambil soal untuk Full SKD dari semua topik yang tersedia.
 * Distribusi proporsional berdasarkan jumlah soal per kategori.
 */
export async function getSoalFullSKD(topikList: Topic[]): Promise<ActiveSoal[]> {
  const tersedia = topikList.filter((t) => t.tersedia)

  const twkTopik = tersedia.filter((t) => t.kategori === 'TWK')
  const tiuTopik = tersedia.filter((t) => t.kategori === 'TIU')
  const tkpTopik = tersedia.filter((t) => t.kategori === 'TKP')

  async function collectFromGroup(
    group: Topic[],
    totalTarget: number
  ): Promise<ActiveSoal[]> {
    if (group.length === 0) return []
    const perTopik = Math.ceil(totalTarget / group.length)
    const all = await Promise.all(
      group.map((t) => getSoalFromTopik(t, perTopik))
    )
    return sampleN(all.flat(), totalTarget)
  }

  const [twkSoal, tiuSoal, tkpSoal] = await Promise.all([
    collectFromGroup(twkTopik, 30),
    collectFromGroup(tiuTopik, 35),
    collectFromGroup(tkpTopik, 45),
  ])

  // Gabung dan acak urutan
  return sampleN([...twkSoal, ...tiuSoal, ...tkpSoal], twkSoal.length + tiuSoal.length + tkpSoal.length)
}
