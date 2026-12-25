import { useEffect, useRef, useState } from 'react'
import { MAX_UEBUNGEN, anzahlUebungen } from '../../content/plan'
import { UEBUNGEN_GESAMT, findeUebungen } from '../../content/uebungen'
import type { PlanZustand } from './plan'
import { REGION_FILTER, Suchfeld, bilderVorausladen } from './Suchfeld'
import { Auswahlreihe, UebungsKarten } from './UebungsKarten'
import { Kreuz } from './Zeichen'

const PORTION = 48

/** Alle Übungen mit Suche und Filter, als Fenster über der Seite. Escape und Klick daneben schließen. */
export function Suche({ plan, schliessen }: { plan: PlanZustand; schliessen: () => void }) {
  const fenster = useRef<HTMLDialogElement>(null)
  const feld = useRef<HTMLInputElement>(null)
  const liste = useRef<HTMLDivElement>(null)
  const [wort, setWort] = useState('')
  const [region, setRegion] = useState('')
  const [zeige, setZeige] = useState(PORTION)

  const treffer = findeUebungen(wort, region)
  const gibtMehr = treffer.length > zeige

  useEffect(() => {
    const dialog = fenster.current
    if (!dialog) return
    const ausloeser = document.activeElement
    bilderVorausladen()
    dialog.showModal()
    // Am Handy nicht: Dort ginge sofort die Tastatur auf.
    if (window.matchMedia('(pointer: fine)').matches) feld.current?.focus()
    const vorher = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = vorher
      dialog.close()
      // Zurück zu dem Knopf, der das Fenster geöffnet hat, damit man mit der Tastatur dort weiterkommt.
      if (ausloeser instanceof HTMLElement) ausloeser.focus({ preventScroll: true })
    }
  }, [])

  function neueSuche(aendern: () => void) {
    aendern()
    setZeige(PORTION)
    if (liste.current) liste.current.scrollTop = 0
  }

  return (
    <dialog
      ref={fenster}
      className="finder"
      aria-label={`Alle ${UEBUNGEN_GESAMT} Übungen`}
      onCancel={(e) => {
        e.preventDefault()
        schliessen()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) schliessen()
      }}
    >
      <div className="fi">
        <div className="fi-k">
          <div className="fi-z">
            <h2>Alle {UEBUNGEN_GESAMT} Übungen</h2>
            <button type="button" className="fi-x" aria-label="Schließen" onClick={schliessen}>
              <Kreuz />
            </button>
          </div>
          <Suchfeld
            feld={feld}
            platzhalter="Zum Beispiel Knie, Theraband, Sitz"
            wort={wort}
            aendern={(w) => neueSuche(() => setWort(w))}
          />
          <Auswahlreihe
            beschriftung="Nach Region filtern"
            werte={REGION_FILTER}
            gewaehlt={region}
            waehle={(r) => neueSuche(() => setRegion(r))}
          />
        </div>
        <div
          className="fi-l"
          ref={liste}
          onScroll={(e) => {
            const { scrollTop, clientHeight, scrollHeight } = e.currentTarget
            if (gibtMehr && scrollTop + clientHeight > scrollHeight - 700) setZeige(zeige + PORTION)
          }}
        >
          <p className="fi-h" role="status">
            {!treffer.length
              ? 'Nichts gefunden. Versuch ein kürzeres Wort oder eine andere Region.'
              : `${anzahlUebungen(treffer.length)}. ${
                  treffer[0].film
                    ? 'Bei Übungen mit Abspielzeichen läuft das Video schon hier, alle anderen Videos siehst du in der App.'
                    : 'Diese Videos siehst du in der App.'
                }`}
          </p>
          <UebungsKarten key={`${region} ${wort}`} uebungen={treffer.slice(0, zeige)} plan={plan} />
          {gibtMehr && (
            <button type="button" className="k k-rand mehr" onClick={() => setZeige(zeige + PORTION)}>
              Weitere zeigen
            </button>
          )}
        </div>
        <div className="fi-f">
          <p>
            <b>
              {plan.uebungen.length} von {MAX_UEBUNGEN} Übungen
            </b>
            <span>{plan.voll ? 'Mehr geht mit PRO' : 'im Plan'}</span>
          </p>
          <button type="button" className="k k-dunkel" onClick={schliessen}>
            Zum Plan
          </button>
        </div>
      </div>
    </dialog>
  )
}
