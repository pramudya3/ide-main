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
        dbHandle.onversionchange = () => {
          dbHandle?.close()
          dbHandle = null
          dbPromise = null
        }
        resolve(req.result)
      }
      req.onerror = () => {
        dbPromise = null
        reject(req.error ?? new Error('IndexedDB tidak dapat dibuka.'))
      }
      req.onblocked = () => {
        dbPromise = null
        reject(req.error ?? new Error('IndexedDB sedang digunakan tab lain.'))
      }
    })
  }
  return dbPromise
}

const runTransaction = async (
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => void
): Promise<void> => {
  await new Promise<void>((resolve, reject) => {
    void openDb().then(
      (db) => {
        let transaction: IDBTransaction
        try {
          transaction = db.transaction(STORE_NAME, mode)
          transaction.oncomplete = () => resolve()
          transaction.onerror = () => reject(transaction.error ?? new Error('Penyimpanan browser gagal.'))
          transaction.onabort = () => reject(transaction.error ?? new Error('Penyimpanan browser dibatalkan.'))
          run(transaction.objectStore(STORE_NAME))
        } catch (error) {
          reject(error)
        }
      },
      reject
    )
  })
}

export const idbGet = async (key: string): Promise<unknown> => {
  if (!supported()) return memory.get(key)
  return new Promise<unknown>((resolve, reject) => {
    void openDb().then(
      (db) => {
        try {
          const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(key)
          request.onsuccess = () => resolve(request.result)
          request.onerror = () => reject(request.error ?? new Error('Data lokal tidak dapat dibaca.'))
        } catch (error) {
          reject(error)
        }
      },
      reject
    )
  })
}

export const idbSet = async (key: string, value: unknown): Promise<void> => {
  memory.set(key, value)
  if (!supported()) return
  await runTransaction('readwrite', (store) => {
    store.put(value, key)
  })
}

export const idbSetMany = async (entries: Array<[string, unknown]>): Promise<void> => {
  entries.forEach(([key, value]) => memory.set(key, value))
  if (!supported()) return
  await runTransaction('readwrite', (store) => {
    entries.forEach(([key, value]) => store.put(value, key))
  })
}

export const idbDeleteKeys = async (keys: string[]): Promise<void> => {
  const deleting = new Set(keys)
  keys.forEach((key) => memory.delete(key))
  if (!supported() || deleting.size === 0) return
  await runTransaction('readwrite', (store) => {
    const request = store.getAllKeys()
    request.onsuccess = () => {
      request.result.forEach((key) => {
        if (typeof key === 'string' && deleting.has(key)) store.delete(key)
      })
    }
  })
}

export const idbDeletePrefix = async (prefix: string): Promise<void> => {
  for (const key of memory.keys()) {
    if (key.startsWith(prefix)) memory.delete(key)
  }
  if (!supported()) return
  await runTransaction('readwrite', (store) => {
    const request = store.getAllKeys()
    request.onsuccess = () => {
      request.result.forEach((key) => {
        if (typeof key === 'string' && key.startsWith(prefix)) store.delete(key)
      })
    }
  })
}

export const idbClear = async (): Promise<void> => {
  memory.clear()
  dbHandle?.close()
  dbHandle = null
  dbPromise = null
  if (!supported()) return
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error ?? new Error('Data lokal tidak dapat dihapus.'))
    req.onblocked = () => reject(req.error ?? new Error('Tabs lain masih menyimpan data lokal.'))
  })
}
