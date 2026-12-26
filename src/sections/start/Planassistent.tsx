import { useState, type CSSProperties } from 'react'
import type { Auftritt } from '../../content/plan'
import { uebung } from '../../content/uebungen'
import { PA_GERAETE, PA_REGIONEN, PA_ZIELE, vorschlaege, type Vorgaben, type Vorschlag } from '../../content/vorschlaege'
import { Film } from './Film'
import { BEISPIEL_PRAXIS, FARBEN } from './logo'
import { Blatt, EndBild, MUSTERPLAN, UebungsBild, praxisFarbe } from './Muster'
import { HakenRund, Tauschen } from './Zeichen'

const PLAETZE = 3

function Funken() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M8 2.5l1.7 4.8L14.5 9l-4.8 1.700L8 15.500l-1.7-4.800L1.5 9l4.8-1.700zM15.5 11.500l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9zM15 1.500l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  )
}

function Wahl<T extends string>({
  name,
  werte,
  gewaehlt,
  waehle,
  gesperrt,
}: {
  name: string
  werte: readonly T[]
  gewaehlt: T
  waehle: (wert: T) => void
  gesperrt?: (wert: T) => boolean
}) {
  return (
    <div role="group" aria-label={name}>
      <span aria-hidden="true">{name}</span>
      <div>
        {werte.map((w) => (
          <button
            key={w}
            type="button"
            aria-pressed={w === gewaehlt}
            disabled={gesperrt?.(w)}
            onClick={() => waehle(w)}
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Die Maske des Assistenten zum Ausprobieren: Region, Ziel und Gerät antippen, Übungen tauschen. */
function Assistent() {
  const [vorgaben, setVorgaben] = useState<Vorgaben>({ region: 'Knie', ziel: 'Kräftigung', geraet: 'Ohne Gerät' })
  const [liste, setListe] = useState<Vorschlag[]>(() => vorschlaege(vorgaben).slice(0, PLAETZE))
  /** Neuer Vorschlag: Die Zeilen kommen nacheinander. Beim Tauschen wechselt nur die eine, ohne Warten. */
  const [getauscht, setGetauscht] = useState(false)

  const aendern = (teil: Partial<Vorgaben>) => {
    let neu = { ...vorgaben, ...teil }
    if (!vorschlaege(neu).length) neu = { ...neu, geraet: 'Ohne Gerät' }
    setVorgaben(neu)
    setListe(vorschlaege(neu).slice(0, PLAETZE))
    setGetauscht(false)
  }
  /** Nächste passende Übung, die noch nicht im Vorschlag steht. Nach der letzten beginnt es von vorne. */
  const tauschen = (platz: number) => {
    const alle = vorschlaege(vorgaben)
    const stelle = alle.findIndex((v) => v.uebung.id === liste[platz].uebung.id)
    const naechste = [...alle.slice(stelle + 1), ...alle.slice(0, stelle)].find(
      (v) => !liste.some((l) => l.uebung.id === v.uebung.id),
    )
    if (!naechste) return
    setListe(liste.map((v, i) => (i === platz ? naechste : v)))
    setGetauscht(true)
  }

  return (
    <div className="maske">
      <p className="m-kopf">
        <Funken />
        <span className="zus">KI-Planassistent</span> <small>Beispiel</small>
      </p>
      <div className="m-wahl">
        <Wahl name="Region" werte={PA_REGIONEN} gewaehlt={vorgaben.region} waehle={(region) => aendern({ region })} />
        <Wahl name="Ziel" werte={PA_ZIELE} gewaehlt={vorgaben.ziel} waehle={(ziel) => aendern({ ziel })} />
        <Wahl
          name="Gerät"
          werte={PA_GERAETE}
          gewaehlt={vorgaben.geraet}
          waehle={(geraet) => aendern({ geraet })}
          gesperrt={(geraet) => !vorschlaege({ ...vorgaben, geraet }).length}
        />
      </div>
      <ul className="vor" aria-label="Vorschlag" aria-live="polite">
        {liste.map((v, i) => (
          <li key={`${i}-${v.uebung.id}`} style={{ '--nr': getauscht ? 0 : i } as CSSProperties}>
            <UebungsBild uebung={v.uebung} />
            <div>
              <b>{v.uebung.name.replace('rückseite', '\u00ADrückseite')}</b>
              <small>{v.dosis}</small>
            </div>
            <button type="button" className="tausch" aria-label={`Tauschen: ${v.uebung.name}`} onClick={() => tauschen(i)}>
              <Tauschen />
              <span aria-hidden="true">Tauschen</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const VORLAGE = ['a232', 'a165', 'a209', 'a162'].map(uebung)

/** Was PRO kann: Planassistent zum Ausprobieren, darunter Logo und Farbe, eigene Videos und Vorlagen. */
export function Planassistent({ auftritt = BEISPIEL_PRAXIS }: { auftritt?: Auftritt }) {
  const [gewaehlteFarbe, setFarbe] = useState('')
  const farbe = gewaehlteFarbe || auftritt.farbe
  return (
    <section className="assi" id="funktionen">
      <div className="w abstand pro">
        <div>
          <h2>
            In PRO macht dir der <span className="zus">KI-Planassistent</span> einen Vorschlag.
          </h2>
          <p className="lauf">
            Du tippst Region, Ziel und Gerät an. Er stellt daraus einen Plan aus der Bibliothek zusammen. Was deine
            Patient:innen bekommen, entscheidest du.
          </p>
        </div>
        <Assistent />
        <ul className="pro-mehr">
          <li>
            <div className="pm-b pm-logo" style={praxisFarbe(farbe)}>
              <div aria-hidden="true">
                <Blatt auftritt={{ ...auftritt, farbe }} zeilen={MUSTERPLAN.slice(0, 2)} mitCode={false} />
              </div>
              <div className="pm-farben" role="group" aria-label="Praxisfarbe ausprobieren">
                {FARBEN.map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    aria-label={f.name}
                    aria-pressed={f.hex === farbe}
                    onClick={() => setFarbe(f.hex)}
                  >
                    <i style={{ background: f.hex }} />
                  </button>
                ))}
              </div>
            </div>
            <p>
              <b>Dein Logo, deine Farbe</b>
              Dein Logo auf Plan und Ausdruck, deine Praxisfarbe auf dem Ausdruck. Ohne Wasserzeichen.
            </p>
          </li>
          <li>
            <div className="pm-b pm-video" aria-hidden="true">
              <div className="film-h" style={{ backgroundImage: 'url(/medien/a162.webp)' }}>
                <Film src="/medien/a162.mp4" />
              </div>
              <svg viewBox="0 0 340 176" preserveAspectRatio="none">
                <path
                  vectorEffect="non-scaling-stroke"
                  d="M2 24V12A10 10 0 0 1 12 2h14M314 2h14a10 10 0 0 1 10 10v12M338 152v12a10 10 0 0 1-10 10h-14M26 174H12a10 10 0 0 1-10-10v-12"
                />
              </svg>
              <span className="pm-zeit">0:12</span>
              <span className="pm-fertig">
                <HakenRund />
                Hochgeladen
              </span>
            </div>
            <p>
              <b>Deine eigenen Videos</b>
              Einmal gefilmt und hochgeladen, in jedem Plan verwendbar.
            </p>
          </li>
          <li>
            <div className="pm-b pm-vorlagen" aria-hidden="true">
              <div className="pm-v drei">Schulter, Woche 1</div>
              <div className="pm-v zwei">Rücken, Woche 1</div>
              <div className="pm-v">
                <small>{VORLAGE.length} Übungen</small>
                Knie, Woche 1
                <div>
                  {VORLAGE.map((u) => (
                    <EndBild uebung={u} key={u.id} />
                  ))}
                </div>
              </div>
            </div>
            <p>
              <b>Deine Vorlagen</b>
              Einmal gebaut, beim nächsten Mal wieder verwendet.
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
