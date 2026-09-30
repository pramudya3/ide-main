import { fetchProfileProStatus } from './supabase'
import { setProStatus } from '../store/store'

export const syncProFromCloud = async (
  userId: string | null | undefined,
  isProNow: boolean,
  fetchStatus: (id: string) => Promise<boolean> = fetchProfileProStatus
): Promise<boolean> => {
  if (!userId || isProNow) return false
  let cloudPro = false
  try {
    cloudPro = await fetchStatus(userId)
  } catch {
    return false
  }
  if (!cloudPro) return false
  setProStatus(true)
  return true
}
