import { create } from 'zustand'
import type { TryOutSession } from '../types'
import { storageGet, storageSet, KEYS } from '../utils/storage'

interface HistoryStore {
  sessions: TryOutSession[]
  tambah: (session: TryOutSession) => void
  getById: (id: string) => TryOutSession | undefined
  hapusSemua: () => void
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  sessions: storageGet<TryOutSession[]>(KEYS.HISTORY, []),

  tambah: (session) =>
    set((state) => {
      const updated = [session, ...state.sessions]
      storageSet(KEYS.HISTORY, updated)
      return { sessions: updated }
    }),

  getById: (id) => get().sessions.find((s) => s.id === id),

  hapusSemua: () => {
    storageSet(KEYS.HISTORY, [])
    set({ sessions: [] })
  },
}))
