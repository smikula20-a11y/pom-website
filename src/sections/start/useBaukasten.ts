import { useState } from 'react'
import { useLogo } from './logo'
import { usePlan } from './plan'
import { usePlanPost } from './planPost'

/** Alles, was der Baukasten braucht: Logo, Plan, Versand und das Fenster mit allen Übungen. Für die Startseite und /plan. */
export function useBaukasten() {
  const logo = useLogo()
  const plan = usePlan()
  const post = usePlanPost()
  const [sucheOffen, setSucheOffen] = useState(false)

  function sucheOeffnen() {
    // Aus der fertigen Ansicht zurück zum Bauen, sonst hätte das Antippen dort keine Wirkung.
    if (plan.fertig) plan.weiterbauen()
    plan.beginnen()
    setSucheOffen(true)
  }

  function sucheSchliessen() {
    setSucheOffen(false)
    // Von weiter unten geöffnet (Bibliothek): zurück zum Baukasten, wo die Übungen gelandet sind.
    requestAnimationFrame(() => {
      const baukasten = document.getElementById('anfang')
      if (baukasten && baukasten.getBoundingClientRect().bottom < window.innerHeight * 0.4) {
        baukasten.parentElement?.scrollIntoView({ block: 'start' })
      }
    })
  }

  return { logo, plan, post, sucheOffen, sucheOeffnen, sucheSchliessen }
}
