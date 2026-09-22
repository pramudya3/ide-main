import { AppShell } from '../components/AppShell'
import { Btn, Card, PageHeader, SectionLabel } from '../components/Ui'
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
      <PageHeader title={title} subtitle={subtitle} />
      {sections.map((s) => (
        <Card key={s.heading} className="mb-3 p-4">
          <SectionLabel>{s.heading}</SectionLabel>
          <div className="mt-1.5 space-y-2">
            {s.body.map((p, i) => (
              <p key={i} className="text-sm font-medium leading-relaxed text-ink/80">{p}</p>
            ))}
          </div>
        </Card>
      ))}
      <Card className="mb-3 p-4" band="mint">
        <SectionLabel>Butuh bantuan data?</SectionLabel>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/80">
          Tulis ke {DATA_CONTACT_EMAIL} untuk melihat, mengunduh, atau menghapus data Bunda.
        </p>
      </Card>
      <Btn color="yellow" full href="#/profil">
        Kembali ke Profil
      </Btn>
    </AppShell>
  )
}
