import { useRef, useState } from 'react'
import type { FormEvent, ReactNode, TouchEvent as TouchEvt } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Field } from '../components/Ui'
import { DurationPills, ItemsGrid, OnboardingBg } from '../components/ChildDefaults'
import { Durasi } from '../components/icons/Durasi'
import { DalamRumah } from '../components/icons/DalamRumah'
import { birthDateRange, bucketForMonths, formatBirthDateID, monthsBetween } from '../lib/child'
import { addChild, isoToday } from '../store/store'

const TOTAL_STEPS = 5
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
    <div data-swipe className={`flex flex-1 flex-col${className ? ` ${className}` : ''}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {children}
    </div>
  )
}

export const Onboarding = () => {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [duration, setDuration] = useState('10')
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

  const finish = () => {
    if (!profileBucket) return
    addChild({
      name: name.trim(),
      bucket: profileBucket,
      birthDate,
      defaultDuration: duration,
      items: items.length ? items : undefined
    })
    setStep(4)
  }

  const goForward = () => {
    if (step === 0) setStep(1)
    else if (step === 1) nextFromProfile()
    else if (step === 2) setStep(3)
    else if (step === 3) finish()
  }

  const goBack = () => {
    if (step >= 1 && step <= 4) setStep(step - 1)
  }

  if (step === 0) {
    return (
      <AppShell active="home" hideNav>
        <Swipeable forward={goForward} back={goBack} className="-mt-4 -mb-6">
          <div className="relative">
            <img
              src="/img/onboarding-pertama.jpg"
              alt="Ibu bermain susun balok bersama si kecil"
              className="w-full h-auto max-h-[52dvh] object-contain"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 pt-10 pb-1 text-center bg-gradient-to-t from-paper via-paper/70 to-transparent">
              <h1 className="text-3xl font-extrabold">Ide Main 🧸</h1>
              <p className="mt-1 font-semibold">Yuk cari ide bermain yang cocok untuk si kecil.</p>
            </div>
          </div>
          <div className="mt-auto pt-6 sticky bottom-4">
            <Btn color="yellow" full className="min-h-[60px] text-lg" onClick={() => setStep(1)}>
              Mulai
            </Btn>
            <StepDots step={0} />
          </div>
        </Swipeable>
      </AppShell>
    )
  }

  if (step === 4) {
    return (
      <AppShell active="home" hideNav>
        <Swipeable forward={goForward} back={goBack}>
          <Card solid="mint" className="text-center mt-8">
            <p className="text-5xl">🎉</p>
            <h1 className="mt-3 text-2xl font-extrabold">Siap bermain!</h1>
            <p className="mt-2 font-semibold">Ide pertama untuk {name.trim()} sudah disiapkan.</p>
          </Card>
          <div className="mt-auto pt-6 sticky bottom-4">
            <Btn color="yellow" full className="min-h-[60px] text-lg" href="#/home">
              Lihat ide hari ini
            </Btn>
            <StepDots step={4} />
          </div>
        </Swipeable>
      </AppShell>
    )
  }

  if (step === 2) {
    return (
      <AppShell active="home" hideNav>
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
            <div className="mt-auto pt-6 sticky bottom-4">
              <Btn color="yellow" full className="min-h-[60px] text-lg" onClick={() => setStep(3)}>
                Lanjut
              </Btn>
              <StepDots step={2} />
            </div>
          </OnboardingBg>
        </Swipeable>
      </AppShell>
    )
  }

  if (step === 3) {
    return (
      <AppShell active="home" hideNav>
        <Swipeable forward={goForward} back={goBack}>
          <OnboardingBg>
            <div className="text-center">
              <DalamRumah className="w-12 h-12 mx-auto" />
              <h1 className="mt-2 text-2xl font-extrabold leading-tight">Apa yang biasanya ada di rumah?</h1>
              <p className="mt-1 text-sm font-semibold text-ink/60">Pilih semua yang ada — bisa diubah di Profil.</p>
            </div>
            <div data-items-scroll className="mt-4 -mx-2 flex-1 min-h-0 overflow-y-auto max-h-[38dvh] px-2">
              <ItemsGrid values={items} onToggle={toggleItem} />
            </div>
            <div className="mt-auto pt-6 sticky bottom-4">
              <Btn color="yellow" full className="min-h-[60px] text-lg" onClick={finish}>
                Selesai
              </Btn>
              <StepDots step={3} />
            </div>
          </OnboardingBg>
        </Swipeable>
      </AppShell>
    )
  }

  const { min, max } = birthDateRange(isoToday())

  return (
    <AppShell active="home" hideNav>
      <Swipeable forward={goForward} back={goBack}>
      <OnboardingBg>
        <form onSubmit={submitProfile} className="flex flex-1 flex-col space-y-4">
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
              <input
                id="child-birthdate"
                type="date"
                required
                min={min}
                max={max}
                className="input min-h-[56px] text-lg"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </Field>
            {name.trim() && profileMonths !== null && profileMonths >= 0 ? (
              <div className="card band-candy-mint p-3 text-center">
                <p className="font-extrabold">{name.trim()} sekarang umur {profileMonths} bulan{birthDate ? ` (${formatBirthDateID(birthDate)})` : ''}</p>
              </div>
            ) : null}
            {error ? <p className="text-sm font-bold text-red-600">{error}</p> : null}
            <div className="mt-auto pt-6 sticky bottom-4">
              <Btn color="yellow" full className="min-h-[60px] text-lg" type="submit">
                Lanjut
              </Btn>
              <StepDots step={1} />
            </div>
          </form>
        </OnboardingBg>
      </Swipeable>
    </AppShell>
  )
}
