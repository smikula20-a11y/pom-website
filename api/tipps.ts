/** Zweiter Schritt der Zustimmung zu Tipps per E-Mail: der Knopf auf /tipps-bestaetigen (server/tipps.ts). */
import { TIPPS_ZUSTIMMUNG } from '../src/content/tipps.ts'
import { eigeneWebsite } from '../server/anfrage.ts'
import { KONTAKT, sende, unterschriftSchluessel } from '../server/post.ts'
import { lieseTippsMarke } from '../server/tipps.ts'

export async function POST(anfrage: Request): Promise<Response> {
  if (!eigeneWebsite(anfrage)) return new Response(null, { status: 403 })
  const daten = (await anfrage.json().catch(() => null)) as { marke?: unknown } | null
  const schluessel = unterschriftSchluessel()
  const zustimmung = schluessel && lieseTippsMarke(daten?.marke, schluessel)
  if (!zustimmung) return new Response(null, { status: 400 })

  const zeit = (datum: Date) =>
    datum.toLocaleString('de-AT', { timeZone: 'Europe/Vienna', dateStyle: 'medium', timeStyle: 'medium' })
  const raus = await sende({
    to: KONTAKT,
    replyTo: zustimmung.mail,
    subject: 'Neue Zustimmung: Tipps per E-Mail',
    text: [
      `${zustimmung.mail} möchte Tipps und Neues per E-Mail bekommen.`,
      `Häkchen gesetzt auf der Startseite: ${zeit(zustimmung.angefragt)}\nBestätigt über den Knopf in der Mail: ${zeit(new Date())}`,
      `Wortlaut des Häkchens: „${TIPPS_ZUSTIMMUNG}“`,
      'Bitte aufheben, das ist der Nachweis der Zustimmung.',
    ].join('\n\n'),
  })
  return new Response(null, { status: raus ? 204 : 502 })
}
