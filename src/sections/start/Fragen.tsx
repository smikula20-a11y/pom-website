import { Link } from 'react-router-dom'
import { reden, startFragen } from '../../content/site'
import { Aufklappen } from './Zeichen'

/** Häufige Fragen. <details> statt eigener Knöpfe: Die Antworten stehen auch zugeklappt im fertigen HTML
 *  (Suchmaschinen), und über den gemeinsamen Namen ist immer nur eine offen. */
export function Fragen() {
  return (
    <section className="w abstand faq" id="fragen">
      <div>
        <h2>Häufige Fragen</h2>
        <p className="kontakt">
          Deine ist nicht dabei? Ruf an oder schreib per{' '}
          <a className="text-link" href={reden.whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          :{' '}
          <a className="text-link zus" href={reden.telHref}>
            {reden.nummer}
          </a>
        </p>
      </div>
      <div className="faq-l">
        {startFragen.map((f, i) => (
          <details key={f.frage} name="startfragen" open={i === 0 ? true : undefined}>
            <summary>
              <h3>{f.frage}</h3>
              <Aufklappen />
            </summary>
            <p>
              {f.antwort}
              {f.link && (
                <>
                  {' '}
                  {f.link.href.startsWith('/') ? (
                    <Link className="text-link" to={f.link.href}>
                      {f.link.label}
                    </Link>
                  ) : (
                    <a className="text-link" href={f.link.href} target="_blank" rel="noopener noreferrer">
                      {f.link.label}
                    </a>
                  )}
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
