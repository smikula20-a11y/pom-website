import { useState } from 'react'
import { Button } from '../components/Button'

type Stand = 'offen' | 'laeuft' | 'bestaetigt' | 'ungueltig' | 'fehler'

const TEXT: Record<Stand, { titel: string; text: string }> = {
  offen: {
    titel: 'Tipps per E-Mail',
    text: 'Mit dem Knopf bestätigst du, dass du Tipps und Neues von Place of Motion per E-Mail bekommen möchtest. Abmelden kannst du dich jederzeit.',
  },
  laeuft: { titel: 'Tipps per E-Mail', text: 'Einen Moment bitte.' },
  bestaetigt: { titel: 'Danke, du bist dabei.', text: 'Die nächsten Tipps kommen per E-Mail zu dir.' },
  ungueltig: {
    titel: 'Dieser Link gilt nicht mehr.',
    text: 'Er ist unvollständig oder älter als 30 Tage. Schreib einfach an office@placeofmotion.com, wenn du Tipps möchtest.',
  },
  fehler: { titel: 'Das hat nicht geklappt.', text: 'Versuch es bitte in ein paar Minuten noch einmal.' },
}

/**
 * Ziel des Bestätigungslinks aus der Mail (server/tipps.ts). Erst der Knopf zählt, nicht schon das
 * Öffnen: Mailprogramme rufen Links zur Prüfung selbst auf.
 */
export default function TippsBestaetigen() {
  const [stand, setStand] = useState<Stand>('offen')
  const { titel, text } = TEXT[stand]

  async function bestaetige() {
    setStand('laeuft')
    try {
      const antwort = await fetch('/api/tipps', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ marke: window.location.hash.slice(1) }),
      })
      setStand(antwort.ok ? 'bestaetigt' : antwort.status === 400 ? 'ungueltig' : 'fehler')
    } catch {
      setStand('fehler')
    }
  }

  return (
    <main
      style={{
        background: 'var(--pom-stone-bg)',
        minHeight: 'calc(100svh - 120px)',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div className="section" style={{ textAlign: 'center', maxWidth: 620 }} aria-live="polite">
        <h1 className="pom-h1">{titel}</h1>
        <p className="pom-body" style={{ margin: '12px 0 28px', color: 'var(--pom-slate-500)' }}>
          {text}
        </p>
        {(stand === 'offen' || stand === 'fehler') && (
          <Button onClick={() => void bestaetige()}>Ja, ich möchte Tipps</Button>
        )}
        {(stand === 'bestaetigt' || stand === 'ungueltig') && <Button href="/">Zur Startseite</Button>}
      </div>
    </main>
  )
}
