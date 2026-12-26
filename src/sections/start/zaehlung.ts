import { useEffect } from 'react'
import type { Schritt, Zaehlseite } from '../../content/zaehlung'

/** Was in diesem Aufruf der Website schon gezählt ist. Liegt nur im Arbeitsspeicher, nie im Browser-Speicher. */
const gezaehlt = new Set<string>()

/** Meldet den Schritt an api/zaehlen.ts, höchstens einmal je Aufruf. Klappt es nicht, merkt niemand etwas. */
function melde(schritt: Schritt, seite: Zaehlseite) {
  const schluessel = `${schritt} ${seite}`
  if (!import.meta.env.PROD || gezaehlt.has(schluessel)) return
  gezaehlt.add(schluessel)
  fetch('/api/zaehlen', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ schritt, seite }),
    credentials: 'omit',
    keepalive: true,
  }).catch(() => {})
}

/** Zählt den Weg durch den Baukasten: geöffnet, begonnen, fertig, E-Mail eingetragen. */
export function useZaehlung(seite: Zaehlseite, weg: { begonnen: boolean; fertig: boolean; mail: boolean }) {
  const { begonnen, fertig, mail } = weg
  useEffect(() => {
    melde('offen', seite)
    if (begonnen) melde('begonnen', seite)
    if (fertig) melde('fertig', seite)
    if (mail) melde('mail', seite)
  }, [seite, begonnen, fertig, mail])
}
