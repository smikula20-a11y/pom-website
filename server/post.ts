/** Mailversand über ein eigenes Postfach bei easyname (Wien), wie die Mails der App. Ohne Klick- oder Öffnungsmessung. */
import nodemailer, { type SendMailOptions } from 'nodemailer'

export const KONTAKT = 'office@placeofmotion.com'

/** Zugangsdaten stehen nur bei Vercel (Settings > Environment Variables). Ohne sie: null, es geht nichts raus. */
function zugang() {
  const { MAIL_KONTO: konto, MAIL_PASSWORT: passwort, MAIL_BENUTZER: benutzer, MAIL_SERVER: server } = process.env
  return konto && passwort
    ? { konto, passwort, benutzer: benutzer || konto, server: server || 'smtp.easyname.com' }
    : null
}

/** Schlüssel für die Unterschrift im Bestätigungslink, damit Stefan nur ein Passwort eintragen muss. */
export function unterschriftSchluessel(): string | null {
  return zugang()?.passwort ?? null
}

/** `false`, wenn die Mail nicht raus konnte. Im Protokoll steht nur der Grund, nie eine Adresse. */
export async function sende(mail: SendMailOptions): Promise<boolean> {
  const daten = zugang()
  if (!daten) return false
  const post = nodemailer.createTransport({
    host: daten.server,
    port: 465,
    secure: true,
    auth: { user: daten.benutzer, pass: daten.passwort },
    connectionTimeout: 8000,
    socketTimeout: 12000,
  })
  try {
    await post.sendMail({ from: { name: 'Place of Motion', address: daten.konto }, replyTo: KONTAKT, ...mail })
    return true
  } catch (fehler) {
    console.error('Mail nicht gesendet:', (fehler as { code?: string }).code ?? 'unbekannt')
    return false
  } finally {
    post.close()
  }
}
