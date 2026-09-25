import { useEffect, useState } from 'react'
import { ShareIos } from './icons'

interface PromptEvent extends Event {
  prompt: () => Promise<void>
}

interface InstallModalProps {
  open: boolean
  onClose: () => void
}

export const isStandalone = (): boolean => {
  if (typeof window === 'undefined') return false
  const matchMediaMatches =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(display-mode: standalone)').matches
      : false
  return (
    matchMediaMatches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  )
}

export const isIosDevice = (): boolean => {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent.toLowerCase()
  const isIpadOsDesktop = ua.includes('macintosh') && window.navigator.maxTouchPoints > 1
  return /iphone|ipad|ipod/.test(ua) || isIpadOsDesktop
}

export const isAndroidDevice = (): boolean => {
  if (typeof window === 'undefined') return false
  return /android/.test(window.navigator.userAgent.toLowerCase())
}

export const InstallModal = ({ open, onClose }: InstallModalProps) => {
  const [prompt, setPrompt] = useState<PromptEvent | null>(() => {
    if (typeof window !== 'undefined' && (window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt) {
      return (window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt!
    }
    return null
  })
  const isIos = isIosDevice()
  const isAndroid = isAndroidDevice()

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt) {
      setPrompt((window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt!)
    }

    const onPrompt = (e: Event) => {
      e.preventDefault()
      const promptEvt = e as PromptEvent
      ;(window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt = promptEvt
      setPrompt(promptEvt)
    }
    const onInstalled = () => {
      ;(window as unknown as { deferredPrompt?: PromptEvent }).deferredPrompt = undefined
      setPrompt(null)
      onClose()
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [onClose])

  if (!open) return null

  const handleInstallClick = async () => {
    if (prompt) {
      await prompt.prompt()
      setPrompt(null)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs">
      <div className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-sm w-full text-center shadow-2xl card-enter relative max-h-[90dvh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-paper flex items-center justify-center font-black text-ink/50 hover:text-ink"
        >
          ✕
        </button>

        <div className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 bg-candy-yellow/40 border border-amber-200">
          📱
        </div>

        <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-candy-yellow/40 px-3 py-1 rounded-full">
          PANDUAN PRAKTIS
        </span>

        <h3 className="text-xl font-black text-ink mt-2">Pasang di Layar Utama HP</h3>
        <p className="mt-1 text-sm font-bold text-ink/70">
          Buka cepat tanpa buka browser, lebih hemat kuota, dan bisa dimainkan offline kapan saja.
        </p>
        <p className="mt-2 text-xs font-semibold leading-relaxed text-ink/60">
          Setelah dipasang, buka Ide Main sekali saat online. Aktivitas, data anak, dan riwayat tersimpan di perangkat; perubahan akun akan disinkronkan otomatis saat koneksi tersedia.
        </p>

        {isIos ? (
          /* PANDUAN UNTUK IPHONE / IPAD (SAFARI) */
          <div className="mt-4 text-left space-y-3 bg-paper/70 p-4 rounded-2xl border border-border-subtle text-xs font-extrabold text-ink">
            <p className="font-black text-xs text-amber-950 uppercase tracking-wide">Langkah di iPhone / iPad (Safari):</p>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-candy-yellow text-ink flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                Ketuk tombol <span className="inline-flex items-center gap-1 font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle"><ShareIos className="w-3.5 h-3.5 inline" /> Bagikan</span> di bilah bawah Safari.
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-candy-yellow text-ink flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                Gulir ke bawah, lalu pilih <span className="font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle">Tambah ke Layar Utama</span> (Add to Home Screen).
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-candy-yellow text-ink flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                Ketuk <span className="font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle">Tambah</span> di pojok kanan atas. Ikon Ide Main siap dipakai!
              </div>
            </div>
            <p className="pt-1 text-ink/60">
              Jika halaman dibuka dari Instagram, Facebook, atau browser dalam aplikasi, buka dulu di Safari agar menu ini selalu tersedia.
            </p>
          </div>
        ) : (
          /* PANDUAN UNTUK ANDROID / CHROME */
          <div className="mt-4 text-left space-y-3 bg-paper/70 p-4 rounded-2xl border border-border-subtle text-xs font-extrabold text-ink">
            <p className="font-black text-xs text-amber-950 uppercase tracking-wide">
              {isAndroid ? 'Langkah di Android / Chrome / Samsung Internet:' : 'Langkah lewat browser:'}
            </p>
            {prompt ? (
              <p className="text-xs text-ink/80">
                Klik tombol di bawah untuk memasang aplikasi langsung ke layar utama ponsel Anda.
              </p>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-candy-yellow text-ink flex items-center justify-center text-xs font-black shrink-0">1</span>
                  <div>
                    Ketuk menu titik tiga <span className="font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle">⋮</span> di pojok kanan atas browser.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-candy-yellow text-ink flex items-center justify-center text-xs font-black shrink-0">2</span>
                  <div>
                    Pilih <span className="font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle">Instal aplikasi</span> atau <span className="font-black bg-white px-1.5 py-0.5 rounded-md border border-border-subtle">Tambahkan ke Layar Utama</span>.
                  </div>
                </div>
              </div>
            )}
            <p className="pt-1 text-ink/60">
              {isAndroid ? 'Jika tombol install tidak muncul, buka halaman ini langsung di Chrome atau Samsung Internet, lalu muat ulang sekali saat online.' : 'Jika opsi install tidak muncul, gunakan browser HP seperti Chrome atau Safari dan muat ulang halaman saat online.'}
            </p>
          </div>
        )}

        <p className="mt-4 text-center text-xs font-bold text-ink/50">
          Sudah terpasang? Buka Ide Main dari ikon di Layar Utama, bukan dari browser.
        </p>

        <div className="mt-5 space-y-2">
          {!isIos && prompt ? (
            <button
              type="button"
              onClick={handleInstallClick}
              className="btn btn-yellow w-full min-h-[52px] rounded-2xl text-base font-black shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2"
            >
              Pasang Sekarang
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="btn btn-yellow w-full min-h-[52px] rounded-2xl text-base font-black shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2"
            >
              Saya Mengerti / Mulai Bermain →
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-1.5 text-xs font-bold text-ink/50 hover:text-ink"
          >
            Nanti saja, langsung ke Beranda
          </button>
        </div>
      </div>
    </div>
  )
}
