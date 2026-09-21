import type { Activity } from '../lib/types'

export const shareActivity = (activity: Activity): void => {
  const text = `Hari ini aku main "${activity.title}" sama si kecil! 🧸\n\n${activity.steps.slice(0, 2).join('\n')}\n\nBekerja dengan benda di rumah aja. Coba juga: mainapa.web.app`
  if (navigator.share) {
    navigator.share({ title: 'Hari Ini Main Apa?', text }).catch(() => {})
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }
}
