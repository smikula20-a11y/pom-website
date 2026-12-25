import { useState } from 'react'
import { GRENZEN, MAX_UEBUNGEN, dosis, type PlanUebung } from '../../content/plan'
import { uebung, type Uebung } from '../../content/uebungen'

/** Der Plan im Baukasten samt Stoppuhr: Sie startet beim ersten Tippen und endet beim Fertigstellen. */
export function usePlan() {
  const [uebungen, setUebungen] = useState<Uebung[]>(() => [uebung('a218')])
  const [saetze, setSaetze] = useState(3)
  const [wiederholungen, setWiederholungen] = useState(10)
  const [start, setStart] = useState(0)
  const [ende, setEnde] = useState(0)
  const [fertig, setFertig] = useState(false)
  /** Sobald man loslegt, tritt der Baukasten an die Stelle der Überschrift. */
  const [begonnen, setBegonnen] = useState(false)

  const uhrStarten = () => setStart((s) => s || Date.now())
  const zwischen = (wert: number, { min, max }: { min: number; max: number }) => Math.min(max, Math.max(min, wert))

  return {
    uebungen,
    voll: uebungen.length >= MAX_UEBUNGEN,
    enthaelt: (u: Uebung) => uebungen.some((x) => x.id === u.id),
    umschalten: (u: Uebung) => {
      uhrStarten()
      setUebungen((alt) => {
        if (alt.some((x) => x.id === u.id)) return alt.filter((x) => x.id !== u.id)
        return alt.length < MAX_UEBUNGEN ? [...alt, u] : alt
      })
    },
    saetze,
    wiederholungen,
    dosis: dosis({ saetze, wiederholungen }),
    /** Für Ausdruck und QR-Code: Im Baukasten gilt eine Dosierung für alle Übungen. */
    zeilen: uebungen.map((uebung): PlanUebung => ({ uebung, saetze, wiederholungen })),
    aendereSaetze: (um: number) => {
      uhrStarten()
      setSaetze((s) => zwischen(s + um, GRENZEN.saetze))
    },
    aendereWiederholungen: (um: number) => {
      uhrStarten()
      setWiederholungen((w) => zwischen(w + um, GRENZEN.wiederholungen))
    },
    start,
    begonnen,
    beginnen: () => setBegonnen(true),
    vonVorne: () => {
      setBegonnen(false)
      setFertig(false)
    },
    fertig,
    /** Dauer in ganzen Sekunden, 0 wenn nichts angetippt wurde. */
    dauer: start && ende ? sekunden(start, ende) : 0,
    fertigstellen: () => {
      if (!uebungen.length) return
      setEnde(Date.now())
      setFertig(true)
    },
    weiterbauen: () => {
      setFertig(false)
      setStart(0)
      setEnde(0)
    },
  }
}

export type PlanZustand = ReturnType<typeof usePlan>

export function sekunden(von: number, bis: number): number {
  return Math.max(1, Math.round((bis - von) / 1000))
}
