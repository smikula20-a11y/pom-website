import { useEffect, useState } from 'react'
import { MAX_UEBUNGEN, anzahlUebungen, type Auftritt } from '../../content/plan'
import { REGIONEN, UEBUNGEN_GESAMT, auswahl } from '../../content/uebungen'
import { OHNE_LOGO, type LogoZustand } from './logo'
import { LogoWahl } from './LogoWahl'
import { MitnehmenKnoepfe } from './MitnehmenKnoepfe'
import { Blatt, EndBild, Handy, HandyKopf, praxisFarbe } from './Muster'
import { sekunden, type PlanZustand } from './plan'
import type { PlanPost } from './planPost'
import { PlanSchicken } from './PlanSchicken'
import { Auswahlreihe, UebungsKarten } from './UebungsKarten'
import { HakenRund, Kreuz, Lupe } from './Zeichen'

/** Regionen zum Filtern. Nacken und Ellbogen fehlen, dort gäbe es unter den 24 zu wenig Übungen. */
const FILTER = [
  { wert: '', name: 'Alle' },
  ...['Rücken', 'Schulter', 'Hand', 'Rumpf', 'Hüfte', 'Knie', 'Fuß'].map((name) => ({
    wert: String(REGIONEN.findIndex((r) => r === name)),
    name,
  })),
]

function Zaehler({
  name,
  kurz,
  weniger,
  mehr,
  wert,
  aendere,
}: {
  name: string
  kurz: string
  weniger: string
  mehr: string
  wert: number
  aendere: (um: number) => void
}) {
  return (
    <div className="step">
      <span>
        <span className="lang">{name}</span>
        <span className="kurz" aria-hidden="true">
          {kurz}
        </span>
      </span>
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
function Stoppuhr({ start, voll }: { start: number; voll: boolean }) {
  const [jetzt, setJetzt] = useState(0)
  useEffect(() => {
    if (!start) return
    setJetzt(Date.now())
    const uhr = setInterval(() => setJetzt(Date.now()), 500)
    return () => clearInterval(uhr)
  }, [start])
  return (
    <p className="wb-uhr">
      {voll
        ? `${MAX_UEBUNGEN} Übungen, mehr mit PRO`
        : start
          ? 'Die Uhr läuft'
          : 'Startet beim ersten Tipp'}
      <b>{start ? sekunden(start, jetzt) : 0} s</b>
    </p>
  )
}

/** Wo man gerade ist: Logo, Übungen, Mitnehmen. */
function Weg({ schritt, mitLogo, zurueckZumLogo }: { schritt: 2 | 3; mitLogo: boolean; zurueckZumLogo: () => void }) {
  return (
    <ol className="wb-weg" aria-label="Schritte">
      <li className={mitLogo ? 'war' : undefined}>
        <button type="button" onClick={zurueckZumLogo}>
          <i>{mitLogo ? <HakenRund /> : '1'}</i>
          Logo
        </button>
      </li>
      <li className={schritt === 2 ? 'ist' : 'war'} aria-current={schritt === 2 ? 'step' : undefined}>
        <i>{schritt === 2 ? '2' : <HakenRund />}</i>
        Übungen
      </li>
      <li className={schritt === 3 ? 'ist' : undefined} aria-current={schritt === 3 ? 'step' : undefined}>
        <i>3</i>
        Mitnehmen
      </li>
    </ol>
  )
}

/** Blatt und Handy mit dem eigenen Plan. Steht bei allen Schritten an derselben Stelle. */
function PlanBuehne({
  plan,
  auftritt,
  mitCode,
  baut,
}: {
  plan: PlanZustand
  auftritt: Auftritt
  mitCode: boolean
  baut: boolean
}) {
  const frei = baut && !plan.voll
  return (
    <div className="buehne" style={praxisFarbe(auftritt.farbe)}>
      <div className="b-in">
        <div className="b-blatt">
          <Blatt
            auftritt={auftritt}
            zeilen={plan.zeilen}
            mitCode={mitCode}
            freierPlatz={frei ? 'Hier landet die nächste Übung' : undefined}
          />
        </div>
        <div className="b-tel">
          <Handy>
            <HandyKopf auftritt={auftritt} anzahl={anzahlUebungen(plan.uebungen.length)} />
            {plan.uebungen.map((u) => (
              <div className="tel-u zu" key={u.id}>
                <b>
                  <EndBild uebung={u} />
                  <span>{u.name}</span>
                  {baut && (
                    <button type="button" aria-label={`${u.name} entfernen`} onClick={() => plan.umschalten(u)}>
                      <Kreuz />
                    </button>
                  )}
                </b>
              </div>
            ))}
          </Handy>
        </div>
      </div>
    </div>
  )
}

/** Schritt 2: Übungen antippen. */
function Bauen({ plan, sucheOeffnen }: { plan: PlanZustand; sucheOeffnen: () => void }) {
  const [region, setRegion] = useState('')
  const karten = auswahl.filter((u) => u.regionen.includes(region)).slice(0, 12)
  return (
    <>
      <h1 className="wb-h">Tipp an, was in den Plan soll.</h1>
      <button type="button" className="wb-suche" onClick={sucheOeffnen}>
        <Lupe />
        <span>Alle {UEBUNGEN_GESAMT} Übungen durchsuchen</span>
      </button>
      <Auswahlreihe beschriftung="Übungen filtern" werte={FILTER} gewaehlt={region} waehle={setRegion} />
      <UebungsKarten key={region} uebungen={karten} plan={plan} />
      {/* Am Handy hier statt in der Leiste, damit mehr Übungen zu sehen sind. */}
      <Dosis plan={plan} />
    </>
  )
}

/** Sätze und Wiederholungen, gelten für alle Übungen im Plan. */
function Dosis({ plan }: { plan: PlanZustand }) {
  return (
    <div className="dosis">
      <Zaehler
        name="Sätze"
        kurz="Sätze"
        weniger="Ein Satz weniger"
        mehr="Ein Satz mehr"
        wert={plan.saetze}
        aendere={plan.aendereSaetze}
      />
      <Zaehler
        name="Wiederholungen"
        kurz="Wdh."
        weniger="Weniger Wiederholungen"
        mehr="Mehr Wiederholungen"
        wert={plan.wiederholungen}
        aendere={plan.aendereWiederholungen}
      />
    </div>
  )
}

/** Klebt am unteren Rand, solange gebaut wird: Dosierung, auf schmalen Bildschirmen die Übungen im Plan, Fertigstellen. */
function Leiste({ plan }: { plan: PlanZustand }) {
  return (
    <div className="wb-leiste">
      <div className="wb-plan">
        <span className="wb-bilder" aria-hidden="true">
          {plan.uebungen.map((u) => (
            <EndBild key={u.id} uebung={u} />
          ))}
        </span>
        <b>
          {plan.uebungen.length} von {MAX_UEBUNGEN}
        </b>
      </div>
      <Dosis plan={plan} />
      <button type="button" className="k k-oliv" onClick={plan.fertigstellen}>
        Plan fertigstellen
      </button>
    </div>
  )
}

/** Schritt 3: E-Mail angeben, dann QR-Code und PDF. */
function Mitnehmen({ plan, auftritt, post }: { plan: PlanZustand; auftritt: Auftritt; post: PlanPost }) {
  const { dauer } = plan
  return (
    <>
      <h1 className="wb-h">
        {dauer ? `Fertig in ${dauer} ${dauer === 1 ? 'Sekunde' : 'Sekunden'}.` : 'Dein Plan ist fertig.'}
      </h1>
      <p className="wb-p">
        {auftritt.art === 'leer'
          ? 'So bekommt ihn deine Patient:in: am Handy oder auf Papier.'
          : `So sieht dein Plan mit PRO aus: am Handy und auf Papier, beides mit deinem ${auftritt.art === 'bild' ? 'Logo' : 'Namen'}.`}
      </p>
      <PlanSchicken zeilen={plan.zeilen} auftritt={auftritt} post={post} />
      <MitnehmenKnoepfe frei={post.frei} />
      <button type="button" className="weg-l" onClick={plan.weiterbauen}>
        Zurück zu den Übungen
      </button>
    </>
  )
}

/** Der Baukasten ganz oben: Er tritt an die Stelle der Überschrift, sobald man loslegt (Stefan 25.12.2026). */
export function Werkbank({
  plan,
  logo,
  post,
  sucheOeffnen,
}: {
  plan: PlanZustand
  logo: LogoZustand
  post: PlanPost
  sucheOeffnen: () => void
}) {
  const auftritt = logo.auftritt ?? OHNE_LOGO
  return (
    <div className={plan.fertig ? 'wb wb-fertig' : 'wb'}>
      <div className="wb-kopf">
        <Weg schritt={plan.fertig ? 3 : 2} mitLogo={logo.auftritt !== null} zurueckZumLogo={plan.vonVorne} />
        {!plan.fertig && <Stoppuhr start={plan.start} voll={plan.voll} />}
      </div>
      <div className="wb-links">
        {plan.fertig ? (
          <Mitnehmen plan={plan} auftritt={auftritt} post={post} />
        ) : (
          <Bauen plan={plan} sucheOeffnen={sucheOeffnen} />
        )}
      </div>
      {!plan.fertig && <Leiste plan={plan} />}
      <div className="wb-rechts">
        <PlanBuehne plan={plan} auftritt={auftritt} mitCode={!plan.fertig ? false : post.frei} baut={!plan.fertig} />
        {!plan.fertig && (
          <div className="look">
            <LogoWahl logo={logo} />
          </div>
        )}
      </div>
      <p className="wb-ehrlich">
        Vereinfachte Vorschau der App. In BASIC passen bis zu {MAX_UEBUNGEN} Übungen in einen Plan. Dein Logo und deine
        Farbe gehören zu PRO.
      </p>
    </div>
  )
}
