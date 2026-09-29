import { AppShell } from '../components/AppShell'
import { Pengaturan } from '../components/icons'
import { DATA_CONTACT_EMAIL, PRIVACY_EFFECTIVE_DATE, PRIVACY_SECTIONS, PRIVACY_VERSION, TERMS_SECTIONS, TERMS_VERSION } from '../data/legal'
import type { LegalSection } from '../data/legal'

export type LegalKind = 'privasi' | 'syarat'

const meta: Record<LegalKind, { title: string; subtitle: string; sections: LegalSection[]; version: number }> = {
  privasi: {
    title: 'Kebijakan Privasi',
    subtitle: `Versi ${PRIVACY_VERSION} · Berlaku sejak ${PRIVACY_EFFECTIVE_DATE}`,
    sections: PRIVACY_SECTIONS,
    version: PRIVACY_VERSION
  },
  syarat: {
    title: 'Syarat dan Ketentuan',
    subtitle: `Versi ${TERMS_VERSION}`,
    sections: TERMS_SECTIONS,
    version: TERMS_VERSION
  }
}

export const Legal = ({ kind }: { kind: LegalKind }) => {
  const { title, subtitle, sections } = meta[kind]
  return (
    <AppShell active="profil">
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-lav/70" aria-hidden="true">
            <Pengaturan className="h-7 w-7 text-ink" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-ink/50">Informasi Hukum</p>
            <h1 className="truncate text-xl font-black text-ink">{title}</h1>
          </div>
        </div>
        <span className="rounded-full border border-border-subtle bg-white px-3 py-1.5 text-xs font-black text-ink shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          v{meta[kind].version}
        </span>
      </header>

      <div className="card mb-4 p-5 bg-paper/60">
        <p className="text-xs font-bold text-ink/60">{subtitle}</p>
      </div>

      {sections.map((s) => (
        <div key={s.heading} className="card mb-4 p-5">
          <div className="pb-3 mb-3 border-b-2 border-border-subtle">
            <h2 className="text-base font-black text-ink">{s.heading}</h2>
          </div>
          <div className="space-y-2.5">
            {s.body.map((p, i) => (
              <p key={i} className="text-sm font-bold leading-relaxed text-ink/80">{p}</p>
            ))}
          </div>
        </div>
      ))}

      <div className="card mb-4 p-5 bg-candy-mint/40 border border-pine/15">
        <p className="text-xs font-black uppercase tracking-wide text-pine-deep">Bantuan & Hak Data</p>
        <h2 className="text-base font-black text-ink mt-0.5">Butuh bantuan data?</h2>
        <p className="mt-1 text-sm font-bold leading-relaxed text-ink/80">
          Tulis ke {DATA_CONTACT_EMAIL} untuk melihat atau menghapus data Bunda.
        </p>
      </div>

      <a
        href="#/profil"
        className="btn btn-yellow w-full min-h-[52px] text-base font-black mb-4"
      >
        Kembali ke Profil
      </a>
    </AppShell>
  )
}
