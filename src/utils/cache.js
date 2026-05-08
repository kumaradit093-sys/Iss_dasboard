const CACHE_PREFIX = 'iss-cache:'

export function setCache(key, data, ttlMs) {
  const entry = { data, expires: Date.now() + ttlMs }
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry))
  } catch (e) {
    console.warn('Cache write failed:', e)
  }
}

export function getCache(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key)
    if (!raw) return null
    const entry = JSON.parse(raw)
    if (Date.now() > entry.expires) {
      localStorage.removeItem(CACHE_PREFIX + key)
      return null
    }
    return entry.data
  } catch {
    return null
  }
}

export function clearCache(key) {
  localStorage.removeItem(CACHE_PREFIX + key)
}
