import { useState } from 'react'
import type { FormEvent } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Field } from '../components/Ui'
import { BUCKETS, bucketLabel } from '../lib/child'
import type { Bucket } from '../lib/types'
import { addChild } from '../store/store'

export const Onboarding = () => {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [bucket, setBucket] = useState<Bucket | null>(null)
  const [error, setError] = useState('')

  const submitProfile = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !bucket) {
      setError('Lengkap nama dan pilih umur ya, Bunda.')
      return
    }
    addChild({ name: name.trim(), bucket })
    setStep(2)
  }

  if (step === 0) {
    return (
      <AppShell active="home" hideNav>
        <div className="relative mt-8">
          <img
            src="/img/onboarding-pertama.jpg"
            alt="Ibu bermain susun balok bersama si kecil"
            className="w-full h-auto max-h-[62dvh] object-contain"
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 pt-10 pb-1 text-center bg-gradient-to-t from-paper via-paper/70 to-transparent">
            <h1 className="text-3xl font-extrabold">Ide Main 🧸</h1>
            <p className="mt-1 font-semibold">Yuk cari ide bermain yang cocok untuk si kecil.</p>
          </div>
        </div>
        <Btn color="pink" full className="mt-6" onClick={() => setStep(1)}>
          Mulai
        </Btn>
      </AppShell>
    )
  }

  if (step === 2) {
    return (
      <AppShell active="home" hideNav>
        <Card solid="mint" className="text-center mt-8">
          <p className="text-5xl">🎉</p>
          <h1 className="mt-3 text-2xl font-extrabold">Siap bermain!</h1>
          <p className="mt-2 font-semibold">Ide pertama untuk {name.trim()} sudah disiapkan.</p>
        </Card>
        <Btn color="yellow" full className="mt-6" href="#/home">
          Lihat ide hari ini
        </Btn>
      </AppShell>
    )
  }

  return (
    <AppShell active="home" hideNav>
      <div
        data-onboarding-bg
        className="rounded-3xl border-2 border-ink p-4"
        style={{ backgroundImage: 'url(/img/onboarding-default.jpg)', backgroundSize: '100% 100%' }}
      >
        <Card solid="yellow" className="mb-6">
          <h1 className="text-2xl font-extrabold">Ide Main 🧸</h1>
          <p className="mt-1 font-semibold">Setiap hari, satu ide bermain untuk si kecil.</p>
        </Card>
        <form onSubmit={submitProfile} className="space-y-4">
          <Field label="Nama si kecil">
            <input
              id="child-name"
              type="text"
              required
              placeholder="mis. Raka"
              className="input"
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
                  className={`checkin-option w-full font-bold${bucket === b ? ' is-selected' : ''}`}
                >
                  {bucketLabel(b)}
                </button>
              ))}
            </div>
          </fieldset>
          {error ? <p className="text-sm font-bold text-red-600">{error}</p> : null}
          <Btn color="pink" full type="submit">
            Mulai bermain
          </Btn>
        </form>
      </div>
    </AppShell>
  )
}
