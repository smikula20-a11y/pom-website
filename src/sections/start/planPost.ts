import { useState } from 'react'
import { planAlsAngaben, type Auftritt, type PlanUebung } from '../../content/plan'
import { logoAlsPng } from './logo'

export type Versand =
  | { art: 'offen'; fehler?: string }
  | { art: 'laeuft' }
  | { art: 'raus' }
  /** Die Mail ging nicht raus, das PDF ist trotzdem da: Adresse zum direkten Laden. */
  | { art: 'nurPdf'; pdf: string }

/** Dieselbe grobe Prüfung wie am Server (server/anfrage.ts), damit Tippfehler gleich auffallen. */
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/

const NOCHMAL = 'Die Mail ging gerade nicht raus. Versuch es in ein paar Minuten noch einmal.'
const TIPPFEHLER = 'Bitte schau noch einmal auf die Adresse. So zum Beispiel: name@deine-praxis.at'

/** Fordert Plan und PDF per E-Mail an (api/plan-mail.ts). Liegt über Bauen und Fertig, damit die Adresse bleibt. */
export function usePlanPost() {
  const [mail, setMail] = useState('')
  const [tipps, setTipps] = useState(false)
  const [versand, setVersand] = useState<Versand>({ art: 'offen' })
  /** Der Plan, für den der Versand gilt. Nach einer Änderung kann man auch die neue Fassung schicken. */
  const [geschickt, setGeschickt] = useState<string | null>(null)

  async function schicke(uebungen: PlanUebung[], auftritt: Auftritt, betreff: string) {
    if (!MAIL.test(mail.trim())) {
      setVersand({ art: 'offen', fehler: TIPPFEHLER })
      return
    }
    const plan = planAlsAngaben({ uebungen, auftritt })
    setGeschickt(plan)
    setVersand({ art: 'laeuft' })
    try {
      const logo = await logoAlsPng(auftritt).catch(() => undefined)
      const antwort = await fetch('/api/plan-mail', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ mail: mail.trim(), plan, logo, tipps, betreff }),
      })
      if (antwort.ok) setVersand({ art: 'raus' })
      else if (antwort.headers.get('content-type') === 'application/pdf') {
        setVersand({ art: 'nurPdf', pdf: URL.createObjectURL(await antwort.blob()) })
      } else setVersand({ art: 'offen', fehler: antwort.status === 400 ? TIPPFEHLER : NOCHMAL })
    } catch {
      setVersand({ art: 'offen', fehler: NOCHMAL })
    }
  }

  return {
    mail,
    tipps,
    schicke,
    setTipps,
    tippe: (text: string) => {
      setMail(text)
      setVersand((v) => (v.art === 'offen' ? { art: 'offen' } : v))
    },
    /** Sobald einmal eine Adresse eingegeben ist, bleibt der QR-Code sichtbar. */
    frei: geschickt !== null,
    versandFuer: (uebungen: PlanUebung[], auftritt: Auftritt): Versand =>
      geschickt === null || versand.art === 'offen' || geschickt === planAlsAngaben({ uebungen, auftritt })
        ? versand
        : { art: 'offen' },
  }
}

export type PlanPost = ReturnType<typeof usePlanPost>
