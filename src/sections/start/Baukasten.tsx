import { useEffect, useRef, useState } from 'react'
import { REGIONEN, UEBUNGEN_GEFILMT, UEBUNGEN_GESAMT, auswahl } from '../../content/uebungen'
import { FertigerPlan } from './FertigerPlan'
import { FARBEN, OHNE_LOGO, type LogoZustand } from './logo'
import { LogoFeld, LogoHochladen } from './LogoFeld'
import { Buchstabenzeichen, EndBild } from './Muster'
import { MAX_UEBUNGEN, sekunden, type PlanZustand } from './plan'
import { Auswahlreihe, UebungsKarten } from './UebungsKarten'
import { Kreuz, Lupe } from './Zeichen'

/** Regionen im Baukasten. Nacken und Ellbogen fehlen, dort gäbe es unter den 24 zu wenig Übungen. */
const FILTER = [
  { wert: '', name: 'Alle' },
  ...['Rücken', 'Schulter', 'Hand', 'Rumpf', 'Hüfte', 'Knie', 'Fuß'].map((name) => ({
    wert: String(REGIONEN.findIndex((r) => r === name)),
    name,
  })),
]

function Zaehler({
  name,
  weniger,
  mehr,
  wert,
  aendere,
}: {
  name: string
  weniger: string
  mehr: string
  wert: number
  aendere: (um: number) => void
}) {
  return (
    <div className="step">
      <span>{name}</span>
      <button type="button" aria-label={weniger} onClick={() => aendere(-1)}>
        -
      </button>
      <output>{wert}</output>
      <button type="button" aria-label={mehr} onClick={() => aendere(1)}>
        +
      </button>
    </div>
  )
}

/** Läuft ab dem ersten Tippen mit. Eigene Komponente, damit nur sie jede halbe Sekunde neu zeichnet. */
function Stoppuhr({ start }: { start: number }) {
  const [jetzt, setJetzt] = useState(0)
  useEffect(() => {
    if (!start) return
    setJetzt(Date.now())
    const uhr = setInterval(() => setJetzt(Date.now()), 500)
    return () => clearInterval(uhr)
  }, [start])
  return <b>{start ? sekunden(start, jetzt) : 0} s</b>
}

function LogoWahl({ logo }: { logo: LogoZustand }) {
  const auftritt = logo.auftritt
  if (!auftritt) {
    return <LogoFeld logo={logo} knopf="dunkel" frage="Mit deinem Logo? Wie lautet deine Website?" />
  }
  const farben = auftritt.logoFarbe ? [{ name: 'Farbe aus deinem Logo', hex: auftritt.logoFarbe }, ...FARBEN] : FARBEN
  return (
    <div className="look-d">
      <div>
        <p className="look-t">
          {auftritt.art === 'bild' ? 'Dein Plan trägt jetzt dein Logo.' : 'Dein Plan trägt jetzt deinen Namen.'}
        </p>
        <p className="look-h">Handy: dein Logo und dein Name. Ausdruck: dazu deine Farbe.</p>
      </div>
      <div className="look-w">
        <span className="farben" role="group" aria-label="Farbe für den Ausdruck">
          {farben.map((f) => (
            <button
              key={f.name}
              type="button"
              className={f.hex === auftritt.farbe ? 'an' : undefined}
              aria-label={f.name}
              aria-pressed={f.hex === auftritt.farbe}
              onClick={() => logo.waehleFarbe(f.hex)}
            >
              <i style={{ background: f.hex }} />
            </button>
          ))}
        </span>
        <LogoHochladen logo={logo} text={auftritt.art === 'bild' ? 'Anderes Logo hochladen' : 'Dein Logo hochladen'} />
        <button type="button" className="weg-l" onClick={logo.verwerfen}>
          Andere Adresse
        </button>
      </div>
    </div>
  )
}

/** Das Handy rechts neben den Karten: der Plan, wie ihn die Patient:in sieht. */
function PlanAmHandy({ plan, logo }: { plan: PlanZustand; logo: LogoZustand }) {
  const auftritt = logo.auftritt ?? OHNE_LOGO
  const freiePlaetze = plan.voll ? 0 : Math.max(1, MAX_UEBUNGEN - 1 - plan.uebungen.length)
  return (
    <div className="rechts" id="plan-am-handy">
      <div className="handy">
        <div className="schirm">
          <div className="schirm-k">
            <div className="p-m">
              {auftritt.art === 'leer' && <i className="p-leer">Dein Logo</i>}
              {auftritt.art === 'zeichen' && (
                <i className="p-lo">
                  <Buchstabenzeichen auftritt={auftritt} />
                </i>
              )}
              {auftritt.art === 'bild' && (
                <i className="p-lo">
                  <img src={auftritt.bild} alt="Dein Logo" />
                </i>
              )}
              <small>{auftritt.name}</small>
            </div>
            <b>Dein Übungsplan</b>
          </div>
          <div className="liste">
            {plan.uebungen.map((u) => (
              <div className="zeile" key={u.id}>
                <EndBild uebung={u} />
                <div>
                  <b>{u.name}</b>
                  <span>{plan.dosis}</span>
                </div>
                <button type="button" aria-label={`${u.name} entfernen`} onClick={() => plan.umschalten(u)}>
                  <Kreuz />
                </button>
              </div>
            ))}
            {Array.from({ length: freiePlaetze }, (_, i) => (
              <div className={i ? 'leer still' : 'leer'} key={i}>
                {i === 0 &&
                  (plan.uebungen.length ? 'Nächste Übung antippen' : 'Tipp eine Übung an, sie landet hier.')}
              </div>
            ))}
          </div>
          <div className="unten">
            <div className="uhr">
              <span>
                {plan.voll
                  ? `${MAX_UEBUNGEN} Übungen, mehr mit PRO`
                  : plan.start
                    ? 'Die Uhr läuft'
                    : 'Die Uhr startet beim ersten Tipp'}
              </span>
              <Stoppuhr start={plan.start} />
            </div>
            <button type="button" className="k k-oliv" onClick={plan.fertigstellen}>
              Plan fertigstellen
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Plan selbst zusammenstellen, ohne Anmeldung. */
export function Baukasten({
  plan,
  logo,
  sucheOeffnen,
}: {
  plan: PlanZustand
  logo: LogoZustand
  sucheOeffnen: () => void
}) {
  const [region, setRegion] = useState('')
  const [logoGewuenscht, setLogoGewuenscht] = useState(false)
  const abschnitt = useRef<HTMLElement>(null)
  const logoBereich = useRef<HTMLDivElement>(null)
  const karten = auswahl.filter((u) => u.regionen.includes(region)).slice(0, 12)

  // Wechselt die Ansicht, beginnt man oben statt mitten im neuen Inhalt.
  useEffect(() => {
    if (logoGewuenscht) {
      setLogoGewuenscht(false)
      logoBereich.current?.scrollIntoView({ block: 'center' })
      logoBereich.current?.querySelector('input')?.focus({ preventScroll: true })
    } else if (abschnitt.current && abschnitt.current.getBoundingClientRect().top < -40) {
      abschnitt.current.scrollIntoView({ block: 'start' })
    }
    // Nur beim Wechsel zwischen Bauen und Fertig, nicht beim Zurücksetzen des Wunsches.
  }, [plan.fertig])

  return (
    <div className="w">
      <section className="bau-r" id="probieren" ref={abschnitt} aria-label="Plan zum Ausprobieren">
        {plan.fertig ? (
          <FertigerPlan
            plan={plan}
            auftritt={logo.auftritt}
            mitLogo={() => {
              setLogoGewuenscht(true)
              plan.weiterbauen()
            }}
          />
        ) : (
          <div className="bau">
            <div className="bau-o">
              <h2>Bau dir gleich hier einen Plan. Ohne Anmeldung.</h2>
              <p className="bau-p">Tipp auf ein Bild, dann läuft das Video. Mit dem Plus kommt die Übung in den Plan.</p>
              <Auswahlreihe beschriftung="Übungen filtern" werte={FILTER} gewaehlt={region} waehle={setRegion} />
              <UebungsKarten key={region} uebungen={karten} plan={plan} />
              <button type="button" className="alle" onClick={sucheOeffnen}>
                <Lupe />
                <span>
                  <b>Alle {UEBUNGEN_GESAMT} Übungen ansehen</b>
                  <small>Mit Suche und Filter, ohne Anmeldung</small>
                </span>
              </button>
              <p className="ki-s">
                <span className="ki">KI</span> heißt: Dieses Video ist mit KI erstellt. {UEBUNGEN_GEFILMT} der{' '}
                {UEBUNGEN_GESAMT} Übungen haben wir selbst gefilmt.
              </p>
            </div>
            <div className="bau-n">
              <div className="dosis">
                <Zaehler
                  name="Sätze"
                  weniger="Ein Satz weniger"
                  mehr="Ein Satz mehr"
                  wert={plan.saetze}
                  aendere={plan.aendereSaetze}
                />
                <Zaehler
                  name="Wiederholungen"
                  weniger="Weniger Wiederholungen"
                  mehr="Mehr Wiederholungen"
                  wert={plan.wiederholungen}
                  aendere={plan.aendereWiederholungen}
                />
              </div>
              <div className="look" ref={logoBereich}>
                <LogoWahl logo={logo} />
              </div>
            </div>
            <PlanAmHandy plan={plan} logo={logo} />
          </div>
        )}
        <p className="ehrlich">
          Vereinfachte Vorschau der App. In BASIC passen bis zu {MAX_UEBUNGEN} Übungen in einen Plan. Dein Logo und deine
          Farbe gehören zu PRO.
        </p>
      </section>
    </div>
  )
}
