import type { ReactNode } from 'react'
import { stimmen, type Stimme } from '../../content/site'
import { Terminkarte, Woche, Zeituhr, Zettel } from './ZehnBilder'

const TERMIN_MINUTEN = 30
const HEIMUEBUNGEN_MINUTEN = 10

/** Hinterlegt den wichtigsten Satz der Stimme farbig, der Wortlaut bleibt unverändert. */
function mitMarkierung({ text, hervorgehoben }: Stimme): ReactNode {
  const [davor, danach] = text.split(hervorgehoben)
  return (
    <>
      „{davor}
      <mark>{hervorgehoben}</mark>
      {danach}“
    </>
  )
}

function Zitat({ stimme, className }: { stimme: Stimme; className: string }) {
  return (
    <figure className={`stimme ${className}`}>
      {stimme.sterne && (
        <div className="sterne" role="img" aria-label={`${stimme.sterne} von 5 Sternen in dieser Google-Bewertung`}>
          {Array.from({ length: stimme.sterne }, (_, i) => (
            <svg viewBox="0 0 22 22" aria-hidden="true" key={i}>
              <path d="M11 1.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.5l-5.9 3.1 1.2-6.5L1.5 8.5l6.6-.9z" />
            </svg>
          ))}
        </div>
      )}
      <blockquote>{mitMarkierung(stimme)}</blockquote>
      <figcaption>
        <b>{stimme.name}</b>
        <span>
          {stimme.rolle}
          {stimme.quelle && (
            <>
              ,{' '}
              <a className="text-link" href={stimme.quelle.href} target="_blank" rel="noopener noreferrer">
                {stimme.quelle.label}
              </a>
            </>
          )}
        </span>
      </figcaption>
    </figure>
  )
}

/** Das Problem in Minuten und in drei Bildern, darunter zwei Stimmen aus der Praxis. */
export function ZehnMinuten() {
  return (
    <section className="w abstand">
      <div className="zehn">
        <h2>Heimübungen kosten dich pro Patient zehn Minuten, die keiner zahlt.</h2>
      </div>
      <div className="zm">
        <div className="zm-uhr">
          <Zeituhr heimuebungen={HEIMUEBUNGEN_MINUTEN} />
          <div className="zm-text">
            <span>Ein Termin mit {TERMIN_MINUTEN} Minuten</span>
            <span>Davon {HEIMUEBUNGEN_MINUTEN} für Heimübungen</span>
          </div>
        </div>
        <ul className="punkte">
          <li>
            <p>
              <b>Zettel verschwinden.</b> Sie werden vergessen, verlegt oder falsch umgesetzt.
            </p>
            <div className="zm-b" aria-hidden="true">
              <Zettel />
            </div>
          </li>
          <li>
            <p>
              <b>Motivation hält nicht.</b> Patienten gehen motiviert raus und sind nach 3&nbsp;Tagen wieder
              passiv.
            </p>
            <div className="zm-b" aria-hidden="true">
              <Woche />
            </div>
          </li>
          <li>
            <p>
              <b>Dein Wissen bleibt in der Praxis.</b> Nach dem Therapieende fällt der Patient weg.
            </p>
            <div className="zm-b" aria-hidden="true">
              <Terminkarte />
            </div>
          </li>
        </ul>
      </div>
      <div className="stimmen">
        <h2 className="nur-vorlesen">Was Kolleg:innen sagen</h2>
        <Zitat stimme={stimmen.google} className="eins" />
        <Zitat stimme={stimmen.rueckmeldung} className="zwei" />
      </div>
    </section>
  )
}
