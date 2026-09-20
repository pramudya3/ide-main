import { getChild, getPlayCountThisMonth } from './storage'
import { computeAgeMonths, ageBucketFor, eligibleActivities } from '../data/activities'

export const appState = () => {
  const child = getChild()
  if (!child) return { child: null }
  const months = computeAgeMonths(child.birthDate)
  const bucket = ageBucketFor(months)
  const pool = bucket ? eligibleActivities(bucket) : []
  const isoNow = new Date().toISOString().slice(0, 10)
  return {
    child,
    months,
    bucket,
    pool,
    isoNow,
    playedThisMonth: getPlayCountThisMonth(isoNow)
  }
}