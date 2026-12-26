import { useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { AbspielZeichen, AnhaltenKnopf, Film } from './Film'
import { BEISPIEL_PRAXIS } from './logo'
import { Ahornblatt, Handy, HandyKopf, HandyZeile, MUSTERPLAN, praxisFarbe } from './Muster'

/**
 * Beispiele: die Kurzclips „Rücken verstehen“ aus der App (src/constants.ts, COURSES).
 * Die Filme sind die neutralen Fassungen ohne Logo, also genau das, was Patient:innen im Plan sehen.
 * „mit KI-Stimme“ steht schon vor dem Abspielen da: Der Hinweis im Abspann allein kommt zu spät (Art. 50 Abs. 5 KI-Verordnung).
 */
const CLIPS = [
  { id: 'haltung', thema: 'Haltung', titel: 'Rücken verstehen: Mythos Haltung', frage: 'Muss man immer gerade sitzen?' },
  { id: 'heben', thema: 'Heben', titel: 'Rücken verstehen: Mythos Heben', frage: 'Rücken gerade, ab in die Knie?' },
  {
    id: 'matratze',
    thema: 'Matratze',
    titel: 'Rücken verstehen: Mythos Matratze',
    frage: 'Braucht der Rücken eine harte Matratze?',
  },
] as const
type Clip = (typeof CLIPS)[number]

const PDFS = [
  { name: 'Merkblatt: Die ersten Tage nach der OP', groesse: '240 KB' },
  { name: 'Trainingstagebuch', groesse: '180 KB' },
]

type Reiter = 'uebungen' | 'unterlagen' | 'kurse'
/** Namen und Reihenfolge wie im echten Plan (App, QRPlanView). */
const REITER: { id: Reiter; name: string; anzahl?: number }[] = [
  { id: 'uebungen', name: 'Übungen' },
  { id: 'unterlagen', name: 'Unterlagen', anzahl: PDFS.length },
  { id: 'kurse', name: 'Kurse', anzahl: 1 },
]

const bild = (id: string, klein = false) => `/medien/aufklaerung/${id}${klein ? '-klein' : ''}.webp`

/** Standbild mit Abspielknopf. Der Film mit Ton wird erst nach dem Antippen geladen. */
function ClipBild({
  clip,
  className,
  laeuft,
  film,
  onStart,
}: {
  clip: Clip
  className: string
  laeuft: boolean
  film: RefObject<HTMLVideoElement | null>
  onStart: () => void
}) {
  return (
    <div className={className} style={{ backgroundImage: `url(${bild(clip.id)})` }}>
      {laeuft ? (
        <video
          key={clip.id}
          ref={film}
          src={`/medien/aufklaerung/${clip.id}.mp4`}
          poster={bild(clip.id)}
          controls
          playsInline
          preload="auto"
          aria-label={clip.titel}
        />
      ) : (
        <button type="button" className="al-start" aria-label={`Video mit KI-Stimme abspielen: ${clip.titel}`} onClick={onStart}>
          <i>
            <AbspielZeichen />
          </i>
        </button>
      )}
    </div>
  )
}

function DateiZeichen() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 2.5h6.5L15.5 6.5V17.5H5zM11.5 2.5v4h4M7.5 10.5h5.5M7.5 13.5h5.5" />
    </svg>
  )
}

/**
 * Aufklärungsvideos und eigene PDFs, rechts der Plan am Handy mit seinen drei Reitern (Stefan 25.12.2026).
 * Keine Anzahl der Aufklärungsvideos nennen. Sie sind in der App auch in BASIC frei, eigene PDFs nur in PRO.
 */
export function AllesInEinemPlan() {
  const [reiter, setReiter] = useState<Reiter>('unterlagen')
  const [clip, setClip] = useState<Clip>(CLIPS[0])
  /** Es läuft immer nur ein Film: links groß oder rechts im Handy. */
  const [spielt, setSpielt] = useState<'gross' | 'handy' | null>(null)
  const film = useRef<HTMLVideoElement>(null)
  const unterlagen = useRef<HTMLDivElement>(null)
  /** Zählt „Im Plan ansehen“ mit, damit die PDFs bei jedem Antippen neu aufleuchten. */
  const [gezeigt, setGezeigt] = useState(0)

  // Das iPhone erlaubt Ton nur, wenn play() noch im selben Antippen kommt, deshalb flushSync.
  const starten = (ort: 'gross' | 'handy', neu: Clip = clip) => {
    flushSync(() => {
      setClip(neu)
      setSpielt(ort)
    })
    film.current?.focus({ preventScroll: true })
    film.current?.play().catch(() => {})
  }
  const waehlen = (neu: Clip) => {
    setReiter('kurse')
    if (spielt === 'gross') return starten('gross', neu)
    setClip(neu)
    setSpielt(null)
  }
  const reiterWechseln = (neu: Reiter) => {
    setReiter(neu)
    setGezeigt(0)
    if (spielt === 'handy') setSpielt(null)
  }
  /** Am Handy liegt der Plan weiter unten: hinrollen und die PDFs kurz aufleuchten lassen (Stefan 26.12.2026). */
  const pdfsZeigen = () => {
    flushSync(() => {
      reiterWechseln('unterlagen')
      setGezeigt(gezeigt + 1)
    })
    const ziel = unterlagen.current
    if (!ziel) return
    ziel.focus({ preventScroll: true })
    const { top, bottom } = ziel.getBoundingClientRect()
    // 80: Die Reiter über den PDFs sollen mit zu sehen sein.
    if (top < 80 || bottom > window.innerHeight) ziel.scrollIntoView({ block: 'center' })
  }

  return (
    <section className="alles" id="aufklaerung">
      <div className="w al-kopf">
        <h2>Übungen, Aufklärung, PDFs: alles in einem Plan.</h2>
        <p className="lauf">
          Manches erklärst du jeden Tag aufs Neue. Leg das Video oder dein Merkblatt gleich zu den Übungen dazu. Deine
          Patient:innen öffnen alles über denselben <span className="zus">QR-Code</span>.
        </p>
      </div>
      <div className="w al">
        <article className="al-film">
          <ClipBild
            clip={clip}
            className="al-bild"
            laeuft={spielt === 'gross'}
            film={film}
            onStart={() => starten('gross')}
          />
          <p className="al-frage">
            <b>{clip.frage}</b>
            <span>1 Min. mit KI-Stimme</span>
          </p>
          <div className="al-t">
            <div>
              <h3>
                Aufklärungsvideos <em className="hell">BASIC und PRO</em>
              </h3>
              <p>
                Fertige Videos rund um Rücken und Schmerz, zum Beispiel zu Haltung, Heben oder Nocebo-Effekt. Manche dauern nur eine
                Minute, andere gehen ins Detail.
              </p>
            </div>
            <div className="al-wahl" role="group" aria-label="Beispiel wählen">
              {CLIPS.map((c) => (
                <button type="button" key={c.id} aria-pressed={c.id === clip.id} onClick={() => waehlen(c)}>
                  <img src={bild(c.id, true)} alt="" loading="lazy" />
                  {c.thema}
                </button>
              ))}
            </div>
          </div>
        </article>

        <div className="al-plan" style={praxisFarbe(BEISPIEL_PRAXIS.farbe)}>
          <div className="al-pt">
            <h3>So sieht es deine Patient:in</h3>
            <p>Alles in einem Link. Tipp die Reiter an.</p>
          </div>
          <Handy>
            <HandyKopf auftritt={BEISPIEL_PRAXIS} anzahl={`${MUSTERPLAN.length} Übungen · 1 Kurs · ${PDFS.length} Unterlagen`} />
            <div className="al-r" role="group" aria-label="Reiter im Plan">
              {REITER.map((r) => (
                <button type="button" key={r.id} aria-pressed={r.id === reiter} onClick={() => reiterWechseln(r.id)}>
                  {r.name}
                  {r.anzahl && <i>{r.anzahl}</i>}
                </button>
              ))}
            </div>
            {reiter === 'uebungen' && (
              <>
                <div className="tel-u">
                  <b>Bird Dog</b>
                  <div className="tel-v">
                    <Film src="/medien/a218.mp4" beschreibung="Übungsvideo Bird Dog" />
                    <AnhaltenKnopf />
                  </div>
                  3 Sätze, 10 Wiederholungen
                </div>
                {MUSTERPLAN.slice(1).map((z) => (
                  <HandyZeile key={z.uebung.id} uebung={z.uebung} name={z.kurz} />
                ))}
              </>
            )}
            {reiter === 'unterlagen' && (
              <div
                className={gezeigt ? 'al-u zeigen' : 'al-u'}
                key={gezeigt}
                ref={unterlagen}
                role="group"
                aria-label="Unterlagen im Plan"
                tabIndex={-1}
              >
                <small className="al-a">Allgemein</small>
                {PDFS.map((d) => (
                  <div className="al-d" key={d.name}>
                    <u>
                      <DateiZeichen />
                    </u>
                    <span>
                      <b>{d.name}</b>
                      {d.groesse}
                    </span>
                    <em>Öffnen und drucken</em>
                  </div>
                ))}
              </div>
            )}
            {reiter === 'kurse' && (
              <div className="al-k">
                <ClipBild
                  clip={clip}
                  className="al-kb"
                  laeuft={spielt === 'handy'}
                  film={film}
                  onStart={() => starten('handy')}
                />
                <small>
                  <b>Edukation</b> · 1 Min. mit KI-Stimme
                </small>
                <strong>{clip.titel}</strong>
                <p>{clip.frage}</p>
              </div>
            )}
          </Handy>
        </div>

        <article className="al-pdf">
          <div className="al-t">
            <h3>
              Deine eigenen PDFs <em>PRO</em>
            </h3>
            <p>
              Merkblatt, Checkliste, Trainingstagebuch: einmal hochladen, an jeden Plan hängen. Zum Lesen am Handy oder
              zum Ausdrucken.
            </p>
            <button type="button" className="text-link" onClick={pdfsZeigen}>
              Im Plan ansehen
            </button>
          </div>
          <div className="al-papier" aria-hidden="true">
            <div className="al-p zwei">
              <b>Trainingstagebuch</b>
              <table>
                <tbody>
                  {['Mo', 'Di', 'Mi', 'Do', 'Fr'].map((t, i) => (
                    <tr key={t}>
                      <th>{t}</th>
                      <td>{i < 3 && '✓'}</td>
                      <td>{i < 2 && '✓'}</td>
                      <td />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="al-p">
              <span>
                <Ahornblatt />
                Praxis Ahornblick
              </span>
              <b>Die ersten Tage nach der OP</b>
              <i />
              <i />
              <i className="k3" />
              <i />
              <i className="k3" />
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
