import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useKennung } from '../components/kennung'
import { nav } from '../content/site'

/** Kopfzeile aller Seiten. Auf der Startseite liegt sie über dem hellen Farbverlauf, sonst auf Weiß. */
export function Nav() {
  const [offen, setOffen] = useState(false)
  const kennung = useKennung()
  const { pathname, hash } = useLocation()

  // Menü mit Escape schließen, wie man es von einem Aufklappmenü erwartet.
  useEffect(() => {
    if (!offen) return
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(false)
    }
    window.addEventListener('keydown', taste)
    return () => window.removeEventListener('keydown', taste)
  }, [offen])

  useEffect(() => setOffen(false), [pathname, hash])

  const sprungziele = nav.links.map((l) => (
    <Link key={l.href} to={`/${l.href}`} onClick={() => setOffen(false)}>
      {l.label}
    </Link>
  ))

  return (
    <div className="seite">
      <header className={pathname === '/' ? 'kopf auf-farbe' : 'kopf'}>
        <div className="w">
          <Link className="marke" to="/" aria-label="Place of Motion, zur Startseite">
            <img src="/logos/pom-olive-icon.svg" alt="" />
            <img src="/logos/pom-slate-wortmark.svg" alt="place of motion" />
          </Link>
          <nav className="nav" aria-label="Hauptmenü">
            {sprungziele}
          </nav>
          <a className="anm" href={nav.login.href} target="_blank" rel="noopener noreferrer">
            {nav.login.label}
          </a>
          <a
            className="k k-dunkel"
            href={kennung(nav.cta.href, 'kopfleiste')}
            target="_blank"
            rel="noopener noreferrer"
          >
            {nav.cta.label}
          </a>
          <button
            type="button"
            className="burger"
            aria-label={offen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={offen}
            aria-controls="menue-handy"
            onClick={() => setOffen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={offen ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
        </div>
        <nav className="klappe" id="menue-handy" aria-label="Menü am Handy" hidden={!offen}>
          {sprungziele}
          <a href={nav.login.href} target="_blank" rel="noopener noreferrer">
            {nav.login.label}
          </a>
        </nav>
      </header>
    </div>
  )
}
