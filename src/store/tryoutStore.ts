import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import type {
  ActiveSoal,
  TryOutMode,
  SoalResult,
  TryOutSession,
} from '../types'
import { hitungSkor, cekPassing } from '../utils/scoring'
import { useHistoryStore } from './historyStore'

interface TryOutStore {
  // State sesi aktif
  sessionId: string | null
  mode: TryOutMode | null
  topikId: string | null
  soalList: ActiveSoal[]
  jawabanMap: Record<string, number | null>
  soalAktifIndex: number
  waktuBerjalan: number   // detik sejak mulai (naik)
  referensiDurasi: number // referensi waktu standar ujian (misal 100 menit)
  sedangBerjalan: boolean

  // Actions
  mulai: (params: {
    mode: TryOutMode
    topikId?: string
    soalList: ActiveSoal[]
    referensiDurasi: number
  }) => void
  jawab: (soalId: string, opsiIndex: number) => void
  navigasiSoal: (index: number) => void
  submit: () => TryOutSession
  tickTimer: () => void
  reset: () => void
}

const initialState = {
  sessionId: null,
  mode: null,
  topikId: null,
  soalList: [],
  jawabanMap: {},
  soalAktifIndex: 0,
  waktuBerjalan: 0,
  referensiDurasi: 0,
  sedangBerjalan: false,
}

export const useTryOutStore = create<TryOutStore>((set, get) => ({
  ...initialState,

  mulai: ({ mode, topikId, soalList, referensiDurasi }) => {
    const jawabanMap: Record<string, number | null> = {}
    for (const s of soalList) {
      jawabanMap[s.id] = null
    }
    set({
      sessionId: uuidv4(),
      mode,
      topikId: topikId ?? null,
      soalList,
      jawabanMap,
      soalAktifIndex: 0,
      waktuBerjalan: 0,
      referensiDurasi,
      sedangBerjalan: true,
    })
  },

  jawab: (soalId, opsiIndex) =>
    set((state) => ({
      jawabanMap: { ...state.jawabanMap, [soalId]: opsiIndex },
    })),

  navigasiSoal: (index) =>
    set((state) => ({
      soalAktifIndex: Math.max(0, Math.min(index, state.soalList.length - 1)),
    })),

  tickTimer: () =>
    set((state) => {
      if (!state.sedangBerjalan) return state
      return { waktuBerjalan: state.waktuBerjalan + 1 }
    }),

  submit: () => {
    const state = get()
    const {
      sessionId,
      mode,
      topikId,
      soalList,
      jawabanMap,
      waktuBerjalan,
      referensiDurasi,
    } = state

    const soalResults: SoalResult[] = soalList.map((s) => {
      const jawabanPengguna = jawabanMap[s.id] ?? null
      const benar =
        s.kategori === 'TKP'
          ? false // TKP tidak ada "benar/salah" — skor dari bobot
          : jawabanPengguna === s.jawaban
      return {
        soalId: s.id,
        topikId: s.topikId,
        kategori: s.kategori,
        soal: s.soal,
        opsi: s.opsi,
        jawaban: s.jawaban,
        jawabanPengguna,
        benar,
        pembahasan: s.pembahasan,
        bobotTkp: s.bobotTkp,
      }
    })

    const skor = hitungSkor(soalResults)
    const passingStatus = cekPassing(skor)
    const durasi = durasiMaksimal - waktuTersisa

    const session: TryOutSession = {
      id: sessionId!,
      tanggal: new Date().toISOString(),
      mode: mode!,
      topik: topikId ?? undefined,
      durasi: waktuBerjalan,
      durasiMaksimal: referensiDurasi,
      soal: soalResults,
      skor,
      passingStatus,
    }

    // Simpan ke history
    useHistoryStore.getState().tambah(session)

    // Reset store
    set({ ...initialState })

    return session
  },

  reset: () => set({ ...initialState }),
}))
