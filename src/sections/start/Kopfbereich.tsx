import { useEffect, useRef, useState } from 'react'
import { AnhaltenKnopf, Film } from './Film'
import { Knopfpaar } from './Knoepfe'
import { BEISPIEL_PRAXIS, OHNE_LOGO, type LogoZustand } from './logo'
import { LogoFeld } from './LogoFeld'
import { Blatt, Handy, HandyKopf, HandyZeile, MUSTERPLAN, praxisFarbe } from './Muster'
import type { PlanZustand } from './plan'
import type { PlanPost } from './planPost'
import { Werkbank } from './Werkbank'
import { Haken } from './Zeichen'

const BEISPIEL_ADRESSE = 'praxis-ahornblick.at'

/** Führt die Eingabe einmal vor: Die Beispieladresse tippt sich ein, dann steht das Logo am Plan. */
function useVorfuehrung() {
  const [phase, setPhase] = useState<'wartet' | 'tippt' | 'steht' | 'vorbei'>('wartet')
  const [zeichen, setZeichen] = useState(0)

  useEffect(() => {
    if (phase === 'vorbei') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('vorbei')
      return
    }
    const getippt = zeichen >= BEISPIEL_ADRESSE.length
    const pause = { wartet: 900, tippt: getippt ? 420 : 60, steht: 2600 }[phase]
    const uhr = setTimeout(() => {
      if (phase === 'wartet') setPhase('tippt')
      else if (phase === 'steht') setPhase('vorbei')
      else if (getippt) setPhase('steht')
      else setZeichen((z) => z + 1)
    }, pause)
    return () => clearTimeout(uhr)
  }, [phase, zeichen])

  const amTippen = phase === 'tippt' || phase === 'steht'
  return {
    platzhalter: amTippen
      ? BEISPIEL_ADRESSE.slice(0, zeichen) + (zeichen < BEISPIEL_ADRESSE.length ? '|' : '')
      : undefined,
    logoDa: phase === 'steht' || phase === 'vorbei',
    abbrechen: () => setPhase('vorbei'),
  }
}

export function Kopfbereich({
  logo,
  plan,
  post,
  sucheOeffnen,
  kurz = false,
}: {
  logo: LogoZustand
  plan: PlanZustand
  post: PlanPost
  sucheOeffnen: () => void
  /** Für /plan: nur das Nötigste, die Knöpfe zur App kommen erst nach dem Plan. */
  kurz?: boolean
}) {
  const bereich = useRef<HTMLElement>(null)
  const ansicht = plan.fertig ? 'fertig' : plan.begonnen ? 'bauen' : 'ankommen'
  const vorher = useRef(ansicht)

  // Jeder Schritt beginnt oben an derselben Stelle, auch für Tastatur und Vorlesen.
  useEffect(() => {
    if (vorher.current === ansicht) return
    vorher.current = ansicht
    bereich.current?.parentElement?.scrollIntoView({ block: 'start' })
    bereich.current?.focus({ preventScroll: true })
  }, [ansicht])

  return (
    <section className={ansicht === 'ankommen' ? 'hero w' : 'hero w baut'} id="anfang" ref={bereich} tabIndex={-1}>
      {ansicht === 'ankommen' ? (
        <Ankommen logo={logo} plan={plan} kurz={kurz} />
      ) : (
        <Werkbank plan={plan} logo={logo} post={post} sucheOeffnen={sucheOeffnen} />
      )}
    </section>
  )
}

/** Schritt 1: Überschrift, Musterplan und das Feld für die Website-Adresse. */
function Ankommen({ logo, plan, kurz }: { logo: LogoZustand; plan: PlanZustand; kurz: boolean }) {
  const vorfuehrung = useVorfuehrung()
  const auftritt = logo.auftritt ?? (vorfuehrung.logoDa ? BEISPIEL_PRAXIS : OHNE_LOGO)

  return (
    <>
      <p className="art">Übungspläne mit Video für Physiotherapie und Ergotherapie</p>
      <h1>{kurz ? 'Bau dir deinen ersten Übungsplan.' : 'Der Übungsplan ist fertig, bevor die Schuhe wieder an sind.'}</h1>
      <div className="hero-g">
        <p className="lauf">
          {kurz ? (
            'Übungen antippen, fertig. Du bekommst ihn aufs Handy und als PDF per E-Mail. Gratis und ohne Konto.'
          ) : (
            <>
              Du stellst Heimübungen zu einem Plan mit Video zusammen und gibst ihn in deinem Namen mit, per{' '}
              <span className="zus">QR-Code</span>, Link oder Ausdruck. Deine Patient:innen brauchen keine App und kein
              Konto.
            </>
          )}
        </p>
        <div className="adr">
          <LogoFeld
            logo={logo}
            knopf="oliv"
            platzhalter={vorfuehrung.platzhalter}
            beiFokus={vorfuehrung.abbrechen}
            weiter={plan.beginnen}
            frage={
              <>
                {kurz ? 'Wie lautet deine Website? ' : 'Bau dir hier deinen ersten Plan, '}
                <span className="zus">{kurz ? 'Dann steht dein Name darauf.' : 'mit deinem Logo.'}</span>
              </>
            }
          />
        </div>
        <div className="buehne" style={praxisFarbe(auftritt.farbe)}>
          <div className="b-in">
            <div className="b-blatt">
              <Blatt auftritt={auftritt} zeilen={MUSTERPLAN} />
              <p className="b-u">Ausdruck in A4</p>
            </div>
            <div className="b-tel">
              <Handy>
                <HandyKopf auftritt={auftritt} anzahl="3 Übungen" />
                <div className="tel-u">
                  <b>1. {MUSTERPLAN[0].kurz}</b>
                  <div className="tel-v">
                    <Film src="/medien/a218.mp4" beschreibung="Übungsvideo Bird Dog" />
                    <AnhaltenKnopf />
                  </div>
                  3 Sätze, 10 Wiederholungen
                </div>
                {MUSTERPLAN.slice(1).map((z, i) => (
                  <HandyZeile key={z.uebung.id} uebung={z.uebung} name={`${i + 2}. ${z.kurz}`} />
                ))}
              </Handy>
              <p className="b-u">Am Handy deiner Patient:in</p>
            </div>
          </div>
          <p className="b-t">Beispiel: Die Praxis Ahornblick ist erfunden. Gleich steht hier dein Plan.</p>
        </div>
        {!kurz && <Knopfpaar stelle="kopfbereich" />}
        <ul className="vertrauen">
          <li>
            <Haken />
            DSGVO-konform, mit Vertrag zur Auftragsverarbeitung
          </li>
          <li>
            <Haken />
            Daten verschlüsselt in Frankfurt
          </li>
          <li>
            <Haken />
            Made in Austria
          </li>
        </ul>
      </div>
    </>
  )
}
