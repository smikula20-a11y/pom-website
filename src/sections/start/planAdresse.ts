/**
 * Der Plan aus dem Baukasten steckt ganz in seiner Adresse, hinter dem #:
 *
 *   https://placeofmotion.com/dein-plan#p=a218-3-10.a86-3-12&n=Praxis+Sonnenhang&f=0e6f6e
 *
 * p = Übungen mit Sätzen und Wiederholungen, n = Name der Praxis, f = ihre Farbe.
 * So öffnet der QR-Code den eigenen Plan am Handy, ohne dass etwas gespeichert wird: Was hinter
 * dem # steht, schickt kein Browser an einen Server. Ein hochgeladenes Logo passt nicht in einen
 * QR-Code, deshalb stehen am Handy Name und Anfangsbuchstaben.
 */
import { useSyncExternalStore } from 'react'
import { SITE_URL } from '../../content/seo'
import { uebungen } from '../../content/uebungen'
import { BEISPIEL_PRAXIS, kuerzelAus, type Auftritt } from './logo'
import { GRENZEN, MAX_UEBUNGEN, type PlanUebung } from './plan'

export const PLAN_PFAD = '/dein-plan'

/** Anfang aller Planadressen: im Browser die gerade geöffnete Website (auch eine Vorschau), beim Bauen die echte. */
function useWebsite(): string {
  return useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => SITE_URL,
  )
}

/** Adresse eines Plans. Der Beispielplan der Praxis Ahornblick braucht nichts hinter dem #. */
export function usePlanAdresse(plan: PlanUebung[], auftritt: Auftritt): string {
  const seite = useWebsite() + PLAN_PFAD
  if (auftritt.art === 'beispiel') return seite
  const angaben = new URLSearchParams({
    p: plan.map((z) => `${z.uebung.id}-${z.saetze}-${z.wiederholungen}`).join('.'),
  })
  if (auftritt.art !== 'leer') {
    angaben.set('n', auftritt.name)
    angaben.set('f', auftritt.farbe.slice(1))
  }
  return `${seite}#${angaben}`
}

export interface GelesenerPlan {
  uebungen: PlanUebung[]
  /** null = ohne Logo, wie im Tarif BASIC. */
  auftritt: Auftritt | null
}

/** Mehr als 63 Zeichen hat der Teil einer Website-Adresse vor der Endung nie. */
const NAME = /^[\p{L}\p{N} ]{1,63}$/u
const FARBE = /^[0-9a-f]{6}$/i

/** Liest den Plan aus dem Teil ab dem #. Unbekanntes fällt weg, denn die Adresse kann jeder ändern. Ohne Plan: null. */
export function planAusAdresse(raute: string): GelesenerPlan | null {
  const angaben = new URLSearchParams(raute.replace(/^#/, ''))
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
      farbe: FARBE.test(farbe) ? `#${farbe}` : BEISPIEL_PRAXIS.farbe,
    },
  }
}

function imRahmen(text: string | undefined, { min, max }: { min: number; max: number }, sonst: number): number {
  const zahl = Number(text)
  return Number.isInteger(zahl) && zahl >= min && zahl <= max ? zahl : sonst
}
