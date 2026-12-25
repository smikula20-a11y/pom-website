import { UEBUNGEN_GEFILMT, UEBUNGEN_GESAMT, UEBUNGEN_KI, uebung } from '../../content/uebungen'
import { Film } from './Film'
import { UebungsBild } from './Muster'

interface Kachel {
  id: string
  /** Kurzer Name, damit er in eine Zeile passt. */
  name: string
  /** In jeder Reihe läuft genau ein Video. */
  laeuft?: boolean
}

const REIHE_1: Kachel[] = [
  { id: 'a94', name: uebung('a94').name },
  { id: 'a165', name: 'Breite Kniebeuge', laeuft: true },
  { id: 'a206', name: 'Knie beugen mit Rolle' },
  { id: 'a209', name: 'Einbeinige Brücke' },
  { id: 'a114', name: 'Daumen-zu-Finger-Opposition' },
  { id: 'a202', name: uebung('a202').name },
  { id: 'a148', name: uebung('a148').name },
]
const REIHE_2: Kachel[] = [
  { id: 'a236', name: 'Schulterrotation mit Stab' },
  { id: 'a199', name: 'Vorgebeugtes Rudern' },
  { id: 'a162', name: 'Ausfallschritt mit Kniehub' },
  { id: 'a142', name: 'Dead Bug', laeuft: true },
  { id: 'a99', name: 'Seitliche Schritte mit Loop' },
  { id: 'a224', name: 'Wall Slides' },
  { id: 'a175', name: 'Rudern mit Theraband' },
]

function Reihe({ kacheln, className = '' }: { kacheln: Kachel[]; className?: string }) {
  return (
    <div className={`wand-r ${className}`.trim()}>
      {kacheln.map((k) => (
        <figure key={k.id}>
          {k.laeuft ? (
            <div className="film-h" style={{ backgroundImage: `url(/medien/${k.id}.webp)` }}>
              <Film src={`/medien/${k.id}.mp4`} />
            </div>
          ) : (
            <UebungsBild uebung={uebung(k.id)} />
          )}
          <figcaption>{k.name}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Wand aus echten Übungen, darunter wonach sich die Bibliothek filtern lässt. */
export function Bibliothek({ sucheOeffnen }: { sucheOeffnen: () => void }) {
  return (
    <section className="bib" id="uebungen">
      <div className="w bib-kopf">
        <h2>Jede Übung mit Video.</h2>
        <p className="lauf">
          {UEBUNGEN_GESAMT} Übungen: {UEBUNGEN_GEFILMT} haben wir selbst gefilmt, {UEBUNGEN_KI} sind mit KI erstellt und
          gekennzeichnet. Jede zeigt dir Start und Ende auf einen Blick, das Video bekommt deine Patient:in.
        </p>
      </div>
      <div className="wand" aria-hidden="true">
        <Reihe kacheln={REIHE_1} />
        <Reihe kacheln={REIHE_2} className="zwei" />
      </div>
      <div className="w wand-k">
        <button type="button" className="k k-dunkel" onClick={sucheOeffnen}>
          Alle {UEBUNGEN_GESAMT} Übungen ansehen
        </button>
        <small>Ohne Anmeldung</small>
      </div>
      <div className="boden">
        <dl className="w">
          <div>
            <dt>Region</dt>
            <dd>Rücken, Nacken, Schulter, Ellbogen, Hand, Rumpf, Hüfte, Knie, Fuß</dd>
          </div>
          <div>
            <dt>Funktion</dt>
            <dd>Kräftigung, Beweglichkeit, Gleichgewicht, Feinmotorik</dd>
          </div>
          <div>
            <dt>Gerät</dt>
            <dd>Ohne Gerät, Theraband, Pezziball, Kurzhantel, Rollator und mehr</dd>
          </div>
          <div>
            <dt>Position</dt>
            <dd>Vom Liegen über den Sitz bis zum Stand</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
