import { Link } from 'react-router-dom'
import { FilmRahmen } from '../sections/start/Film'
import { Kopfbereich } from '../sections/start/Kopfbereich'
import { Suche } from '../sections/start/Suche'
import { useBaukasten } from '../sections/start/useBaukasten'

/**
 * Kurze Seite nur mit dem Baukasten, als Link fürs Social-Media-Profil, für WhatsApp oder eine Karte
 * (Stefan 25.12.2026). Ohne Menü, damit nur eine Sache zu tun ist.
 */
export default function PlanBauen() {
  const { sucheOffen, sucheSchliessen, ...baukasten } = useBaukasten()
  return (
    <FilmRahmen>
      <header className="seite">
        <div className="kopf auf-farbe">
          <div className="w">
            <Link to="/" className="marke" aria-label="Place of Motion, zur Website">
              <img src="/logos/pom-olive-icon.svg" alt="" />
              <img src="/logos/pom-slate-wortmark.svg" alt="" />
            </Link>
          </div>
        </div>
      </header>
      <main className="seite kurzseite">
        <div className="oben">
          <Kopfbereich {...baukasten} kurz />
        </div>
        {sucheOffen && <Suche plan={baukasten.plan} schliessen={sucheSchliessen} />}
      </main>
      <footer className="seite kurz-fuss">
        <nav className="w" aria-label="Weitere Seiten">
          <Link to="/">Mehr über Place of Motion</Link>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
        </nav>
      </footer>
    </FilmRahmen>
  )
}
