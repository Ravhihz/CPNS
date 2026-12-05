import type {
  SoalResult,
  SkorBreakdown,
  PassingStatus,
} from '../types'
import { PASSING_GRADE } from '../types'

/**
 * Bobot soal SKD:
 * TWK & TIU: benar=5, salah/kosong=0
 * TKP: tidak ada salah, tiap opsi punya bobot 1-5
 * Default bobot TKP jika tidak ada bobotTkp: opsi terakhir = 5, ... opsi pertama = 1
 */

function hitungNilaiSatu(soal: SoalResult): number {
  if (soal.kategori === 'TKP') {
    if (soal.jawabanPengguna === null) return 0
    if (soal.bobotTkp && soal.bobotTkp.length > 0) {
      return soal.bobotTkp[soal.jawabanPengguna] ?? 1
    }
    // fallback: opsi ke-0 = 1 poin, opsi ke-(n-1) = n poin
    return soal.jawabanPengguna + 1
  }
  // TWK & TIU
  if (soal.jawabanPengguna === null) return 0
  return soal.jawabanPengguna === soal.jawaban ? 5 : 0
}

export function hitungSkor(soalList: SoalResult[]): SkorBreakdown {
  let twk = 0, tiu = 0, tkp = 0

  for (const s of soalList) {
    const nilai = hitungNilaiSatu(s)
    if (s.kategori === 'TWK') twk += nilai
    else if (s.kategori === 'TIU') tiu += nilai
    else tkp += nilai
  }

  return { twk, tiu, tkp, total: twk + tiu + tkp }
}

export function cekPassing(skor: SkorBreakdown): PassingStatus {
  const twk = skor.twk >= PASSING_GRADE.TWK
  const tiu = skor.tiu >= PASSING_GRADE.TIU
  const tkp = skor.tkp >= PASSING_GRADE.TKP
  return { twk, tiu, tkp, semua: twk && tiu && tkp }
}

export function formatDurasi(detik: number): string {
  const m = Math.floor(detik / 60).toString().padStart(2, '0')
  const s = (detik % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export function hitungStatistik(soalList: SoalResult[]) {
  const benar = soalList.filter((s) => s.benar).length
  const salah = soalList.filter(
    (s) => s.jawabanPengguna !== null && !s.benar
  ).length
  const kosong = soalList.filter((s) => s.jawabanPengguna === null).length
  const total = soalList.length
  const persenBenar = total > 0 ? Math.round((benar / total) * 100) : 0

  return { benar, salah, kosong, total, persenBenar }
}
