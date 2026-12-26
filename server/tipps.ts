/**
 * Zustimmung zu Tipps per E-Mail, mit Bestätigung (§ 174 TKG): Das Häkchen allein zählt nicht. Erst der
 * Knopf auf /tipps, dessen Adresse nur in der Mail steht, meldet die Adresse an unser Postfach.
 * Bis dahin wird nichts gespeichert, alles Nötige steht unterschrieben im Link.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'

const GILT_TAGE = 30

function unterschrift(inhalt: string, schluessel: string): Buffer {
  return createHmac('sha256', `tipps:${schluessel}`).update(inhalt).digest()
}

export function tippsMarke(mail: string, schluessel: string, jetzt = Date.now()): string {
  const inhalt = Buffer.from(JSON.stringify([mail, jetzt])).toString('base64url')
  return `${inhalt}.${unterschrift(inhalt, schluessel).toString('base64url')}`
}

export function lieseTippsMarke(
  marke: unknown,
  schluessel: string,
  jetzt = Date.now(),
): { mail: string; angefragt: Date } | null {
  const [inhalt, zeichen] = typeof marke === 'string' && marke.length < 1000 ? marke.split('.') : []
  if (!inhalt || !zeichen) return null
  const soll = unterschrift(inhalt, schluessel)
  const ist = Buffer.from(zeichen, 'base64url')
  if (ist.length !== soll.length || !timingSafeEqual(ist, soll)) return null
  const [mail, zeit] = JSON.parse(Buffer.from(inhalt, 'base64url').toString()) as [string, number]
  return jetzt - zeit < GILT_TAGE * 86_400_000 ? { mail, angefragt: new Date(zeit) } : null
}
