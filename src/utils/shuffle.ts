/**
 * Fisher-Yates shuffle — mengacak array tanpa mutasi
 */
export function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Ambil n elemen acak dari array
 */
export function sampleN<T>(array: T[], n: number): T[] {
  return shuffle(array).slice(0, Math.min(n, array.length))
}
