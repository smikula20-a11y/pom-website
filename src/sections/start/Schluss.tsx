import { reden } from '../../content/site'
import { Knopfpaar } from './Knoepfe'

export function Schluss() {
  return (
    <section className="schluss" id="final-cta">
      <div className="w">
        <h2>Zwanzig Minuten, dann weißt du, ob es zu dir passt.</h2>
        <div>
          <Knopfpaar stelle="schluss" zeile="Per Videocall, unverbindlich" />
          <p className="tel-z">
            Lieber kurz telefonieren?{' '}
            <a className="text-link" href={reden.telHref}>
              {reden.nummer}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
