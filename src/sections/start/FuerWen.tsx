import { Link } from 'react-router-dom'
import { useKennung } from '../../components/kennung'
import { cta, founder } from '../../content/site'

/** Für wen, daneben der Gründer. Gruppenpraxis bewusst ohne Preis (Stefan 23.11.2026, Notion STAMM §3.8). */
export function FuerWen() {
  const kennung = useKennung()
  return (
    <section className="wen">
      <div className="w abstand wer">
        <div>
          <h2>Passt für eine Person und fürs ganze Haus.</h2>
          <ul className="wer-liste">
            <li>
              <h3>Einzelpraxis</h3>
              <p>
                Für Physio- und Ergotherapeut:innen. Du registrierst dich und startest sofort, im Browser am PC und am
                Handy.
              </p>
            </li>
            <li>
              <h3>Gruppenpraxis</h3>
              <p>
                Ihr bekommt ein eigenes Angebot fürs Team.{' '}
                <a
                  className="text-link"
                  href={kennung(cta.primary.href, 'tuer-gruppenpraxis')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cta.primary.label}
                </a>
              </p>
            </li>
            <li>
              <h3>Krankenhaus, Reha- oder Therapiezentrum</h3>
              <p>
                Eigene Zugänge fürs Team.{' '}
                <Link className="text-link" to="/einrichtungen">
                  Alles für Einrichtungen
                </Link>
              </p>
            </li>
          </ul>
        </div>
        <div className="gruender" id="gruender">
          <h3>{founder.heading}</h3>
          <blockquote>{founder.paragraph}</blockquote>
          <p className="unter">{founder.signature}</p>
          <div className="presse">
            <span>{founder.pressLabel}</span>
            {founder.press.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer">
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
