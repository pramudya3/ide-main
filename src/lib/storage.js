const CHILD_KEY = 'hima:child'
const HISTORY_KEY = 'hima:history'
const DAILY_KEY = 'hima:dailyOffers'
const MAX_HISTORY = 400
const isoToday = () => new Date().toISOString().slice(0, 10)

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const getChild = () => read(CHILD_KEY, null)
export const setChild = (child) => write(CHILD_KEY, child)

export const getHistory = () => read(HISTORY_KEY, [])
export const addPlayRecord = (activityId, extras = {}) => {
  const history = getHistory()
  const record = { date: isoToday(), activityId }
  if (typeof extras.mood === 'string') record.mood = extras.mood
  if (Array.isArray(extras.behaviors)) record.behaviors = extras.behaviors
  history.push(record)
  while (history.length > MAX_HISTORY) history.shift()
  write(HISTORY_KEY, history)
}

export const getPlayedIdsLast7Days = (isoNow = isoToday()) => {
  const last7 = new Set()
  const now = new Date(isoNow)
  for (let i = 0; i < 7; i++) {
    last7.add(new Date(now.getTime() - i * 86400000).toISOString().slice(0, 10))
  }
  return new Set(getHistory().filter((r) => last7.has(r.date)).map((r) => r.activityId))
}

export const getMonthlyPlayRecords = (isoNow = isoToday()) =>
  getHistory().filter((r) => r.date.startsWith(isoNow.slice(0, 7)))

export const getMonthlyPlayDates = (isoNow = isoToday()) =>
  new Set(getMonthlyPlayRecords(isoNow).map((r) => r.date))

export const getDailyOffers = (isoNow = isoToday()) => read(DAILY_KEY, {})[isoNow] ?? []
export const pushDailyOffer = (isoNow, activityId) => {
  const offers = read(DAILY_KEY, {})
  offers[isoNow] = [...new Set([...(offers[isoNow] ?? []), activityId])]
  write(DAILY_KEY, offers)
}

const PREFS_KEY = 'hima:todayPrefs'

export const getTodayPrefs = (isoNow = isoToday()) => read(PREFS_KEY, {})[isoNow] ?? null
export const setTodayPrefs = (isoNow, prefs) => {
  const all = read(PREFS_KEY, {})
  if (prefs === null) delete all[isoNow]
  else all[isoNow] = prefs
  write(PREFS_KEY, all)
}

export const exportBackupJSON = () =>
  JSON.stringify({ version: 1, child: getChild(), history: getHistory(), exportedAt: isoToday() }, null, 2)

const VALID_BUCKETS = ['6-9', '9-12', '12-18', '18-24']

export const importBackupJSON = (text) => {
  try {
    const data = JSON.parse(text)
    if (!data || data.version !== 1 || !data.child || !Array.isArray(data.history)) {
      return { ok: false, error: 'Format backup tidak dikenali.' }
    }
    if (typeof data.child.name !== 'string' || typeof data.child.bucket !== 'string' || !VALID_BUCKETS.includes(data.child.bucket)) {
      return { ok: false, error: 'Data profil tidak valid.' }
    }
    write(CHILD_KEY, data.child)
    write(HISTORY_KEY, data.history.slice(0, MAX_HISTORY))
    return { ok: true }
  } catch {
    return { ok: false, error: 'File backup rusak atau bukan JSON.' }
  }
}