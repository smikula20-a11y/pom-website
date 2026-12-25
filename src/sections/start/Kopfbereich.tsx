import { useEffect, useRef, useState } from 'react'
import { AnhaltenKnopf, Film } from './Film'
import { Knopfpaar } from './Knoepfe'
import { BEISPIEL_PRAXIS, OHNE_LOGO, type LogoZustand } from './logo'
import { LogoFeld, LogoHochladen } from './LogoFeld'
import { Blatt, Handy, HandyKopf, HandyZeile, MUSTERPLAN, praxisFarbe } from './Muster'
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

export function Kopfbereich({ logo }: { logo: LogoZustand }) {
  const vorfuehrung = useVorfuehrung()
  const buehne = useRef<HTMLDivElement>(null)
  const eigenes = logo.auftritt
  const auftritt = eigenes ?? (vorfuehrung.logoDa ? BEISPIEL_PRAXIS : OHNE_LOGO)

  // Am Handy steht der Plan unter dem Eingabefeld: nach dem Eingeben dorthin rollen.
  useEffect(() => {
    if (!eigenes || !buehne.current) return
    const { top, height } = buehne.current.getBoundingClientRect()
    const nochVerdeckt = top > 0 && top < window.innerHeight * 2 && top + Math.min(height, 260) > window.innerHeight
    if (nochVerdeckt) window.scrollBy({ top: top - 90 })
  }, [eigenes])

  return (
    <section className="hero w" id="anfang">
      <p className="art">Übungspläne mit Video für Physiotherapie und Ergotherapie</p>
      <h1>Der Übungsplan ist fertig, bevor die Schuhe wieder an sind.</h1>
      <div className="hero-g">
        <p className="lauf">
          Du stellst Heimübungen zu einem Plan mit Video zusammen und gibst ihn in deinem Namen mit, per{' '}
          <span className="zus">QR-Code</span>, Link oder Ausdruck. Deine Patient:innen brauchen keine App und kein Konto.
        </p>
        <div className="adr">
          <LogoFeld
            logo={logo}
            knopf="oliv"
            platzhalter={vorfuehrung.platzhalter}
            beiFokus={vorfuehrung.abbrechen}
            frage={
              <>
                Sieh dir deinen Plan an, <span className="zus">mit deinem Logo.</span>
              </>
            }
          />
        </div>
        <div className="buehne" ref={buehne} style={praxisFarbe(auftritt.farbe)}>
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
          {!eigenes && (
            <p className="b-t">
              Beispiel: Die Praxis Ahornblick ist erfunden. Tipp deine Adresse ein, dann siehst du deine.
            </p>
          )}
          {eigenes && (
            <p className="b-t">
              <b>So sieht dein Plan mit PRO aus.</b>{' '}
              {eigenes.art === 'zeichen' ? (
                <>
                  Das Zeichen ist noch ein Platzhalter. <LogoHochladen logo={logo} text="Dein Logo hochladen" />
                </>
              ) : (
                <a className="text-link" href="#probieren">
                  Jetzt selbst zusammenstellen
                </a>
              )}{' '}
              <button type="button" className="weg-l" onClick={logo.verwerfen}>
                Andere Adresse
              </button>
            </p>
          )}
        </div>
        <Knopfpaar stelle="kopfbereich" />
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
    </section>
  )
}
