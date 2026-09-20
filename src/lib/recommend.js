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