import { useState } from 'react'
import { AbspielZeichen, AnhaltenKnopf, Film } from './Film'
import { BEISPIEL_PRAXIS } from './logo'
import { Ahornblatt, Handy, HandyKopf, HandyZeile, MUSTERPLAN, praxisFarbe } from './Muster'

/** Beispiele: die Kurzclips „Rücken verstehen“ aus der App (src/constants.ts, COURSES). */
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
  const [clip, setClip] = useState<(typeof CLIPS)[number]>(CLIPS[0])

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
          <div className="al-bild" style={{ backgroundImage: `url(${bild(clip.id)})` }} />
          <p className="al-frage">
            <b>{clip.frage}</b>
            <span>1 Min.</span>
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
                <button
                  type="button"
                  key={c.id}
                  aria-pressed={c.id === clip.id}
                  onClick={() => {
                    setClip(c)
                    setReiter('kurse')
                  }}
                >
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
                <button type="button" key={r.id} aria-pressed={r.id === reiter} onClick={() => setReiter(r.id)}>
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
              <>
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
              </>
            )}
            {reiter === 'kurse' && (
              <div className="al-k">
                <div className="al-kb" style={{ backgroundImage: `url(${bild(clip.id)})` }}>
                  <i>
                    <AbspielZeichen />
                  </i>
                </div>
                <small>
                  <b>Edukation</b> · 1 Min.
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
            <button type="button" className="text-link" onClick={() => setReiter('unterlagen')}>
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
