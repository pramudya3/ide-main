import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode, TouchEvent as TouchEvt } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Field } from '../components/Ui'
import { DurationPills, ItemsGrid, OnboardingBg } from '../components/ChildDefaults'
import { DatePicker } from '../components/DatePicker'
import { Durasi } from '../components/icons/Durasi'
import { DalamRumah } from '../components/icons/DalamRumah'
import { Profil } from '../components/icons/Profil'
import { birthDateRange, bucketForMonths, formatBirthDateID, monthsBetween } from '../lib/child'
import { Google } from '../components/icons/Google'
import { navigate } from '../router/useHashRoute'
import { addChild, isoToday, setConsent } from '../store/store'
import { useAuth } from '../store/useAuth'

const TOTAL_STEPS = 4
const SWIPE_MIN = 50

const StepDots = ({ step }: { step: number }) => (
  <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
    {Array.from({ length: TOTAL_STEPS }, (_, i) => (
      <span
        key={i}
        className={`block w-3 h-3 rounded-full border-2 ${i === step ? 'border-ink bg-candy-yellow' : 'border-ink/30 bg-white/70'}`}
      />
    ))}
  </div>
)

const Swipeable = ({ forward, back, children, className = '' }: { forward: () => void; back: () => void; children: ReactNode; className?: string }) => {
  const startX = useRef<number | null>(null)
  const onTouchStart = (e: TouchEvt) => {
    startX.current = e.touches[0]?.clientX ?? null
  }
  const onTouchEnd = (e: TouchEvt) => {
    if (startX.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current
    startX.current = null
    if (Math.abs(dx) < SWIPE_MIN) return
    if (dx > 0) forward()
    else back()
  }
  return (
    <div data-swipe className={`flex flex-1 min-h-0 flex-col${className ? ` ${className}` : ''}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {children}
    </div>
  )
}

const OnboardingFooter = ({
  label,
  step,
  onClick,
  type = 'button',
  href
}: {
  label: string
  step: number
  onClick?: () => void
  type?: 'button' | 'submit'
  href?: string
}) => (
  <div className="mt-auto flex-shrink-0 pt-4 pb-6">
    <Btn color="yellow" full className="min-h-[56px] text-lg" onClick={onClick} type={type} href={href}>
      {label}
    </Btn>
    <StepDots step={step} />
  </div>
)

export const Onboarding = () => {
  const { loginWithGoogle, user } = useAuth()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [duration, setDuration] = useState('5')
  const [items, setItems] = useState<string[]>([])
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')

  const profileMonths = birthDate ? monthsBetween(birthDate, isoToday()) : null
  const profileBucket = profileMonths === null ? null : bucketForMonths(profileMonths)

  const nextFromProfile = (): boolean => {
    if (!name.trim() || !birthDate) {
      setError('Lengkapi nama dan tanggal lahir ya, Bunda.')
      return false
    }
    if (!profileBucket) {
      setError('Umur si kecil belum masuk rentang 6–24 bulan.')
      return false
    }
    setStep(2)
    return true
  }

  const submitProfile = (e: FormEvent) => {
    e.preventDefault()
    nextFromProfile()
  }

  const toggleItem = (v: string) =>
    setItems((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  const saveChildLocal = () => {
    if (!profileBucket) return null
    return addChild({
      name: name.trim(),
      bucket: profileBucket,
      birthDate,
      defaultDuration: duration,
      items: items.length ? items : undefined
    })
  }

  const [googleLoading, setGoogleLoading] = useState(false)

  useEffect(() => {
    if (user && step === 0) setStep(1)
  }, [user, step])

  const loginFromWelcome = async () => {
    if (googleLoading) return
    setGoogleLoading(true)
    setError('')
    try {
      await loginWithGoogle()
    } catch (err: unknown) {
      setGoogleLoading(false)
      setError(err instanceof Error ? err.message : 'Gagal menghubungkan ke Google')
    }
  }

  const finishOnboarding = () => {
    if (googleLoading) return
    if (!agreed) {
      setError('Centang persetujuan Kebijakan Privasi dan Syarat dulu ya, Bunda.')
      return
    }
    const saved = saveChildLocal()
    if (saved) {
      setConsent()
      try {
        sessionStorage.setItem('show_install_guide_after_onboarding', 'true')
      } catch {}
      navigate('#/home')
    }
  }

  const goForward = () => {
    if (step === 0) setStep(1)
    else if (step === 1) nextFromProfile()
    else if (step === 2) setStep(3)
    else if (step === 3) finishOnboarding()
  }

  const goBack = () => {
    if (step >= 1 && step <= 3) setStep(step - 1)
  }

  if (step === 0) {
    return (
      <AppShell active="home" hideNav fullHeight>
        <Swipeable forward={goForward} back={goBack}>
          <OnboardingBg>
            <div className="flex flex-1 min-h-0 flex-col items-center justify-center pt-2 pb-1 text-center">
              <div className="relative flex-1 min-h-0 flex items-center justify-center w-full max-h-[46dvh]">
                <img
                  src="/img/onboarding-pertama-char.png"
                  alt="Ibu bermain susun balok bersama si kecil"
                  className="max-h-full max-w-[85%] object-contain drop-shadow-sm"
                  loading="eager"
                />
              </div>
              <div className="mt-2 flex-shrink-0">
                <h1 className="text-3xl font-extrabold text-ink">Ide Main 🧸</h1>
                <p className="mt-1 text-base font-semibold text-ink/75">Yuk cari ide bermain yang cocok untuk si kecil.</p>
              </div>
            </div>

            <div className="mt-auto flex-shrink-0 pt-4 pb-6 space-y-2.5">
              <Btn color="yellow" full className="min-h-[56px] text-lg font-black" onClick={() => setStep(1)}>
                Mulai Sekarang →
              </Btn>
              <button
                type="button"
                onClick={loginFromWelcome}
                disabled={googleLoading}
                className="btn btn-white w-full min-h-[54px] rounded-2xl text-base font-black flex items-center justify-center gap-2.5 shadow-[0_3px_0px_rgba(45,42,38,1)] tracking-tight disabled:opacity-75"
              >
                {googleLoading ? (
                  <span className="w-5 h-5 rounded-full border-2 border-ink/20 border-t-ink animate-spin shrink-0" />
                ) : (
                  <Google className="w-5 h-5 shrink-0" />
                )}
                <span>{googleLoading ? 'Menghubungkan ke Google...' : 'Masuk dengan Google'}</span>
              </button>
              {error ? <p className="text-xs font-bold text-red-600 text-center">{error}</p> : null}
              <StepDots step={0} />
              <p className="text-center text-[11px] font-bold text-ink/50">
                Dengan lanjut, Bunda akan diminta menyetujui{' '}
                <a href="#/privasi" className="underline">Kebijakan Privasi</a>
                {' '}dan <a href="#/syarat" className="underline">Syarat</a>.
              </p>
            </div>
          </OnboardingBg>
        </Swipeable>
      </AppShell>
    )
  }

  if (step === 2) {
    return (
      <AppShell active="home" hideNav fullHeight>
        <Swipeable forward={goForward} back={goBack}>
          <OnboardingBg>
            <div className="text-center">
              <Durasi className="w-12 h-12 mx-auto" />
              <h1 className="mt-2 text-2xl font-extrabold leading-tight">Biasanya punya waktu bermain berapa lama?</h1>
              <p className="mt-1 text-sm font-semibold text-ink/60">Jadi bawaan rekomendasi — bisa diubah di Profil.</p>
            </div>
            <div className="mt-4">
              <DurationPills value={duration} onChange={setDuration} />
            </div>
            <OnboardingFooter label="Lanjut" step={2} onClick={() => setStep(3)} />
          </OnboardingBg>
        </Swipeable>
      </AppShell>
    )
  }

  if (step === 3) {
    return (
      <AppShell active="home" hideNav fullHeight>
        <Swipeable forward={goForward} back={goBack}>
          <OnboardingBg>
            <div className="text-center flex-shrink-0">
              <DalamRumah className="w-12 h-12 mx-auto" />
              <h1 className="mt-2 text-2xl font-extrabold leading-tight">Apa yang biasanya ada di rumah?</h1>
              <p className="mt-1 text-sm font-semibold text-ink/60">Pilih semua yang ada — bisa diubah di Profil.</p>
            </div>
            <div data-items-scroll className="mt-3 -mx-2 flex-1 min-h-0 overflow-y-auto px-2">
              <ItemsGrid values={items} onToggle={toggleItem} />
            </div>

            <div className="mt-auto flex-shrink-0 pt-3 pb-6 space-y-2.5">
              <label className="flex items-start gap-2.5 rounded-2xl border-2 border-ink/10 bg-white p-3 text-left cursor-pointer">
                <input
                  id="onboarding-consent"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#2D2A26]"
                />
                <span className="text-xs font-bold leading-relaxed text-ink/75">
                  Saya membaca dan menyetujui{' '}
                  <a href="#/privasi" className="underline font-black text-ink">Kebijakan Privasi</a>
                  {' '}dan{' '}
                  <a href="#/syarat" className="underline font-black text-ink">Syarat dan Ketentuan</a>
                  {' '}untuk data si kecil.
                </span>
              </label>
              <Btn color="yellow" full className="min-h-[56px] text-lg font-black" onClick={finishOnboarding}>
                Selesai
              </Btn>

              {error ? <p className="text-xs font-bold text-red-600 text-center">{error}</p> : null}

              <StepDots step={3} />
            </div>
          </OnboardingBg>
        </Swipeable>
      </AppShell>
    )
  }

  const { min, max } = birthDateRange(isoToday())

  return (
    <AppShell active="home" hideNav fullHeight>
      <Swipeable forward={goForward} back={goBack}>
        <OnboardingBg>
          <div className="text-center">
            <Profil className="w-12 h-12 mx-auto" />
            <h1 className="mt-2 text-2xl font-extrabold leading-tight">Kenalan dulu dengan si kecil</h1>
            <p className="mt-1 text-sm font-semibold text-ink/60">Biar ide bermainnya pas dengan perkembangannya.</p>
          </div>
          <form onSubmit={submitProfile} className="mt-5 flex flex-1 min-h-0 flex-col space-y-4">
            <Field label="Siapa nama si kecil?">
              <input
                id="child-name"
                type="text"
                required
                placeholder="mis. Raka"
                className="input min-h-[56px] text-lg"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field label="Kapan tanggal lahirnya?">
              <DatePicker
                id="child-birthdate"
                min={min}
                max={max}
                value={birthDate}
                onChange={setBirthDate}
              />
            </Field>
            {name.trim() && profileMonths !== null && profileMonths >= 0 ? (
              <div className="card band-candy-mint p-3 text-center space-y-1">
                <p className="font-extrabold">{name.trim()} sekarang umur {profileMonths} bulan{birthDate ? ` (${formatBirthDateID(birthDate)})` : ''}</p>
                {profileMonths > 36 ? (
                  <p className="text-xs font-semibold text-ink/70">Ide Main dioptimasi untuk fase 6–36 bulan. Untuk {name.trim()}, kami siapkan materi bermain pra-TK eksplorasi ya, Bunda!</p>
                ) : profileMonths < 6 ? (
                  <p className="text-xs font-semibold text-ink/70">Ide Main dioptimasi untuk fase 6–36 bulan. Untuk {name.trim()}, kami sesuaikan dengan stimulasi sensorik awal.</p>
                ) : null}
              </div>
            ) : null}
            {error ? <p className="text-sm font-bold text-red-600">{error}</p> : null}
            <OnboardingFooter label="Lanjut" step={1} type="submit" />
          </form>
        </OnboardingBg>
      </Swipeable>
    </AppShell>
  )
}
