import { Link } from 'react-router-dom'
import { footer, reden } from '../content/site'

/** Dunkle Fußzeile aller Seiten. */
export function Footer() {
  return (
    <div className="seite">
      <footer className="fuss" id="kontakt">
        <div className="w">
          <div>
            <span className="marke">
              <img src="/logos/pom-olive-icon.svg" alt="" />
              <img src="/logos/pom-slate-wortmark.svg" alt="Place of Motion" />
            </span>
            <p>{footer.tagline}</p>
            <p>
              {footer.praxis.text}{' '}
              <a className="praxis" href={footer.praxis.href}>
                {footer.praxis.label}
              </a>
            </p>
          </div>
          <nav aria-label="Mehr lesen">
            <b>Mehr lesen</b>
            {footer.pages.map((s) => (
              <Link key={s.href} to={s.href}>
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="kon">
            <b>Kontakt</b>
            <a href={reden.telHref}>{reden.nummer}</a>
            <a href={reden.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`mailto:${footer.address.email}`}>{footer.address.email}</a>
          </div>
          <nav aria-label="Rechtliches">
            <b>Rechtliches</b>
            {footer.legal.map((s) => (
              <Link key={s.href} to={s.href}>
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
