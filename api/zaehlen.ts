/** Nimmt einen Schritt aus dem Baukasten entgegen und zählt ihn. Gespeichert wird nur die Summe. */
import { SCHRITTE, ZAEHLSEITEN, type Schritt } from '../src/content/zaehlung.ts'
import { eigeneWebsite, zuOft } from '../server/anfrage.ts'
import { zaehle } from '../server/zaehlung.ts'

/** Suchmaschinen und Prüfprogramme öffnen die Seite auch, sind aber keine Besucher:innen. */
const PROGRAMM = /bot|crawl|spider|headless|lighthouse|preview/i

export async function POST(anfrage: Request): Promise<Response> {
  if (!eigeneWebsite(anfrage)) return new Response(null, { status: 403 })
  const daten = (await anfrage.json().catch(() => null)) as { schritt?: unknown; seite?: unknown } | null
  const schritt = Object.keys(SCHRITTE).find((s) => s === daten?.schritt) as Schritt | undefined
  const seite = ZAEHLSEITEN.find((s) => s === daten?.seite)
  if (!schritt || !seite) return new Response(null, { status: 400 })
  // Bremse für alle zusammen, damit dafür keine IP-Adresse nötig ist.
  if (zuOft('zaehlen', 300, 1)) return new Response(null, { status: 429 })

  if (!PROGRAMM.test(anfrage.headers.get('user-agent') ?? '')) await zaehle(schritt, seite)
  return new Response(null, { status: 204 })
}
