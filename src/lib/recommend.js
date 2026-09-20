export const hashStr = (input) => {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) % 4294967295
}

const preferEasySort = (pool) =>
  [...pool].sort((a, b) => (a.prep === 'none' ? -1 : 1) - (b.prep === 'none' ? -1 : 1) || a.durationMin - b.durationMin)

export const dailyRecommendation = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, preferEasy = true }) => {
  if (!pool.length) return null
  const candidates = pool.filter((a) => !playedIds.has(a.id) && !offeredIds.includes(a.id))
  if (!candidates.length) return null
  const sorted = preferEasy ? preferEasySort(candidates) : candidates
  const idx = hashStr(`${isoNow}|${sorted.length}`) % sorted.length
  return sorted[idx]
}

export const nextAlternative = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, currentId }) => {
  const options = pool
    .filter((a) => a.id !== currentId)
    .filter((a) => !playedIds.has(a.id))
    .filter((a) => !offeredIds.includes(a.id))
  if (!options.length) return null
  const idx = hashStr(`${isoNow}|${currentId}|${options.length}`) % options.length
  return options[idx]
}

const energyFor = (prefs) => {
  const mood = prefs.mood
  if (mood === 'ceria') return 'active'
  if (mood === 'santai') return 'chill'
  if (mood === 'ngantuk' || mood === 'rewel') return 'calm'
  return null
}

export const filterByPrefs = (pool, prefs = {}) => {
  if (!pool.length) return []
  const byPref = prefs.preference === 'tenang' ? (a) => a.energy === 'calm' || a.energy === 'chill'
    : prefs.preference === 'aktif' ? (a) => a.energy === 'active' || a.energy === 'chill'
    : null
  const moodEnergy = energyFor(prefs)
  const byMood = moodEnergy ? (a) => a.energy === moodEnergy : null
  const byDur = prefs.duration && prefs.duration !== 'bebas'
    ? (a) => a.durationMin <= Number(prefs.duration)
    : null
  const byLoc = prefs.location && prefs.location !== 'bebas'
    ? (a) => a.location === (prefs.location === 'luar' ? 'outdoor' : 'indoor')
    : null
  const predicates = [byPref, byMood, byDur, byLoc].filter(Boolean)
  for (let k = 0; k <= predicates.length; k++) {
    const attempt = pool.filter((a) => predicates.slice(k).every((f) => f(a)))
    if (attempt.length) return attempt
  }
  return pool
}