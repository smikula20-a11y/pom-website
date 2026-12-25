/** Prüfungen für alles, was das Internet an api/ schickt. */
import { inflateSync } from 'node:zlib'

/** Reicht für echte Adressen und hält Zeilenumbrüche, Listen und Spitzklammern draußen. */
const MAIL = /^[^\s@,;:<>()[\]"\\]{1,64}@[a-z0-9äöüß-]+(\.[a-z0-9äöüß-]+)*\.[a-z]{2,24}$/i

export function mailadresse(wert: unknown): string | null {
  const text = typeof wert === 'string' ? wert.trim() : ''
  return text.length <= 254 && MAIL.test(text) ? text : null
}

/** Adresse der Website, von der die Anfrage kommt (auch eine Vorschau), oder null bei fremden Seiten. */
export function eigeneWebsite(anfrage: Request): string | null {
  const herkunft = anfrage.headers.get('origin')
  if (!herkunft || !URL.canParse(herkunft)) return null
  return new URL(herkunft).host === anfrage.headers.get('host') ? herkunft : null
}

export function absender(anfrage: Request): string {
  return anfrage.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? ''
}

const versuche = new Map<string, number[]>()

/**
 * Bremse gegen Missbrauch: höchstens `mal` Anfragen je Schlüssel in `minuten`. Zählt im
 * Arbeitsspeicher, gilt also nur je laufender Kopie der Funktion. Es wird nichts gespeichert.
 */
export function zuOft(schluessel: string, mal: number, minuten: number): boolean {
  const jetzt = Date.now()
  const letzte = (versuche.get(schluessel) ?? []).filter((zeit) => jetzt - zeit < minuten * 60_000)
  if (versuche.size > 5000) versuche.clear()
  versuche.set(schluessel, [...letzte, jetzt])
  return letzte.length >= mal
}

/** Hochgeladenes Logo, vom Browser verkleinert und als PNG neu gezeichnet. Alles andere fällt weg. */
export function logoAusAnfrage(wert: unknown): Buffer | undefined {
  const anfang = 'data:image/png;base64,'
  if (typeof wert !== 'string' || !wert.startsWith(anfang) || wert.length > 1_500_000) return undefined
  const bild = Buffer.from(wert.slice(anfang.length), 'base64')
  try {
    return istGanzesPng(bild) ? bild : undefined
  } catch {
    return undefined
  }
}

/** Prüft das Bild ganz, denn an einem beschädigten PNG bricht pdfkit ab, ohne dass man es abfangen kann. */
function istGanzesPng(bild: Buffer): boolean {
  if (bild.toString('hex', 0, 16) !== '89504e470d0a1a0a0000000d49484452') return false
  const [breite, hoehe] = [bild.readUInt32BE(16), bild.readUInt32BE(20)]
  const [bit, farbart, , , verschraenkt] = bild.subarray(24, 29)
  // So zeichnen Browser: 8 Bit, Farbe mit oder ohne Durchsicht, nicht verschränkt.
  const kanaele = { 2: 3, 6: 4 }[farbart]
  if (!breite || !hoehe || breite > 800 || hoehe > 800 || bit !== 8 || !kanaele || verschraenkt) return false

  const daten: Buffer[] = []
  let ende = false
  for (let i = 8; !ende; ) {
    const laenge = bild.readUInt32BE(i)
    const art = bild.toString('latin1', i + 4, i + 8)
    if (i + 12 + laenge > bild.length) return false
    if (art === 'IDAT') daten.push(bild.subarray(i + 8, i + 8 + laenge))
    ende = art === 'IEND'
    i += 12 + laenge
  }
  const soll = (breite * kanaele + 1) * hoehe
  return inflateSync(Buffer.concat(daten), { maxOutputLength: soll + 1 }).length === soll
}
