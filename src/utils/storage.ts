const KEYS = {
  PROGRESS: 'cpns_progress',
  HISTORY: 'cpns_tryout_history',
} as const

export function storageGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function storageSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage full atau private mode — silent fail
  }
}

export function storageRemove(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // silent
  }
}

export function clearAllData(): void {
  storageRemove(KEYS.PROGRESS)
  storageRemove(KEYS.HISTORY)
}

export { KEYS }
