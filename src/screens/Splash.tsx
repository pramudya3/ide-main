import { AppShell } from '../components/AppShell'
import { Btn, Card } from '../components/Ui'

export const Splash = ({ onDone }: { onDone?: () => void }) => (
  <AppShell active="home" hideNav>
    <Card solid="yellow" className="text-center mt-8">
      <p className="text-5xl">🧸</p>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight">Hari Ini Main Apa?</h1>
      <p className="mt-2 font-semibold">Setiap hari, satu ide bermain untuk si kecil.</p>
    </Card>
    {onDone ? (
      <Btn color="pink" full className="mt-6" onClick={onDone}>
        Mulai
      </Btn>
    ) : null}
  </AppShell>
)
