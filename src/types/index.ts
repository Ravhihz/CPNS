// ============================================================
// Topic & Materi
// ============================================================

export type Kategori = 'TIU' | 'TWK' | 'TKP'
export type Warna = 'tiu' | 'twk' | 'tkp'
export type Tingkat = 'mudah' | 'sedang' | 'sulit'

export interface Topic {
  id: string
  nama: string
  kategori: Kategori
  deskripsi: string
  ikon: string
  warna: Warna
  tersedia: boolean
}

export interface TeoriSection {
  judul: string
  isi: string
}

export interface Soal {
  id: string
  soal: string
  opsi: string[]
  jawaban: number          // index opsi yang benar (0-based)
  tingkat: Tingkat
  pembahasan: string
}

export interface ContohSoal {
  soal: string
  opsi: string[]
  jawaban: number
  pembahasan: string
}

export interface MateriData {
  id: string
  teori: TeoriSection[]
  tips: string[]
  jebakanUmum: string[]
  contohSoal: ContohSoal[]
  bankSoal: Soal[]
}

// ============================================================
// Try Out
// ============================================================

export type TryOutMode = 'per-topik' | 'full'

export interface SoalResult {
  soalId: string
  topikId: string
  kategori: Kategori
  soal: string
  opsi: string[]
  jawaban: number          // jawaban benar
  jawabanPengguna: number | null
  benar: boolean
  pembahasan: string
  bobotTkp?: number[]      // bobot per opsi untuk TKP
}

export interface SkorBreakdown {
  twk: number
  tiu: number
  tkp: number
  total: number
}

export interface PassingStatus {
  twk: boolean
  tiu: boolean
  tkp: boolean
  semua: boolean
}

export interface TryOutSession {
  id: string
  tanggal: string          // ISO date
  mode: TryOutMode
  topik?: string           // topikId jika mode per-topik
  durasi: number           // detik yang terpakai
  durasiMaksimal: number   // detik total yang diberikan
  soal: SoalResult[]
  skor: SkorBreakdown
  passingStatus: PassingStatus
}

// ============================================================
// Try Out state aktif (dalam progress)
// ============================================================

export interface ActiveSoal extends Soal {
  topikId: string
  kategori: Kategori
  bobotTkp?: number[]
}

export interface TryOutState {
  sessionId: string | null
  mode: TryOutMode | null
  topikId: string | null
  soalList: ActiveSoal[]
  jawabanMap: Record<string, number | null>  // soalId → index pilihan
  soalAktifIndex: number
  waktuBerjalan: number    // detik sejak mulai (naik)
  referensiDurasi: number  // standar waktu ujian untuk perbandingan
  sedangBerjalan: boolean
}

// ============================================================
// Progress belajar
// ============================================================

export interface ProgressState {
  selesai: Record<string, boolean>  // topikId → sudah baca atau belum
}

// ============================================================
// Riwayat
// ============================================================

export interface RiwayatState {
  sessions: TryOutSession[]
}

// ============================================================
// Passing grade SKD resmi
// ============================================================

export const PASSING_GRADE = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
} as const

export const JUMLAH_SOAL_FULL = {
  TWK: 30,
  TIU: 35,
  TKP: 45,
  total: 110,
} as const

export const DURASI_FULL = 100 * 60   // 100 menit dalam detik
export const DURASI_PER_TOPIK = 15 * 60  // 15 menit
export const SOAL_PER_TOPIK = 15
