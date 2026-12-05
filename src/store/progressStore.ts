import { create } from 'zustand'
import { storageGet, storageSet, KEYS } from '../utils/storage'

interface ProgressStore {
  selesai: Record<string, boolean>
  tandaiSelesai: (topikId: string) => void
  reset: () => void
}

export const useProgressStore = create<ProgressStore>((set) => ({
  selesai: storageGet<Record<string, boolean>>(KEYS.PROGRESS, {}),

  tandaiSelesai: (topikId) =>
    set((state) => {
      const updated = { ...state.selesai, [topikId]: true }
      storageSet(KEYS.PROGRESS, updated)
      return { selesai: updated }
    }),

  reset: () => {
    storageSet(KEYS.PROGRESS, {})
    set({ selesai: {} })
  },
}))
