/**
 * Der Plan aus dem Baukasten als PDF, eine Seite A4. Aufbau wie das Blatt auf der Startseite
 * (sections/start/Muster.tsx), dazu die Beschreibungen wie am Ausdruck der App (Druckvorlage.tsx).
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import PDFDocument from 'pdfkit'
import { encode } from 'uqr'
import { POM_FARBE, anzahlUebungen, dosisAusgeschrieben, type Auftritt, type Plan, type PlanUebung } from '../src/content/plan.ts'
import { UEBUNGSTEXTE } from '../src/content/uebungstexte.ts'

const ordner = process.cwd()
const SCHRIFT = {
  text: join(ordner, 'node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'),
  fett: join(ordner, 'node_modules/@fontsource/inter/files/inter-latin-600-normal.woff'),
  titel: join(ordner, 'node_modules/@fontsource/outfit/files/outfit-latin-600-normal.woff'),
}

const TINTE = '#161a0e'
const LEISE = '#565c49'
const LINIE = '#dde1d2'

/** Maße in Punkt (1 pt = 0,353 mm). */
const A4 = { breite: 595.28, hoehe: 841.89 }
const RAND = 42
const BREITE = A4.breite - 2 * RAND
const LOGO = { breite: 190, hoehe: 46 }
const QR = 96

type Doc = PDFKit.PDFDocument

/** Bild einer Übung mit Start und Ende, 720 x 405, aus der App (public/start-ende). */
export function uebungsbild(id: string): Buffer {
  return readFileSync(join(ordner, 'druck', `${id}.jpg`))
}

export function pomLogo(): Buffer {
  return readFileSync(join(ordner, 'druck/pom-logo.png'))
}

/** `logo`: hochgeladenes Logo als PNG, sonst stehen Name und Anfangsbuchstaben im Kopf. */
export async function planAlsPdf(plan: Plan, adresse: string, logo?: Buffer): Promise<Buffer> {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    font: SCHRIFT.text,
    lang: 'de-AT',
    displayTitle: true,
    info: { Title: 'Dein Übungsplan', Author: 'Place of Motion', Creator: 'placeofmotion.com' },
  })
  const teile: Buffer[] = []
  doc.on('data', (teil: Buffer) => teile.push(teil))
  const fertig = new Promise<Buffer>((gut, schlecht) => {
    doc.on('end', () => gut(Buffer.concat(teile)))
    doc.on('error', schlecht)
  })
  for (const [name, datei] of Object.entries(SCHRIFT)) doc.registerFont(name, datei)

  const farbe = plan.auftritt?.farbe ?? POM_FARBE
  kopf(doc, plan, logo)
  doc.rect(RAND, 104, BREITE, 3).fill(farbe)
  karten(doc, plan.uebungen, farbe, 122, A4.hoehe - RAND - QR - 16)
  fuss(doc, adresse)
  doc.end()
  return fertig
}

function kopf(doc: Doc, plan: Plan, logo?: Buffer) {
  doc.font('titel', 24).fillColor(TINTE).text('Dein Übungsplan', RAND, 44, { characterSpacing: -0.4 })
  doc.font('text', 10.5).fillColor(LEISE).text(anzahlUebungen(plan.uebungen.length), RAND, 76)
  if (!logo && plan.auftritt) praxis(doc, plan.auftritt)
  else {
    const kasten = { fit: [LOGO.breite, LOGO.hoehe] as [number, number], align: 'right', valign: 'center' } as const
    doc.image(logo ?? pomLogo(), A4.breite - RAND - LOGO.breite, 43, kasten)
  }
}

/** Anfangsbuchstaben im Quadrat, links davon der Name. */
function praxis(doc: Doc, { name, kuerzel = '', farbe }: Auftritt) {
  const seite = 44
  const x = A4.breite - RAND - seite
  doc.roundedRect(x, 44, seite, seite, 10).fill(farbe)
  mittig(doc.font('fett', 19).fillColor('#fff'), druckbar(kuerzel), x, 44, seite, seite, 'center')

  const breite = 180
  const text = druckbar(name)
  // Ein langer Name wird kleiner, bis er hineinpasst und kein Wort umbricht.
  passend(doc.font('titel'), [15, 13, 11, 9, 7, 5], () =>
    doc.heightOfString(text, { width: breite }) <= seite && text.split(' ').every((w) => doc.widthOfString(w) <= breite),
  )
  mittig(doc.fillColor(TINTE), text, x - 10 - breite, 44, breite, seite, 'right')
}

/** Alle Übungen gleich hoch, zusammen zwischen `oben` und `unten`. */
function karten(doc: Doc, uebungen: PlanUebung[], farbe: string, oben: number, unten: number) {
  const abstand = 9
  const hoehe = Math.min(164, (unten - oben - abstand * (uebungen.length - 1)) / uebungen.length)
  uebungen.forEach((z, i) => karte(doc, z, farbe, oben + i * (hoehe + abstand), hoehe))
}

function karte(doc: Doc, zeile: PlanUebung, farbe: string, y: number, hoehe: number) {
  const { uebung } = zeile
  doc.roundedRect(RAND, y, BREITE, hoehe, 9).lineWidth(0.8).stroke(LINIE)

  const bild = hoehe > 130 ? 204 : 172
  doc.image(uebungsbild(uebung.id), RAND + 8, y + (hoehe - (bild * 405) / 720) / 2, { width: bild })

  const x = RAND + 8 + bild + 14
  const breite = RAND + BREITE - 14 - x
  const text = UEBUNGSTEXTE[uebung.id] ?? ''
  const abstand = { titel: 4, dosis: 7 }
  const dosisHoehe = 19

  let titel = 0
  let beschreibung = 0
  const passt = () => {
    titel = doc.font('fett').heightOfString(uebung.name, { width: breite })
    beschreibung = doc.font('text').heightOfString(text, { width: breite, lineGap: 1.5 })
    return titel + abstand.titel + beschreibung + abstand.dosis + dosisHoehe <= hoehe - 14
  }
  // Titel und Beschreibung gemeinsam so groß, wie die Karte es erlaubt.
  const groesse = passend(doc, [10.5, 10, 9.5, 9, 8.5, 8, 7.5, 7], passt)

  let zeileY = y + (hoehe - titel - abstand.titel - beschreibung - abstand.dosis - dosisHoehe) / 2
  doc.font('fett', groesse).fillColor(TINTE).text(uebung.name, x, zeileY, { width: breite })
  zeileY += titel + abstand.titel
  doc.font('text', groesse).fillColor(LEISE).text(text, x, zeileY, { width: breite, lineGap: 1.5 })
  zeileY += beschreibung + abstand.dosis

  const dosis = dosisAusgeschrieben(zeile)
  doc.font('fett', 9)
  const feld = doc.widthOfString(dosis) + 18
  doc.roundedRect(x, zeileY, feld, dosisHoehe, 5).lineWidth(0.7).fillAndStroke(aufWeiss(farbe, 0.08), aufWeiss(farbe, 0.26))
  mittig(doc.fillColor(farbe), dosis, x, zeileY, feld, dosisHoehe, 'center')
  if (uebung.ki) {
    mittig(doc.font('text', 7).fillColor(LEISE), 'Mit KI erzeugt', x + feld + 8, zeileY, 60, dosisHoehe, 'left')
  }
}

function fuss(doc: Doc, adresse: string) {
  const y = A4.hoehe - RAND - QR
  const x = A4.breite - RAND - QR
  doc.font('fett', 13).fillColor(TINTE).text('Alle Videos am Handy', RAND, y + 32)
  doc.font('text', 10).fillColor(LEISE).text('Mit der Handykamera scannen. Ohne App, ohne Konto.', RAND, y + 51)
  qrCode(doc, adresse, x, y, QR)
  doc.link(x, y, QR, QR, adresse)
}

/** QR-Code als Flächen, bleibt in jeder Größe scharf. */
function qrCode(doc: Doc, adresse: string, x: number, y: number, seite: number) {
  const { data, size } = encode(adresse, { ecc: 'L', border: 0 })
  const punkt = seite / size
  data.forEach((reihe, r) => {
    for (let von = 0; von < size; von++) {
      if (!reihe[von]) continue
      let bis = von
      while (reihe[bis]) bis++
      doc.rect(x + von * punkt, y + r * punkt, (bis - von) * punkt, punkt)
      von = bis
    }
  })
  doc.fill(TINTE)
}

/** Stellt die erste Schriftgröße ein, bei der alles passt, sonst die kleinste. */
function passend(doc: Doc, groessen: number[], passt: () => boolean): number {
  const groesse = groessen.find((g) => doc.fontSize(g) && passt()) ?? groessen[groessen.length - 1]
  doc.fontSize(groesse)
  return groesse
}

/** Text in der Mitte der Höhe. */
function mittig(
  doc: Doc,
  text: string,
  x: number,
  y: number,
  breite: number,
  hoehe: number,
  align: 'left' | 'center' | 'right',
) {
  doc.text(text, x, y + (hoehe - doc.heightOfString(text, { width: breite })) / 2, { width: breite, align })
}

/** Farbe mit Deckkraft auf weißem Papier, als deckender Farbton. */
function aufWeiss(farbe: string, deckkraft: number): string {
  const anteile = [1, 3, 5].map((i) => {
    const ton = parseInt(farbe.slice(i, i + 2), 16)
    return Math.round(255 + (ton - 255) * deckkraft)
  })
  return `#${anteile.map((n) => n.toString(16).padStart(2, '0')).join('')}`
}

/** Die Schriften im PDF kennen nur westeuropäische Buchstaben: „Šimić“ wird zu „Simic“ statt zu leeren Kästchen. */
function druckbar(text: string): string {
  return text.replace(/[^\u0020-\u00ff]/g, (z) => z.normalize('NFD').replace(/[^\u0020-\u00ff]/g, ''))
}
