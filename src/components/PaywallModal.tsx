import { useEffect, useRef, useState } from 'react'
import { generateLicenseCode } from '../lib/pro'
import { recordPaymentSuccess } from '../lib/supabase'
import { setProStatus } from '../store/store'
import { useAuth } from '../store/useAuth'
import { Google } from './icons/Google'

interface PaywallModalProps {
  open: boolean
  onClose: () => void
  onSuccess?: () => void
}

interface QrisData {
  order_id: string
  gross_amount: number
  qr_url: string | null
  qr_string: string | null
  deeplink_url?: string | null
  is_sandbox?: boolean
}

export const PaywallModal = ({ open, onClose, onSuccess }: PaywallModalProps) => {
  const { user, loginWithGoogle, isConfigured: hasSupabase } = useAuth()
  const [step, setStep] = useState<'offer' | 'qris' | 'success'>('offer')
  const [loading, setLoading] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)
  const [simulating, setSimulating] = useState(false)
  const [error, setError] = useState('')
  const [qrisData, setQrisData] = useState<QrisData | null>(null)
  const [successCode, setSuccessCode] = useState<string | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(900) // 15 menit
  const pollIntervalRef = useRef<any>(null)

  // Reset state saat modal dibuka
  useEffect(() => {
    if (open) {
      setStep('offer')
      setError('')
      setLoading(false)
      setLoginLoading(false)
      setSimulating(false)
      setQrisData(null)
      setSuccessCode(null)
      setSecondsLeft(900)
    } else {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
    }
  }, [open])

  // Countdown timer saat di step QRIS
  useEffect(() => {
    if (!open) return
    const reset = () => setLoginLoading(false)
    const onVis = () => {
      if (document.visibilityState === 'visible') setLoginLoading(false)
    }
    window.addEventListener('focus', reset)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('focus', reset)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [open])
  useEffect(() => {
    if (step !== 'qris') return
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [step])

  // Polling deteksi status pembayaran real-time
  useEffect(() => {
    if (step !== 'qris' || !qrisData?.order_id) return

    const checkPayment = async () => {
      try {
        const res = await fetch(`/api/check-status?order_id=${encodeURIComponent(qrisData.order_id)}`)
        if (!res.ok) return
        const data = await res.json()
        const status = data.transaction_status

        // Status sukses di Midtrans untuk QRIS: 'settlement' atau 'capture'
        if (status === 'settlement' || status === 'capture') {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
          const license = generateLicenseCode()
          setProStatus(true, license)
          setSuccessCode(license)
          setStep('success')

          // Catat ke Supabase jika user sudah login
          if (user?.id) {
            recordPaymentSuccess({
              userId: user.id,
              orderId: qrisData.order_id,
              grossAmount: qrisData.gross_amount,
              paymentType: 'qris',
              transactionStatus: status,
              settlementTime: data.settlement_time || undefined
            })
          }

          if (onSuccess) onSuccess()
        } else if (status === 'expire' || status === 'cancel') {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
          setError('QRIS telah kadaluarsa atau dibatalkan. Silakan klik buat QRIS baru.')
        }
      } catch {
        // Jangan tampilkan error jika koneksi sesaat putus saat polling
      }
    }

    // Cek setiap 2.5 detik
    pollIntervalRef.current = setInterval(checkPayment, 2500)
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
    }
  }, [step, qrisData, user, onSuccess])

  const handleGenerateQris = async () => {
    // Jika Supabase aktif dan user belum login, minta login Google dulu
    if (hasSupabase && !user) {
      if (loginLoading) return
      setLoginLoading(true)
      try {
        await loginWithGoogle()
      } catch (err: unknown) {
        setLoginLoading(false)
        setError(err instanceof Error ? err.message : 'Gagal masuk dengan Google')
      }
      return
    }

    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/charge-qris', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await res.json()
      if (!res.ok || (!data.qr_url && !data.qr_string)) {
        throw new Error(data.error || 'Gagal membuat QRIS. Pastikan koneksi internet lancar.')
      }

      setQrisData({
        order_id: data.order_id,
        gross_amount: data.gross_amount || 25000,
        qr_url: data.qr_url,
        qr_string: data.qr_string,
        deeplink_url: data.deeplink_url,
        is_sandbox: data.is_sandbox
      })
      setSecondsLeft(900)
      setStep('qris')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kendala saat membuat QRIS')
    } finally {
      setLoading(false)
    }
  }

  const handleSimulatePayment = async () => {
    if (!qrisData?.deeplink_url) return
    setSimulating(true)
    try {
      const res = await fetch('/api/simulate-sandbox-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deeplink_url: qrisData.deeplink_url })
      })
      if (!res.ok) {
        throw new Error('Gagal melakukan simulasi pembayaran')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal simulasi pembayaran')
    } finally {
      setSimulating(false)
    }
  }

  if (!open) return null

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60).toString().padStart(2, '0')
    const s = (totalSec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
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

        {/* STEP 1: PROMO & PENAWARAN */}
        {step === 'offer' && (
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

            <div className="mt-4 flex items-center justify-center gap-2.5">
              <span className="text-base font-bold text-ink/40 line-through">Rp 100.000</span>
              <span className="text-2xl font-black text-ink">Rp 25.000</span>
            </div>

            {error ? (
              <p className="mt-2 text-xs font-bold text-red-600 bg-red-50 p-2 rounded-xl border border-red-100">{error}</p>
            ) : null}

            <div className="mt-4 space-y-2">
              {hasSupabase && !user ? (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={async () => {
                      if (loginLoading) return
                      setLoginLoading(true)
                      try {
                        await loginWithGoogle()
                      } catch (err: unknown) {
                        setLoginLoading(false)
                        setError(err instanceof Error ? err.message : 'Gagal masuk dengan Google')
                      }
                    }}
                    disabled={loginLoading}
                    className="btn btn-white w-full min-h-[52px] rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2.5 shadow-[0_3px_0px_rgba(45,42,38,1)] disabled:opacity-75"
                  >
                    <Google className="w-5 h-5" />
                    <span>Masuk dengan Google untuk Membeli</span>
                    {loginLoading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-ink/20 border-t-ink animate-spin shrink-0" />
                    ) : null}
                  </button>
                  <p className="text-[11px] font-bold text-ink/55">
                    Akses Pro & riwayat pembayaran otomatis tersimpan aman di akun Google Anda.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {user ? (
                    <p className="text-[11px] font-bold text-ink/60 mb-1">
                      Membeli sebagai: <span className="font-extrabold text-ink">{user.email}</span>
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleGenerateQris}
                    disabled={loading || loginLoading}
                    className="btn btn-yellow w-full min-h-[52px] rounded-2xl text-base font-black shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{loading ? 'Menyiapkan QRIS...' : 'Bayar Cepat via QRIS (Rp 25.000)'}</span>
                    {loginLoading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-ink/20 border-t-ink animate-spin shrink-0" />
                    ) : null}
                  </button>
                </div>
              )}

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

        {/* STEP 2: HALAMAN QRIS DINAMIS */}
        {step === 'qris' && qrisData && (
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle mb-3">
              <div className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 rounded-xl bg-candy-yellow/40 flex items-center justify-center text-sm font-black">
                  💳
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-ink">Pembayaran QRIS</p>
                  <p className="text-[11px] font-bold text-ink/50">Ide Main Pro Lifetime</p>
                </div>
              </div>
              <span className="text-base font-black text-ink">Rp 25.000</span>
            </div>

            {/* Kotak Gambar QRIS */}
            <div className="p-3 bg-white rounded-2xl border-2 border-ink shadow-[3px_3px_0px_rgba(45,42,38,1)] inline-block mx-auto mb-2">
              {qrisData.qr_url ? (
                <img
                  src={qrisData.qr_url}
                  alt="QRIS Pembayaran Ide Main"
                  className="w-52 h-52 object-contain mx-auto rounded-lg"
                />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center bg-paper text-xs font-bold text-ink/60">
                  QR Code siap discan
                </div>
              )}
            </div>

            {/* Countdown Timer & Status Animasi */}
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-ink/75 mb-3">
              <span>⏱️ Berlaku:</span>
              <span className="font-mono font-black text-amber-900 bg-candy-yellow/40 px-2 py-0.5 rounded-md">
                {formatTimer(secondsLeft)}
              </span>
            </div>

            {/* Instruksi Pembayaran */}
            <div className="text-left bg-paper p-3 rounded-2xl border border-border-subtle text-xs font-bold text-ink/80 space-y-1 mb-3 leading-relaxed">
              <p className="font-black text-ink mb-1 flex items-center gap-1.5">
                <span>📱</span> Cara Membayar:
              </p>
              <p>1. Buka aplikasi m-Banking (BCA, Mandiri, BRI, BNI) atau e-Wallet (GoPay, OVO, ShopeePay, DANA).</p>
              <p>2. Pilih menu <strong>Scan / Bayar QRIS</strong> lalu arahkan ke kode di atas.</p>
              <p>3. Konfirmasi pembayaran Rp 25.000.</p>
            </div>

            {/* Indikator Menunggu Otomatis */}
            <div className="flex items-center justify-center gap-2 text-xs font-black text-emerald-800 bg-emerald-50 py-2 px-3 rounded-xl border border-emerald-100 mb-2">
              <span className="animate-pulse">●</span>
              <span>Menunggu pembayaran... (Otomatis aktif)</span>
            </div>

            {qrisData.qr_url ? (
              <a
                href={qrisData.qr_url}
                target="_blank"
                rel="noreferrer"
                download="qris-ide-main.png"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 bg-paper hover:bg-paper/80 rounded-xl text-xs font-black text-ink/75 border border-border-subtle mb-2 transition-colors"
              >
                <span>📥</span> Simpan / Buka Gambar QR
              </a>
            ) : null}

            {/* Tombol Simulasi Pembayaran (Hanya Muncul di Mode Sandbox) */}
            {qrisData.is_sandbox && qrisData.deeplink_url ? (
              <div className="mt-2 pt-2 border-t border-dashed border-border-subtle">
                <button
                  type="button"
                  onClick={handleSimulatePayment}
                  disabled={simulating}
                  className="btn btn-mint w-full min-h-[42px] rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <span>🧪</span> {simulating ? 'Memproses Simulasi...' : 'Simulasi Bayar Sandbox (Tes Otomatis)'}
                </button>
                <p className="text-[10px] font-bold text-ink/40 mt-1">Khusus uji coba: klik untuk menyimulasikan pembayaran berhasil</p>
              </div>
            ) : null}

            {error ? (
              <p className="mt-2 text-xs font-bold text-red-600 bg-red-50 p-2 rounded-xl border border-red-100">{error}</p>
            ) : null}

            <div className="mt-2">
              <button
                type="button"
                onClick={() => setStep('offer')}
                className="text-xs font-bold text-ink/50 hover:text-ink underline"
              >
                Kembali ke detail promo
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUKSES & AKTIVASI INSTAN */}
        {step === 'success' && successCode && (
          <div className="py-2">
            <div className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 bg-candy-mint/40 border border-emerald-300">
              🎉
            </div>
            <h3 className="text-xl font-black text-ink">Alhamdulillah, Versi Pro Aktif!</h3>
            <p className="mt-2 text-sm font-bold text-ink/75 leading-relaxed">
              Pembayaran terverifikasi otomatis. Seluruh 250+ ide bermain dan fitur pencarian lengkap sudah terbuka selamanya.
            </p>
            <div className="mt-4 p-3.5 bg-paper rounded-2xl border border-border-subtle text-center">
              <p className="text-xs font-bold text-ink/50 uppercase tracking-wider">Kode Lisensi Cadangan:</p>
              <p className="font-mono font-black text-lg text-ink tracking-widest mt-1">{successCode}</p>
              <p className="text-[11px] font-semibold text-ink/50 mt-1.5 leading-snug">
                Tersimpan otomatis di Profil. Simpan kode ini jika Anda ingin mengaktifkannya di perangkat lain.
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
        )}
      </div>
    </div>
  )
}
