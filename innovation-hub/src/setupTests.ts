import '@testing-library/jest-dom/vitest'

// Node 22+'s experimental global `localStorage` conflicts with jsdom's own
// implementation in this environment, leaving `window.localStorage` undefined.
// Replace it with a simple in-memory Storage so tests can rely on it like a browser would.
class MemoryStorage implements Storage {
  private store = new Map<string, string>()

  get length() {
    return this.store.size
  }

  clear() {
    this.store.clear()
  }

  getItem(key: string) {
    return this.store.has(key) ? this.store.get(key)! : null
  }

  key(index: number) {
    return Array.from(this.store.keys())[index] ?? null
  }

  removeItem(key: string) {
    this.store.delete(key)
  }

  setItem(key: string, value: string) {
    this.store.set(key, String(value))
  }
}

Object.defineProperty(window, 'localStorage', {
  value: new MemoryStorage(),
  writable: true,
  configurable: true,
})
