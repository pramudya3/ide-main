const DB_NAME = 'hima'
const STORE_NAME = 'kv'

const memory = new Map<string, unknown>()

const supported = (): boolean => typeof indexedDB !== 'undefined'

let dbPromise: Promise<IDBDatabase> | null = null
let dbHandle: IDBDatabase | null = null

const openDb = (): Promise<IDBDatabase> => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1)
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME)
        }
      }
      req.onsuccess = () => {
        dbHandle = req.result
        resolve(req.result)
      }
      req.onerror = () => reject(req.error)
    })
  }
  return dbPromise
}

const tx = async <T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    openDb().then((db) => {
      const t = db.transaction(STORE_NAME, mode)
      const req = run(t.objectStore(STORE_NAME))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    }, reject)
  })

export const idbGet = async (key: string): Promise<unknown> => {
  if (!supported()) return memory.get(key)
  try {
    return await tx('readonly', (s) => s.get(key))
  } catch {
    return memory.get(key)
  }
}

export const idbSet = async (key: string, value: unknown): Promise<void> => {
  memory.set(key, value)
  if (!supported()) return
  try {
    await tx('readwrite', (s) => s.put(value, key))
  } catch {
  }
}

export const idbClear = async (): Promise<void> => {
  memory.clear()
  dbHandle?.close()
  dbHandle = null
  dbPromise = null
  if (!supported()) return
  try {
    const req = indexedDB.deleteDatabase(DB_NAME)
    await new Promise<void>((resolve) => {
      req.onsuccess = () => resolve()
      req.onerror = () => resolve()
      req.onblocked = () => resolve()
    })
  } catch {
  }
}
