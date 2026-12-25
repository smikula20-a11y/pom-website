/**
 * Der Plan aus dem Baukasten als Daten, ohne React: Die Website und der Mailversand (api/plan-mail.ts)
 * lesen ihn mit demselben Code. Deshalb hier nur Importe mit Dateiendung, die braucht Vercel für api/.
 *
 * Ein Plan passt ganz in eine Adresse, hinter das #:
 *
 *   https://placeofmotion.com/dein-plan#p=a218-3-10.a86-3-12&n=Praxis+Sonnenhang&f=0e6f6e
 *
 * p = Übungen mit Sätzen und Wiederholungen, n = Name der Praxis, f = ihre Farbe. So öffnet der
 * QR-Code den eigenen Plan am Handy, ohne dass etwas gespeichert wird: Was hinter dem # steht,
 * schickt kein Browser an einen Server. Ein hochgeladenes Logo passt nicht in einen QR-Code,
 * deshalb stehen am Handy Name und Anfangsbuchstaben.
 */
import { uebungen, type Uebung } from './uebungen.ts'

/** Logo, Name und Farbe der Praxis auf dem Plan. */
export interface Auftritt {
  /** leer = Platz fürs Logo, beispiel = erfundene Praxis, zeichen = Anfangsbuchstaben, bild = eigenes Logo. */
  art: 'leer' | 'beispiel' | 'zeichen' | 'bild'
  name: string
  farbe: string
  kuerzel?: string
  bild?: string
  /** Farbe aus dem hochgeladenen Logo, steht vorne in der Farbauswahl. */
  logoFarbe?: string
}

export interface PlanUebung {
  uebung: Uebung
  saetze: number
  wiederholungen: number
}

export interface Plan {
  uebungen: PlanUebung[]
  /** null = ohne Logo, wie im Tarif BASIC. */
  auftritt: Auftritt | null
}

/** Seite, auf der sich ein Plan öffnet. */
export const PLAN_PFAD = '/dein-plan'

/** Grenze von BASIC (App.tsx PERMISSIONS, maxLessons). */
export const MAX_UEBUNGEN = 5
export const GRENZEN = { saetze: { min: 1, max: 6 }, wiederholungen: { min: 1, max: 30 } } as const

export const POM_FARBE = '#5F7524'

type Dosierung = Pick<PlanUebung, 'saetze' | 'wiederholungen'>

export function dosis({ saetze, wiederholungen }: Dosierung): string {
  return `${saetze} ${saetze === 1 ? 'Satz' : 'Sätze'}, ${wiederholungen} Wdh.`
}

/** Für Patient:innen ohne Abkürzung. */
export function dosisAusgeschrieben({ saetze, wiederholungen }: Dosierung): string {
  const wdh = wiederholungen === 1 ? 'Wiederholung' : 'Wiederholungen'
  return `${saetze} ${saetze === 1 ? 'Satz' : 'Sätze'}, ${wiederholungen} ${wdh}`
}

export function anzahlUebungen(n: number): string {
  return n === 1 ? '1 Übung' : `${n} Übungen`
}

/** „Praxis Sonnenhang“ -> „PS“. */
export function kuerzelAus(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((wort) => wort.charAt(0).toUpperCase())
    .join('')
}

/** Der Teil hinter dem #. */
export function planAlsAngaben({ uebungen: plan, auftritt }: Plan): string {
  const angaben = new URLSearchParams({
    p: plan.map((z) => `${z.uebung.id}-${z.saetze}-${z.wiederholungen}`).join('.'),
  })
  if (auftritt && auftritt.art !== 'leer') {
    angaben.set('n', auftritt.name)
    angaben.set('f', auftritt.farbe.slice(1))
  }
  return angaben.toString()
}

/** Mehr als 63 Zeichen hat der Teil einer Website-Adresse vor der Endung nie. */
const NAME = /^[\p{L}\p{N} ]{1,63}$/u
const FARBE = /^[0-9a-f]{6}$/i

/** Liest den Teil hinter dem #. Unbekanntes fällt weg, denn die Adresse kann jeder ändern. Ohne Plan: null. */
export function planAusAngaben(text: string): Plan | null {
  const angaben = new URLSearchParams(text.replace(/^#/, ''))
  const plan: PlanUebung[] = []
  for (const teil of (angaben.get('p') ?? '').split('.').slice(0, MAX_UEBUNGEN)) {
    const [id, saetze, wiederholungen] = teil.split('-')
    const uebung = uebungen.find((u) => u.id === id)
    if (!uebung || plan.some((z) => z.uebung === uebung)) continue
    plan.push({
      uebung,
      saetze: imRahmen(saetze, GRENZEN.saetze, 3),
      wiederholungen: imRahmen(wiederholungen, GRENZEN.wiederholungen, 10),
    })
  }
  if (!plan.length) return null

  const name = angaben.get('n')?.trim() ?? ''
  const farbe = angaben.get('f') ?? ''
  if (!NAME.test(name)) return { uebungen: plan, auftritt: null }
  return {
    uebungen: plan,
    auftritt: {
      art: 'zeichen',
      name,
      kuerzel: kuerzelAus(name),
      farbe: FARBE.test(farbe) ? `#${farbe}` : POM_FARBE,
    },
  }
}

function imRahmen(text: string | undefined, { min, max }: { min: number; max: number }, sonst: number): number {
  const zahl = Number(text)
  return Number.isInteger(zahl) && zahl >= min && zahl <= max ? zahl : sonst
}
