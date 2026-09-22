import { useState } from 'react'
import { generateLicenseCode } from '../lib/pro'
import { setProStatus } from '../store/store'

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        callbacks: {
          onSuccess?: (result: unknown) => void
          onPending?: (result: unknown) => void
          onError?: (result: unknown) => void
          onClose?: () => void
        }
      ) => void
    }
  }
}

interface PaywallModalProps {
  open: boolean
  onClose: () => void
  onSuccess?: () => void
}

export const PaywallModal = ({ open, onClose, onSuccess }: PaywallModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successCode, setSuccessCode] = useState<string | null>(null)

  if (!open) return null

  const handlePay = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/charge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Bunda',
          email: 'bunda@idemain.com'
        })
      })

      const data = await res.json()
      if (!res.ok || !data.token) {
        throw new Error(data.error || data.message || 'Gagal membuka transaksi pembayaran')
      }

      if (!window.snap?.pay) {
        throw new Error('Midtrans Snap SDK belum termuat. Coba beberapa saat lagi atau muat ulang halaman.')
      }

      window.snap.pay(data.token, {
        onSuccess: () => {
          const license = generateLicenseCode()
          setProStatus(true, license)
          setSuccessCode(license)
          if (onSuccess) onSuccess()
        },
        onPending: () => {
          setError('Menunggu pembayaran diselesaikan...')
        },
        onError: () => {
          setError('Pembayaran gagal atau dibatalkan. Silakan coba lagi.')
        },
        onClose: () => {
          setLoading(false)
        }
      })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kendala saat menghubungkan ke pembayaran')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs">
      <div className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-sm w-full text-center shadow-2xl card-enter relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-paper flex items-center justify-center font-black text-ink/50 hover:text-ink"
        >
          ✕
        </button>

        {successCode ? (
          <div className="py-2">
            <div className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 bg-candy-mint/40 border border-emerald-300">
              🎉
            </div>
            <h3 className="text-xl font-black text-ink">Alhamdulillah, Versi Pro Aktif!</h3>
            <p className="mt-2 text-sm font-bold text-ink/75 leading-relaxed">
              Seluruh 250+ ide bermain dan fitur pencarian lengkap sudah terbuka selamanya.
            </p>
            <div className="mt-4 p-3 bg-paper rounded-2xl border border-border-subtle text-center">
              <p className="text-xs font-bold text-ink/50 uppercase">Kode Lisensi Cadangan:</p>
              <p className="font-mono font-black text-base text-ink tracking-wider mt-0.5">{successCode}</p>
              <p className="text-[11px] font-semibold text-ink/50 mt-1">
                Kode ini tersimpan di Profil untuk jaga-jaga bila ganti perangkat.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-yellow w-full min-h-[48px] rounded-xl text-base font-black mt-5"
            >
              Mulai Bermain Sekarang
            </button>
          </div>
        ) : (
          <div>
            <div className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 bg-candy-yellow/40 border border-amber-200">
              ✨
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-candy-yellow/40 px-3 py-1 rounded-full">
              AKSES LENGKAP PRO
            </span>
            <h3 className="text-xl font-black text-ink mt-2">Buka Seluruh Ide Bermain</h3>
            <p className="mt-1 text-sm font-bold text-ink/70">
              Stimulasi batita pakai bahan di rumah tanpa repot dan tanpa screen time.
            </p>

            <div className="mt-4 text-left space-y-2.5 bg-paper/60 p-3.5 rounded-2xl border border-border-subtle text-xs font-extrabold text-ink/80">
              <div className="flex items-center gap-2">
                <span className="text-base">🔓</span>
                <span>Buka 250+ ide bermain (update bertahap)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">📦</span>
                <span>Filter bahan di rumah (kardus, sendok, kain)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">📱</span>
                <span>100% offline, tanpa iklan, bebas langganan</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">♾️</span>
                <span>Sekali bayar aktif selamanya</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-sm font-bold text-ink/40 line-through">Rp 79.000</span>
              <span className="text-2xl font-black text-ink">Rp 25.000</span>
            </div>

            {error ? (
              <p className="mt-2 text-xs font-bold text-red-600 bg-red-50 p-2 rounded-xl border border-red-100">{error}</p>
            ) : null}

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={handlePay}
                disabled={loading}
                className="btn btn-yellow w-full min-h-[52px] rounded-2xl text-base font-black shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Menghubungkan ke Midtrans...' : 'Beli Akses Pro (QRIS / Bank)'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-xs font-bold text-ink/50 hover:text-ink"
              >
                Nanti saja, coba versi gratis dulu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
