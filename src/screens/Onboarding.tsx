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
    <Btn color="yellow" full className="min-h-[52px] text-base" onClick={onClick} type={type} href={href}>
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
  const [error, setError] = useState('')

  const profileMonths = birthDate ? monthsBetween(birthDate, isoToday()) : null
  const profileBucket = profileMonths === null ? null : bucketForMonths(profileMonths)

  const nextFromProfile = (): boolean => {
    if (!name.trim() || !birthDate) {
      setError('Lengkapi nama dan tanggal lahir ya, Bunda.')
      return false
    }
    if (!profileBucket) {
      setError('Umur si kecil belum masuk rentang 6 bulan – 5 tahun.')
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

  const startOnboarding = () => {
    setConsent()
    setStep(1)
  }

  const loginFromWelcome = async () => {
    if (googleLoading) return
    setGoogleLoading(true)
    setError('')
    try {
      setConsent()
      await loginWithGoogle()
      setGoogleLoading(false)
    } catch (err: unknown) {
      setGoogleLoading(false)
      setError(err instanceof Error ? err.message : 'Gagal menghubungkan ke Google')
    }
  }

  const finishOnboarding = () => {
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
                  src="/img/onboarding-pertama-char.webp"
                  alt="Ibu bermain susun balok bersama si kecil"
                  className="max-h-full max-w-[85%] object-contain drop-shadow-sm"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={760}
                  height={553}
                />
              </div>
              <div className="mt-2 flex-shrink-0">
                <h1 className="text-3xl font-black tracking-tight text-ink">Ide Main</h1>
                <p className="mt-1 text-sm font-bold text-ink/60">Yuk cari ide bermain yang cocok untuk si kecil.</p>
              </div>
            </div>

            <div className="mt-auto flex-shrink-0 pt-4 pb-6 space-y-2.5">
              <Btn color="yellow" full className="min-h-[52px] text-base" onClick={startOnboarding}>
                Mulai Sekarang
              </Btn>
              <button
                type="button"
                onClick={loginFromWelcome}
                disabled={googleLoading}
                className="btn btn-white w-full min-h-[52px] text-base tracking-tight disabled:opacity-75"
              >
                {googleLoading ? (
                  <span className="w-5 h-5 rounded-full border-2 border-ink/20 border-t-ink animate-spin shrink-0" />
                ) : (
                  <Google className="w-5 h-5 shrink-0" />
                )}
                <span>{googleLoading ? 'Menghubungkan ke Google...' : 'Masuk dengan Google'}</span>
              </button>
              {error ? <p className="rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-black text-ink text-center">{error}</p> : null}
              <StepDots step={0} />
              <p className="text-center text-[11px] font-bold text-ink/60 leading-relaxed px-2">
                Dengan menekan Mulai Sekarang atau Masuk dengan Google, Bunda menyetujui{' '}
                <a href="#/privasi" className="underline font-black text-ink">Kebijakan Privasi</a>
                {' '}dan{' '}
                <a href="#/syarat" className="underline font-black text-ink">Syarat</a>
                {' '}untuk data si kecil.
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
            <div className="text-center pt-2">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-candy-peach/70 text-ink mx-auto" aria-hidden="true">
                <Durasi className="w-8 h-8" />
              </span>
              <h1 className="mt-3 text-2xl font-black text-ink tracking-tight leading-tight">Biasanya punya waktu bermain berapa lama?</h1>
              <p className="mt-1 text-xs font-bold text-ink/60">Jadi bawaan rekomendasi — bisa diubah di Profil.</p>
            </div>
            <div className="mt-5">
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
            <div className="text-center flex-shrink-0 pt-2">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-candy-sky/70 text-ink mx-auto" aria-hidden="true">
                <DalamRumah className="w-8 h-8" />
              </span>
              <h1 className="mt-3 text-2xl font-black text-ink tracking-tight leading-tight">Apa yang biasanya ada di rumah?</h1>
              <p className="mt-1 text-xs font-bold text-ink/60">Pilih semua yang ada — bisa diubah di Profil.</p>
            </div>
            <div data-items-scroll className="mt-4 -mx-2 flex-1 min-h-0 overflow-y-auto px-2">
              <ItemsGrid values={items} onToggle={toggleItem} />
            </div>

            <div className="mt-auto flex-shrink-0 pt-3 pb-6 space-y-2.5">
              <Btn color="yellow" full className="min-h-[52px] text-base font-black" onClick={finishOnboarding}>
                Selesai
              </Btn>

              {error ? <p className="rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-black text-ink text-center">{error}</p> : null}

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
          <div className="text-center pt-2">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-candy-lav/70 text-ink mx-auto" aria-hidden="true">
              <Profil className="w-8 h-8" />
            </span>
            <h1 className="mt-3 text-2xl font-black text-ink tracking-tight leading-tight">Kenalan dulu dengan si kecil</h1>
            <p className="mt-1 text-xs font-bold text-ink/60">Biar ide bermainnya pas dengan perkembangannya.</p>
          </div>
          <form onSubmit={submitProfile} className="mt-5 flex flex-1 min-h-0 flex-col space-y-4">
            <Field label="Siapa nama si kecil?">
              <input
                id="child-name"
                type="text"
                required
                placeholder="mis. Raka"
                className="input min-h-[52px] text-base rounded-2xl border border-border-subtle focus:border-candy-yellow focus:ring-4 focus:ring-candy-yellow/35 font-bold"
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
              <div className="card p-4 rounded-2xl border border-pine/15 bg-candy-mint/40 text-center space-y-1">
                <p className="text-sm font-black text-pine-deep">{name.trim()} sekarang umur {profileMonths} bulan{birthDate ? ` (${formatBirthDateID(birthDate)})` : ''}</p>
                {profileMonths > 60 ? (
                  <p className="text-xs font-bold text-ink/70">Ide Main dioptimasi untuk fase 6 bulan–5 tahun. Untuk {name.trim()}, kami siapkan materi bermain pra-TK eksplorasi ya, Bunda!</p>
                ) : profileMonths < 6 ? (
                  <p className="text-xs font-bold text-ink/70">Ide Main dioptimasi untuk fase 6 bulan–5 tahun. Untuk {name.trim()}, kami sesuaikan dengan stimulasi sensorik awal.</p>
                ) : null}
              </div>
            ) : null}
            {error ? <p className="rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-black text-ink text-center">{error}</p> : null}
            <OnboardingFooter label="Lanjut" step={1} type="submit" />
          </form>
        </OnboardingBg>
      </Swipeable>
    </AppShell>
  )
}
