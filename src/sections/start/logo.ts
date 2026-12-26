import { useState } from 'react'
import { POM_FARBE, kuerzelAus, type Auftritt } from '../../content/plan'

export const OHNE_LOGO: Auftritt = { art: 'leer', name: 'Deine Praxis', farbe: POM_FARBE }
export const BEISPIEL_PRAXIS: Auftritt = { art: 'beispiel', name: 'Praxis Ahornblick', farbe: '#A34A29' }

/** Farben zur Auswahl, alle auf Weiß gut lesbar. */
export const FARBEN = [
  { name: 'Petrol', hex: '#0E6F6E' },
  { name: 'Dunkelblau', hex: '#1E3A5F' },
  { name: 'Bordeaux', hex: '#7A1F3D' },
  { name: 'Terrakotta', hex: '#A34A29' },
  { name: 'Oliv', hex: POM_FARBE },
]

const ADRESSE = /^[a-z0-9äöüß-]+(\.[a-z0-9äöüß-]+)*\.[a-z]{2,}$/
const MAX_BYTES = 5_000_000

/** Womit zusammengeschriebene Adressen oft beginnen, das Längere zuerst: „therapiewelzenegg“ -> „therapie welzenegg“. */
const ANFANG = /^(physiotherapie|ergotherapie|therapiezentrum|therapie|physio|praxis)(?!therap|zentr|gemein|log)(.{4,})$/

/** „https://www.praxis-sonnenhang.at/team“ -> „Praxis Sonnenhang“, „PS“. Ohne Punkt und Endung: null. */
export function praxisAusAdresse(eingabe: string): { name: string; kuerzel: string } | null {
  const adresse = eingabe
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#]/)[0]
  if (!ADRESSE.test(adresse)) return null
  const teile = adresse
    .split('.')[0]
    .split('-')
    .flatMap((t) => ANFANG.exec(t)?.slice(1) ?? t)
    .filter(Boolean)
  if (!teile.length) return null
  return {
    name: teile.map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(' '),
    kuerzel: kuerzelAus(teile.join(' ')),
  }
}

/** Relative Helligkeit nach WCAG, für den Kontrast auf weißem Papier. */
function helligkeit([r, g, b]: number[]): number {
  const linear = (n: number) => {
    const v = n / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

/** Häufigste kräftige Farbe im Logo, so weit abgedunkelt, dass sie auf Weiß gut lesbar ist. */
function farbeAusLogo(bild: HTMLImageElement): string | undefined {
  const flaeche = document.createElement('canvas')
  flaeche.width = flaeche.height = 48
  const stift = flaeche.getContext('2d', { willReadFrequently: true })
  // SVG ohne eigene Größe lässt sich nicht in jedem Browser auslesen: dann eben ohne Farbe.
  if (!stift || !bild.naturalWidth) return undefined
  stift.drawImage(bild, 0, 0, 48, 48)
  const punkte = stift.getImageData(0, 0, 48, 48).data

  const gruppen = new Map<number, { summe: number[]; anzahl: number }>()
  for (let i = 0; i < punkte.length; i += 4) {
    const rgb = [punkte[i], punkte[i + 1], punkte[i + 2]]
    const deckt = punkte[i + 3] >= 160
    const bunt = Math.max(...rgb) - Math.min(...rgb) >= 36
    if (!deckt || !bunt) continue
    const schluessel = ((rgb[0] >> 5) << 6) | ((rgb[1] >> 5) << 3) | (rgb[2] >> 5)
    const gruppe = gruppen.get(schluessel) ?? { summe: [0, 0, 0], anzahl: 0 }
    gruppe.summe = gruppe.summe.map((s, k) => s + rgb[k])
    gruppe.anzahl += 1
    gruppen.set(schluessel, gruppe)
  }

  const haeufigste = [...gruppen.values()].sort((a, b) => b.anzahl - a.anzahl)[0]
  if (!haeufigste) return undefined
  let rgb = haeufigste.summe.map((s) => s / haeufigste.anzahl)
  while (1.05 / (helligkeit(rgb) + 0.05) < 5.4) rgb = rgb.map((n) => n * 0.94)
  return `#${rgb.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`
}

function liesDatei(datei: File): Promise<string> {
  return new Promise((fertig, fehler) => {
    const leser = new FileReader()
    leser.onload = () => fertig(String(leser.result))
    leser.onerror = () => fehler(leser.error)
    leser.readAsDataURL(datei)
  })
}

/** Hochgeladenes Logo für das PDF: verkleinert und als PNG neu gezeichnet. */
export async function logoAlsPng({ bild }: Auftritt): Promise<string | undefined> {
  if (!bild) return undefined
  const logo = new Image()
  logo.src = bild
  await logo.decode()
  // Ein SVG ohne eigene Größe hat hier 0: dann stehen im PDF Name und Anfangsbuchstaben.
  if (!logo.naturalWidth || !logo.naturalHeight) return undefined
  const faktor = Math.min(760 / logo.naturalWidth, 240 / logo.naturalHeight)
  const flaeche = document.createElement('canvas')
  flaeche.width = Math.max(1, Math.round(logo.naturalWidth * faktor))
  flaeche.height = Math.max(1, Math.round(logo.naturalHeight * faktor))
  flaeche.getContext('2d')?.drawImage(logo, 0, 0, flaeche.width, flaeche.height)
  return flaeche.toDataURL('image/png')
}

/**
 * Eingabe der Website-Adresse und Hochladen des Logos. Alles bleibt im Browser, erst beim Schicken des
 * Plans (planPost.ts) geht das Logo für das PDF mit. Gespeichert wird nichts. Aus der Adresse entstehen vorerst nur der Name und ein Zeichen
 * aus den Anfangsbuchstaben, das echte Logo kommt über das Hochladen.
 */
export function useLogo() {
  const [adresse, setAdresse] = useState('')
  const [fehler, setFehler] = useState('')
  const [auftritt, setAuftritt] = useState<Auftritt | null>(null)

  function ausAdresse() {
    const praxis = praxisAusAdresse(adresse)
    if (!praxis) {
      setFehler('Das ist noch keine Website-Adresse. So zum Beispiel: deine-praxis.at')
      return false
    }
    setFehler('')
    // Ein schon hochgeladenes Logo bleibt, nur der Name kommt aus der Adresse.
    setAuftritt((vorher) =>
      vorher?.art === 'bild' ? { ...vorher, ...praxis } : { art: 'zeichen', ...praxis, farbe: FARBEN[0].hex },
    )
    return true
  }

  /** Feld leer gelassen: weiter ohne Namen, ein hochgeladenes Logo bleibt. */
  function ohneAdresse() {
    setFehler('')
    setAuftritt((vorher) => (vorher?.art === 'bild' ? vorher : null))
  }

  async function ausDatei(datei: File | undefined) {
    if (!datei) return
    if (!datei.type.startsWith('image/') || datei.size > MAX_BYTES) {
      setFehler('Bitte ein Bild mit höchstens 5 MB, am besten PNG, JPG oder SVG.')
      return
    }
    try {
      const adresseDesBilds = await liesDatei(datei)
      const bild = new Image()
      bild.src = adresseDesBilds
      await bild.decode()
      const logoFarbe = farbeAusLogo(bild)
      setFehler('')
      setAuftritt((vorher) => ({
        art: 'bild',
        name: vorher?.name ?? praxisAusAdresse(adresse)?.name ?? 'Deine Praxis',
        farbe: logoFarbe ?? vorher?.farbe ?? FARBEN[0].hex,
        bild: adresseDesBilds,
        logoFarbe,
      }))
    } catch {
      setFehler('Dieses Bild lässt sich nicht öffnen. Versuch es mit PNG oder JPG.')
    }
  }

  return {
    adresse,
    fehler,
    auftritt,
    ausAdresse,
    ohneAdresse,
    ausDatei,
    tippe: (text: string) => {
      setAdresse(text)
      setFehler('')
    },
    waehleFarbe: (farbe: string) => setAuftritt((a) => a && { ...a, farbe }),
    verwerfen: () => {
      setAuftritt(null)
      setFehler('')
    },
  }
}

export type LogoZustand = ReturnType<typeof useLogo>
