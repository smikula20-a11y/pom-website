import { useState } from 'react'
import { Baukasten } from '../sections/start/Baukasten'
import { Bibliothek } from '../sections/start/Bibliothek'
import { FilmRahmen } from '../sections/start/Film'
import { Fragen } from '../sections/start/Fragen'
import { FuerWen } from '../sections/start/FuerWen'
import { Kopfbereich } from '../sections/start/Kopfbereich'
import { useLogo } from '../sections/start/logo'
import { usePlan } from '../sections/start/plan'
import { Planassistent } from '../sections/start/Planassistent'
import { Preise } from '../sections/start/Preise'
import { Schluss } from '../sections/start/Schluss'
import { Schritte } from '../sections/start/Schritte'
import { Suche } from '../sections/start/Suche'
import { Umsatz } from '../sections/start/Umsatz'
import { ZehnMinuten } from '../sections/start/ZehnMinuten'

/** Startseite (Entwurf von Stefan abgenommen 25.12.2026). Stile in src/start.css. */
export default function Home() {
  // Logo und Plan gelten für mehrere Abschnitte: oben eingegeben, im Baukasten weiterverwendet.
  const logo = useLogo()
  const plan = usePlan()
  const [sucheOffen, setSucheOffen] = useState(false)

  function sucheOeffnen() {
    // Aus der fertigen Ansicht zurück zum Bauen, sonst hätte das Antippen dort keine Wirkung.
    if (plan.fertig) plan.weiterbauen()
    setSucheOffen(true)
  }

  function sucheSchliessen() {
    setSucheOffen(false)
    // Danach soll der Plan zu sehen sein, in dem die Übungen gelandet sind.
    requestAnimationFrame(() => {
      const handy = document.getElementById('plan-am-handy')
      if (!handy) return
      const { top, bottom } = handy.getBoundingClientRect()
      if (top > window.innerHeight * 0.7 || bottom < 120) handy.scrollIntoView({ block: 'center' })
    })
  }

  return (
    <FilmRahmen>
      <main className="seite">
        <div className="oben">
          <Kopfbereich logo={logo} />
        </div>
        <Schritte />
        <Baukasten plan={plan} logo={logo} sucheOeffnen={sucheOeffnen} />
        <ZehnMinuten />
        <Bibliothek sucheOeffnen={sucheOeffnen} />
        <Planassistent />
        <Umsatz />
        <Preise />
        <FuerWen />
        <Fragen />
        <Schluss />
        {sucheOffen && <Suche plan={plan} schliessen={sucheSchliessen} />}
      </main>
    </FilmRahmen>
  )
}
