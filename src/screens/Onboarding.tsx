import { useRef, useState } from 'react'
import type { FormEvent, ReactNode, TouchEvent as TouchEvt } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Field } from '../components/Ui'
import { DurationPills, ItemsGrid, OnboardingBg } from '../components/ChildDefaults'
import { Durasi } from '../components/icons/Durasi'
import { DalamRumah } from '../components/icons/DalamRumah'
import { BUCKETS, bucketLabel } from '../lib/child'
import type { Bucket } from '../lib/types'
import { addChild } from '../store/store'

const TOTAL_STEPS = 5
const SWIPE_MIN = 50

const Back = ({ onClick }: { onClick: () => void }) => (
  <button type="button" onClick={onClick} className="inline-flex items-center min-h-[44px] text-sm font-bold text-ink/60 self-start">
    ‹ Kembali
  </button>
)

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

const Swipeable = ({ forward, back, children }: { forward: () => void; back: () => void; children: ReactNode }) => {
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
    <div data-swipe className="flex flex-1 flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {children}
    </div>
  )
}

export const Onboarding = () => {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [bucket, setBucket] = useState<Bucket | null>(null)
  const [duration, setDuration] = useState('10')
  const [items, setItems] = useState<string[]>([])
  const [error, setError] = useState('')

  const nextFromProfile = (): boolean => {
    if (!name.trim() || !bucket) {
      setError('Lengkap nama dan pilih umur ya, Bunda.')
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
    if (!bucket) return
    addChild({
      name: name.trim(),
      bucket,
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
        <Swipeable forward={goForward} back={goBack}>
          <div className="relative">
            <img
              src="/img/onboarding-pertama.jpg"
              alt="Ibu bermain susun balok bersama si kecil"
              className="w-full h-auto object-contain"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 pt-10 pb-1 text-center bg-gradient-to-t from-paper via-paper/70 to-transparent">
              <img
                src="/icons/icon-192.png"
                alt="Logo Ide Main"
                className="w-16 h-16 mx-auto rounded-2xl border-2 border-ink"
                loading="eager"
              />
              <h1 className="mt-2 text-3xl font-extrabold">Ide Main 🧸</h1>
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
            <Back onClick={() => setStep(1)} />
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
            <Back onClick={() => setStep(2)} />
            <div className="text-center">
              <DalamRumah className="w-12 h-12 mx-auto" />
              <h1 className="mt-2 text-2xl font-extrabold leading-tight">Apa yang biasanya ada di rumah?</h1>
              <p className="mt-1 text-sm font-semibold text-ink/60">Pilih semua yang ada — bisa diubah di Profil.</p>
            </div>
            <div className="mt-4">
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

  return (
    <AppShell active="home" hideNav>
      <Swipeable forward={goForward} back={goBack}>
        <OnboardingBg>
          <Card solid="yellow" className="mb-6">
            <h1 className="text-2xl font-extrabold">Ide Main 🧸</h1>
            <p className="mt-1 font-semibold">Setiap hari, satu ide bermain untuk si kecil.</p>
          </Card>
          <form onSubmit={submitProfile} className="flex flex-1 flex-col space-y-4">
            <Field label="Nama si kecil">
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
            <fieldset>
              <legend className="font-semibold">Umur si kecil</legend>
              <p className="text-sm text-ink/60 mb-2">Pilih rentang yang paling dekat.</p>
              <div className="grid grid-cols-2 gap-3">
                {BUCKETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    data-bucket={b}
                    onClick={() => setBucket(b)}
                    className={`checkin-option w-full min-h-[56px] text-base font-bold${bucket === b ? ' is-selected' : ''}`}
                  >
                    {bucketLabel(b)}
                  </button>
                ))}
              </div>
            </fieldset>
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
