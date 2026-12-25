/**
 * Schickt den Plan aus dem Baukasten als PDF an die eingegebene Adresse (Stefan 25.12.2026: Die Mail
 * ist der Lead-Magnet, danach erscheint der QR-Code). Gespeichert wird nichts.
 *
 * Antwort 204: Mail ist raus. Antwort 502 mit dem PDF selbst: Der Versand ging nicht (oder ist noch
 * nicht eingerichtet, siehe .env.example), dann bietet die Website das PDF direkt an.
 */
import { PLAN_PFAD, planAlsAngaben, planAusAngaben } from '../src/content/plan.ts'
import { TIPPS_PFAD } from '../src/content/tipps.ts'
import { absender, eigeneWebsite, logoAusAnfrage, mailadresse, zuOft } from '../server/anfrage.ts'
import { planAlsPdf } from '../server/planPdf.ts'
import { planMail } from '../server/planMail.ts'
import { sende, unterschriftSchluessel } from '../server/post.ts'
import { tippsMarke } from '../server/tipps.ts'

export async function POST(anfrage: Request): Promise<Response> {
  const website = eigeneWebsite(anfrage)
  if (!website) return new Response(null, { status: 403 })
  const daten = (await anfrage.json().catch(() => null)) as Record<string, unknown> | null
  // Das Feld „betreff“ ist unsichtbar: Nur Programme füllen es aus. Sie sollen glauben, es hätte geklappt.
  if (daten?.betreff) return new Response(null, { status: 204 })
  const mail = mailadresse(daten?.mail)
  const plan = typeof daten?.plan === 'string' ? planAusAngaben(daten.plan.slice(0, 2000)) : null
  if (!daten || !mail || !plan) return new Response(null, { status: 400 })
  if (zuOft(`von ${absender(anfrage)}`, 8, 15) || zuOft(`an ${mail.toLowerCase()}`, 4, 60) || zuOft('alle', 60, 10)) {
    return new Response(null, { status: 429 })
  }

  const adresse = `${website}${PLAN_PFAD}#${planAlsAngaben(plan)}`
  const pdf = await planAlsPdf(plan, adresse, logoAusAnfrage(daten.logo))

  const schluessel = unterschriftSchluessel()
  const tippsLink =
    daten.tipps === true && schluessel ? `${website}${TIPPS_PFAD}#${tippsMarke(mail, schluessel)}` : null
  if (await sende({ to: mail, ...planMail({ plan, pdf, adresse, tippsLink, website }) })) {
    return new Response(null, { status: 204 })
  }
  return new Response(new Uint8Array(pdf), { status: 502, headers: { 'content-type': 'application/pdf' } })
}
