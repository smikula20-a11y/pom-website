/** Zählt einen Schritt in der Auswertung von Vercel (Projekt > Analytics > Events). */
import { track } from '@vercel/analytics/server'
import { SCHRITTE, type Schritt, type Zaehlseite } from '../src/content/zaehlung.ts'

/**
 * Vercel bildet aus Browser und IP-Adresse sonst eine Kennung je Besucher:in und merkt sich Gerät und Ort.
 * Deshalb gehen für alle dieselben festen Angaben mit, übrig bleibt nur die Summe je Schritt.
 */
const FUER_ALLE_GLEICH = {
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
  'x-forwarded-for': '127.0.0.1',
  cookie: '',
}

/** Nur auf der echten Website, damit Vorschauen die Zahlen nicht verfälschen. */
export async function zaehle(schritt: Schritt, seite: Zaehlseite): Promise<void> {
  const { VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL: website } = process.env
  if (VERCEL_ENV !== 'production' || !website) return
  // Die Adresse der einzelnen Fassung (VERCEL_URL) kann gesperrt sein, die echte Domain nie.
  process.env.VERCEL_WEB_ANALYTICS_ENDPOINT = `https://${website}/_vercel/insights/event`
  await track(SCHRITTE[schritt], { seite }, { headers: FUER_ALLE_GLEICH })
}
