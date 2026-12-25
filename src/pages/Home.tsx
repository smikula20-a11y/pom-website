import { AllesInEinemPlan } from '../sections/start/AllesInEinemPlan'
import { Bibliothek } from '../sections/start/Bibliothek'
import { FilmRahmen } from '../sections/start/Film'
import { Fragen } from '../sections/start/Fragen'
import { FuerWen } from '../sections/start/FuerWen'
import { Kopfbereich } from '../sections/start/Kopfbereich'
import { Planassistent } from '../sections/start/Planassistent'
import { Preise } from '../sections/start/Preise'
import { Schluss } from '../sections/start/Schluss'
import { Schritte } from '../sections/start/Schritte'
import { Suche } from '../sections/start/Suche'
import { Umsatz } from '../sections/start/Umsatz'
import { useBaukasten } from '../sections/start/useBaukasten'
import { ZehnMinuten } from '../sections/start/ZehnMinuten'

/** Startseite (Entwurf von Stefan abgenommen 25.12.2026). Stile in src/start.css. */
export default function Home() {
  const { logo, plan, post, sucheOffen, sucheOeffnen, sucheSchliessen } = useBaukasten()

  return (
    <FilmRahmen>
      <main className="seite">
        <div className="oben">
          <Kopfbereich logo={logo} plan={plan} post={post} />
        </div>
        <Schritte />
        <ZehnMinuten />
        <Bibliothek sucheOeffnen={sucheOeffnen} />
        <AllesInEinemPlan />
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
