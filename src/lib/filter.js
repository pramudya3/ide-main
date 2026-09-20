export const filterActivities = (activities, { bucket, maxDuration, energy, skill } = {}) =>
  activities.filter((a) => {
    if (bucket && !a.ageBuckets.includes(bucket)) return false
    if (maxDuration && a.durationMin > maxDuration) return false
    if (energy && a.energy !== energy) return false
    if (skill && !a.skills.includes(skill)) return false
    return true
  })