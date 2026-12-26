import { useSyncExternalStore } from 'react'
import { PLAN_PFAD, planAlsAngaben, type Auftritt, type PlanUebung } from '../../content/plan'
import { SITE_URL } from '../../content/seo'

/** Anfang aller Planadressen: im Browser die gerade geöffnete Website (auch eine Vorschau), beim Bauen die echte. */
function useWebsite(): string {
  return useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => SITE_URL,
  )
}

/** Adresse eines Plans. Der Beispielplan der Praxis Ahornblick braucht nichts hinter dem #. */
export function usePlanAdresse(uebungen: PlanUebung[], auftritt: Auftritt): string {
  const seite = useWebsite() + PLAN_PFAD
  return auftritt.art === 'beispiel' ? seite : `${seite}#${planAlsAngaben({ uebungen, auftritt })}`
}
