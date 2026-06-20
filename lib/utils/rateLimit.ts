interface Window {
  count: number
  reset: number
}

const store = new Map<string, Window>()

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const win = store.get(key)

  if (!win || now > win.reset) {
    store.set(key, { count: 1, reset: now + windowMs })
    return true
  }
  if (win.count >= max) return false
  win.count++
  return true
}
