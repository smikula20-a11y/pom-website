import type { Zaehlseite } from '../../content/zaehlung'
import { useLogo } from './logo'
import { usePlan } from './plan'
import { usePlanPost } from './planPost'
import { useZaehlung } from './zaehlung'

/** Alles, was der Baukasten braucht: Logo, Plan und Versand. Für die Startseite und /plan. */
export function useBaukasten(seite: Zaehlseite) {
  const logo = useLogo()
  const plan = usePlan()
  const post = usePlanPost()
  useZaehlung(seite, { begonnen: plan.begonnen, fertig: plan.fertig, mail: post.frei })

  /** Von weiter unten auf der Seite direkt zu den Übungen im Baukasten. */
  function uebungenZeigen() {
    if (plan.fertig) plan.weiterbauen()
    plan.beginnen()
    document.getElementById('anfang')?.parentElement?.scrollIntoView({ block: 'start' })
  }

  return { logo, plan, post, uebungenZeigen }
}
