import { useEffect, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { cta } from '../content/site'
import { ausschnitt, type Uebung } from '../content/uebungen'
import { AnhaltenKnopf, Film, FilmRahmen } from '../sections/start/Film'
import { KnopfLink } from '../sections/start/Knoepfe'
import { BEISPIEL_PRAXIS, type Auftritt } from '../sections/start/logo'
import { Ahornblatt, Buchstabenzeichen, EndBild, MUSTERPLAN, praxisFarbe } from '../sections/start/Muster'
import { anzahlUebungen, dosisAusgeschrieben, type PlanUebung } from '../sections/start/plan'
import { planAusAdresse, type GelesenerPlan } from '../sections/start/planAdresse'
import { AufPfeil } from '../sections/start/Zeichen'

const BEISPIELPLAN: GelesenerPlan = { uebungen: MUSTERPLAN, auftritt: BEISPIEL_PRAXIS }

function beiNeuerAdresse(neu: () => void) {
  window.addEventListener('hashchange', neu)
  return () => window.removeEventListener('hashchange', neu)
}

/**
 * Der Plan hinter dem QR-Code der Startseite, im Look der Patientenansicht der App (QRPlanView.tsx).
 * Alles steht in der Adresse (sections/start/planAdresse.ts). Ohne Plan in der Adresse: Beispielplan.
 * Stefan 25.12.2026: Der Code soll direkt den selbst zusammengestellten Plan zeigen.
 */
export default function DeinPlan() {
  // Beim Bauen ist der Teil hinter dem # unbekannt: Dann steht nur der leere Kopf da, nie ein fremder Plan.
  const raute = useSyncExternalStore(
    beiNeuerAdresse,
    () => window.location.hash,
    () => null,
  )
  return (
    <FilmRahmen>
      <main className="seite dp">
        <div className="dp-s">{raute === null ? <header className="dp-k" /> : <Plan key={raute} raute={raute} />}</div>
      </main>
    </FilmRahmen>
  )
}

function Plan({ raute }: { raute: string }) {
  const [eigener] = useState(() => planAusAdresse(raute))
  const { uebungen, auftritt } = eigener ?? BEISPIELPLAN
  const [offen, setOffen] = useState<string | null>(uebungen[0].uebung.id)
  const texte = useUebungstexte()

  return (
    <div style={auftritt ? praxisFarbe(auftritt.farbe) : undefined}>
      <header className="dp-k">
        {auftritt ? (
          <Praxis auftritt={auftritt} />
        ) : (
          <img className="dp-pom" src="/logos/pom-app-logo-white-text.svg" alt="Place of Motion" />
        )}
        <h1>Dein Übungsplan</h1>
        <p>{anzahlUebungen(uebungen.length)}</p>
      </header>
      <ol className="dp-l">
        {uebungen.map((z, i) => (
          <Karte
            key={z.uebung.id}
            nr={i + 1}
            zeile={z}
            text={texte?.[z.uebung.id]}
            offen={offen === z.uebung.id}
            umschalten={() => setOffen((alt) => (alt === z.uebung.id ? null : z.uebung.id))}
          />
        ))}
      </ol>
      <Schluss eigener={eigener !== null} />
    </div>
  )
}

/** Die Beschreibungen kommen erst nach, damit Kopf und Video sofort da sind. */
function useUebungstexte() {
  const [texte, setTexte] = useState<Record<string, string>>()
  useEffect(() => {
    // Ohne Netz bleibt der Plan ohne Beschreibung, alles andere funktioniert.
    import('../content/uebungstexte').then((m) => setTexte(m.UEBUNGSTEXTE)).catch(() => {})
  }, [])
  return texte
}

function Praxis({ auftritt }: { auftritt: Auftritt }) {
  return (
    <div className="dp-m">
      <i>{auftritt.art === 'beispiel' ? <Ahornblatt /> : <Buchstabenzeichen auftritt={auftritt} />}</i>
      <b>{auftritt.name}</b>
    </div>
  )
}

function Karte({
  nr,
  zeile,
  text,
  offen,
  umschalten,
}: {
  nr: number
  zeile: PlanUebung
  text?: string
  offen: boolean
  umschalten: () => void
}) {
  const { uebung } = zeile
  const dosierung = dosisAusgeschrieben(zeile)
  return (
    <li className={offen ? 'dp-u offen' : 'dp-u'}>
      <h2>
        <button type="button" aria-expanded={offen} onClick={umschalten}>
          <i>{nr}</i>
          <EndBild uebung={uebung} />
          <span>
            {uebung.name}
            {uebung.ki && <em>Mit KI erzeugt</em>}
            {!offen && <small>{dosierung}</small>}
          </span>
          <AufPfeil />
        </button>
      </h2>
      {offen && (
        <div className="dp-i">
          <Video uebung={uebung} />
          <div className="dp-d">
            <b>Dosierung</b>
            {dosierung}
          </div>
          {text && <p>{text}</p>}
        </div>
      )}
    </li>
  )
}

/** Kurzvideo in Schleife. Wo es auf der Website keines gibt, stehen Start und Ende als Bild da. */
function Video({ uebung }: { uebung: Uebung }) {
  return (
    <figure>
      <div className="dp-v" style={ausschnitt(uebung, 'beide')}>
        {uebung.film && (
          <>
            <Film src={uebung.film} beschreibung={`Übungsvideo ${uebung.name}`} />
            <AnhaltenKnopf />
          </>
        )}
      </div>
      {!uebung.film && <figcaption>Start und Ende der Übung. In der App läuft hier das Video.</figcaption>}
    </figure>
  )
}

function Schluss({ eigener }: { eigener: boolean }) {
  return (
    <aside className="dp-e">
      <b>{eigener ? 'Diesen Plan hast du auf placeofmotion.com zusammengestellt.' : 'Das ist ein Beispielplan.'}</b>
      <p>So öffnet er sich auch bei deinen Patient:innen: Code scannen, Video ansehen. Ohne App, ohne Konto.</p>
      {eigener ? (
        <>
          <KnopfLink href={cta.primary.href} stelle="probeplan" art="dunkel">
            {cta.primary.label}
          </KnopfLink>
          <KnopfLink href={cta.secondary.href} stelle="probeplan" art="rand">
            {cta.secondary.label}
          </KnopfLink>
        </>
      ) : (
        <Link className="k k-dunkel" to="/#probieren">
          Eigenen Plan zusammenstellen
        </Link>
      )}
      <nav aria-label="Weitere Seiten">
        <Link to="/">Startseite</Link>
        <Link to="/impressum">Impressum</Link>
        <Link to="/datenschutz">Datenschutz</Link>
      </nav>
    </aside>
  )
}
