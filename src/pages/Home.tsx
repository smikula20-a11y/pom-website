import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AllesInEinemPlan } from '../sections/start/AllesInEinemPlan'
import { FilmRahmen } from '../sections/start/Film'
import { Fragen } from '../sections/start/Fragen'
import { FuerWen } from '../sections/start/FuerWen'
import { Kopfbereich } from '../sections/start/Kopfbereich'
import { Planassistent } from '../sections/start/Planassistent'
import { Preise } from '../sections/start/Preise'
import { Schluss } from '../sections/start/Schluss'
import { Schritte } from '../sections/start/Schritte'
import { Umsatz } from '../sections/start/Umsatz'
import { useBaukasten } from '../sections/start/useBaukasten'
import { ZehnMinuten } from '../sections/start/ZehnMinuten'

/** Startseite (Entwurf von Stefan abgenommen 25.12.2026). Stile in src/start.css. */
export default function Home() {
  const { logo, plan, post, uebungenZeigen } = useBaukasten('Startseite')
  const { hash, key } = useLocation()

  // „Übungen“ im Menü und der Link bei Schritt 1 öffnen den Baukasten. key: auch beim zweiten Antippen.
  useEffect(() => {
    if (hash === '#uebungen') uebungenZeigen()
  }, [hash, key])

  return (
    <FilmRahmen>
      <main className="seite">
        <div className="oben">
          <Kopfbereich logo={logo} plan={plan} post={post} />
        </div>
        <Schritte />
        <ZehnMinuten />
        <AllesInEinemPlan />
        <Planassistent auftritt={logo.auftritt ?? undefined} />
        <Umsatz />
        <Preise />
        <FuerWen />
        <Fragen />
        <Schluss />
      </main>
    </FilmRahmen>
  )
}
