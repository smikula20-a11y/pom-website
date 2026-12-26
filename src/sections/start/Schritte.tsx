import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { UEBUNGEN_GESAMT, uebung } from '../../content/uebungen'
import { AnhaltenKnopf, Film } from './Film'
import { BEISPIEL_PRAXIS } from './logo'
import { Blatt, Handy, MUSTERPLAN, UebungsBild, praxisFarbe } from './Muster'
import { usePlanAdresse } from './planAdresse'
import { QrCode } from './QrCode'
import { HakenRund, PlusRund } from './Zeichen'

const KACHELN = [
  { uebung: uebung('a144'), name: 'Brücke mit Loop', drin: true },
  { uebung: uebung('a165'), name: 'Breite Kniebeuge', drin: false },
  { uebung: uebung('a202'), name: 'Waage mit Kurzhantel', drin: false },
]

function Beschreibung({
  nr,
  titel,
  children,
  link,
}: {
  nr: number
  titel: string
  children: ReactNode
  link?: ReactNode
}) {
  return (
    <div className="s-t">
      <i>{nr}</i>
      <div>
        <h3>{titel}</h3>
        <p>{children}</p>
        {link}
      </div>
    </div>
  )
}

/** Drei Schritte mit echtem Video: antippen, mitgeben, zuhause mitmachen. */
export function Schritte() {
  const beispielplan = usePlanAdresse(MUSTERPLAN, BEISPIEL_PRAXIS)
  return (
    <section className="w abstand schritte" id="so-funktionierts">
      <h2>Drei Schritte von der Praxis ins Wohnzimmer.</h2>
      <div className="sch">
        <article>
          <div className="s-b s-eins" aria-hidden="true">
            <div className="s-app">
              <div className="s-chips">
                <b>Hüfte</b>
                <i>Knie</i>
                <i>Rücken</i>
                <i>Schulter</i>
                <i>Hand</i>
              </div>
              <div className="s-kk">
                <div className="s-kt an">
                  <div className="film-h" style={{ backgroundImage: 'url(/medien/a209.webp)' }}>
                    <Film src="/medien/a209.mp4" />
                  </div>
                  <b>Einbeinige Brücke</b>
                  <u>
                    <HakenRund />
                  </u>
                </div>
                {KACHELN.map((k) => (
                  <div className={k.drin ? 's-kt an' : 's-kt'} key={k.uebung.id}>
                    <UebungsBild uebung={k.uebung} />
                    <b>{k.name}</b>
                    <u>{k.drin ? <HakenRund /> : <PlusRund />}</u>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Beschreibung
            nr={1}
            titel="Übungen antippen"
            link={
              <Link className="text-link" to="/#uebungen">
                Alle Übungen ansehen
              </Link>
            }
          >
            {UEBUNGEN_GESAMT} Übungen, jede mit Video.
          </Beschreibung>
        </article>

        <article>
          <div className="s-b s-zwei" aria-hidden="true" style={praxisFarbe(BEISPIEL_PRAXIS.farbe)}>
            <Blatt auftritt={BEISPIEL_PRAXIS} zeilen={MUSTERPLAN} />
            <Handy className="kam">
              <div className="kam-b">
                <QrCode adresse={beispielplan} />
                <svg className="scan-e" viewBox="0 0 100 100">
                  <path d="M1 17V7a6 6 0 0 1 6-6h10M83 1h10a6 6 0 0 1 6 6v10M99 83v10a6 6 0 0 1-6 6H83M17 99H7a6 6 0 0 1-6-6V83" />
                </svg>
              </div>
              <div className="kam-l">Übungsplan öffnen</div>
              <div className="kam-a">
                <i />
              </div>
            </Handy>
          </div>
          <Beschreibung nr={2} titel="Plan mitgeben">
            Noch im Termin: als Ausdruck, per <span className="zus">QR-Code</span> oder als Link über WhatsApp, SMS oder
            E-Mail. Der Plan bleibt erreichbar, bis du ihn deaktivierst oder löschst.
          </Beschreibung>
        </article>

        <article className="s-film">
          <div className="s-b s-drei">
            <Film
              src="/medien/wohnzimmer.mp4"
              srcHandy="/medien/wohnzimmer-handy.mp4"
              beschreibung="Eine Frau macht die Übung Bird Dog im Wohnzimmer, das Handy mit dem Plan steht daneben"
            />
            <AnhaltenKnopf />
            <small>Raum mit KI erstellt</small>
          </div>
          <Beschreibung nr={3} titel="Zuhause mitmachen">
            Der Plan öffnet sich im Browser, das Video läuft mit. Keine App, kein Konto, kein Passwort.
          </Beschreibung>
        </article>
      </div>
    </section>
  )
}
