import { useState } from 'react'
import { useKennung } from '../../components/kennung'
import { tarife } from '../../content/site'
import { KnopfLink } from './Knoepfe'
import { Haken, Minus } from './Zeichen'

function Punkte({ punkte, ohne }: { punkte: readonly string[]; ohne?: string }) {
  return (
    <ul className="haken">
      {punkte.map((p) => (
        <li key={p}>
          <Haken />
          {p}
        </li>
      ))}
      {ohne && (
        <li className="n">
          <Minus />
          {ohne}
        </li>
      )}
    </ul>
  )
}

/** Zweiter Weg ohne Gespräch, direkt zur Kasse. */
function Direkt({ href, stelle, label }: { href: string; stelle: string; label: string }) {
  const kennung = useKennung()
  return (
    <a className="direkt" href={kennung(href, stelle)} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  )
}

export function Preise() {
  const [jaehrlich, setJaehrlich] = useState(true)
  const { basic, pro, foundingMember, fussnote } = tarife
  const zahlweise = jaehrlich ? pro.jaehrlich : pro.monatlich
  const { gesamt, frei } = foundingMember.plaetze
  const vergeben = gesamt - frei

  return (
    <section className="w abstand" id="preise">
      <div className="preis-kopf">
        <h2>
          Starte kostenlos.
          <br />
          Wachse, wenn du bereit&nbsp;bist.
        </h2>
        <div className="um" role="group" aria-label="PRO monatlich oder jährlich zahlen">
          <button
            type="button"
            className={jaehrlich ? 'an' : undefined}
            aria-pressed={jaehrlich}
            onClick={() => setJaehrlich(true)}
          >
            Jährlich, 2 Monate gratis
          </button>
          <button
            type="button"
            className={jaehrlich ? undefined : 'an'}
            aria-pressed={!jaehrlich}
            onClick={() => setJaehrlich(false)}
          >
            Monatlich
          </button>
        </div>
      </div>

      <div className="tarife">
        <article className="tarif basic">
          <h3>{basic.name}</h3>
          <div className="p">{basic.preis} €</div>
          <p className="u">{basic.zusatz}</p>
          <Punkte punkte={basic.punkte} ohne={basic.ohne} />
          <KnopfLink href={basic.knopf.href} stelle="preiskarte-basic" art="rand">
            {basic.knopf.label}
          </KnopfLink>
        </article>

        <article className="tarif profi">
          <h3>{pro.name}</h3>
          <div className="p">
            {zahlweise.preis} € <small>im Monat</small>
          </div>
          <p className="u">{zahlweise.zusatz}</p>
          <span className="garantie">{pro.garantie}</span>
          <Punkte punkte={pro.punkte} />
          <KnopfLink href={pro.knopf.href} stelle="preiskarte-pro" art="dunkel">
            {pro.knopf.label}
          </KnopfLink>
          <Direkt href={zahlweise.kasse} stelle="preiskarte-pro" label={pro.direkt.label} />
          <p className="hin">{pro.direkt.zeile}</p>
        </article>

        <article className="tarif fm">
          <h3>{foundingMember.name}</h3>
          <div className="p">
            {foundingMember.preis} € <small>im Monat</small>
          </div>
          <p className="u">{foundingMember.zusatz}</p>
          <div className="plaetze" role="img" aria-label={`${vergeben} von ${gesamt} Plätzen vergeben, ${frei} frei`}>
            {Array.from({ length: gesamt }, (_, i) => (
              <i className={i >= vergeben ? 'frei' : undefined} key={i} />
            ))}
          </div>
          <Punkte
            punkte={[`Nur noch ${frei} von ${gesamt} Plätzen frei`, ...foundingMember.punkte]}
            ohne={foundingMember.ohne}
          />
          <KnopfLink href={foundingMember.knopf.href} stelle="preiskarte-founding-member" art="rand">
            {foundingMember.knopf.label}
          </KnopfLink>
          <Direkt
            href={foundingMember.direkt.href}
            stelle="preiskarte-founding-member"
            label={foundingMember.direkt.label}
          />
        </article>
      </div>
      <p className="fuss-preis">{fussnote}</p>
    </section>
  )
}
