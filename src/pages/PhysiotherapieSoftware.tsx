import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Container, Eyebrow, Reveal } from '../components/primitives'
import { HaeufigeFragen, UnterseiteH2 } from '../components/Unterseite'
import { Zeichen, ZellInhalt } from '../components/Vergleichszelle'
import { FinalCta } from '../sections/MidSections'
import { cta } from '../content/site'
import { erfuellt, korrektur, zaehlbar } from '../content/vergleich'
import {
  STAND,
  aufgabe2,
  aufgaben,
  fragen,
  gruppen,
  kombinationen,
  kopf,
  programme,
  quellen,
  regeln,
  schluss,
  spalten,
  tabelle,
  wir,
} from '../content/physiotherapieSoftware'

/** Seite „Physiotherapie-Software in Österreich“ (15.12.2026, Aussehen nach den Bildern, die Stefan gesehen hat).
 *  Texte und Daten stehen in content/physiotherapieSoftware.ts. Die Tabelle gibt es wie auf der
 *  Vergleichsseite zweimal: am PC als Tabelle, am Handy als eine Karte pro Programm. */

const Stand = () => <time dateTime={STAND.iso}>{STAND.lang}</time>

export default function PhysiotherapieSoftware() {
  const { verwaltung, uebungen } = aufgaben
  return (
    <main>
      {/* 1 · Kopf mit den zwei Aufgaben */}
      <section className="vgl-kopf">
        <Container className="section">
          <Eyebrow tone="on-olive">
            {kopf.eyebrow} · Stand <Stand />
          </Eyebrow>
          <h1 className="unterseite-h1 vgl-h1">{kopf.h1}</h1>
          <p className="vgl-lead">{kopf.lead}</p>
          <div className="psw-zwei">
            <div className="psw-karte">
              <span className="psw-schritt">{verwaltung.schritt}</span>
              <h2>{verwaltung.titel}</h2>
              <p>{verwaltung.text}</p>
              <p className="psw-namen">{verwaltung.namen}</p>
            </div>
            <div className="psw-karte psw-karte--wir">
              <span className="psw-schritt">{uebungen.schritt}</span>
              <h2>{uebungen.titel}</h2>
              <ul className="psw-liste">
                {uebungen.punkte.map((p) => (
                  <li key={p}>
                    <Zeichen art="ja" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button href={cta.secondary.href} size="lg" uppercase={false} external>
                {cta.secondary.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 · Tabelle */}
      <section style={{ background: 'var(--pom-stone-bg)' }}>
        <Container className="section" style={{ maxWidth: 1320 }}>
          <Eyebrow>{tabelle.eyebrow}</Eyebrow>
          <UnterseiteH2>{tabelle.h2}</UnterseiteH2>
          <p className="unterseite-text" style={{ maxWidth: 780 }}>
            {tabelle.lead}
          </p>

          {/* PC: Tabelle */}
          <div className="vgl-tabelle-rahmen">
            <table className="vgl-tabelle psw-tabelle">
              <thead>
                <tr className="psw-gruppe">
                  <td />
                  {gruppen.map((g, i) => (
                    <th key={g} scope="colgroup" colSpan={3} className={i === 1 ? 'psw-patient' : undefined}>
                      {g}
                    </th>
                  ))}
                </tr>
                <tr>
                  <th scope="col">
                    <span className="vgl-nur-vorlesen">Programm</span>
                  </th>
                  {spalten.map((s) => (
                    <th key={s.titel} scope="col" className={s.gruppe === 1 ? 'psw-patient' : undefined}>
                      {s.titel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {programme.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">
                      <span className="vgl-name">{p.name}</span>
                      <span className="vgl-sitz">{p.sitz}</span>
                    </th>
                    {p.zellen.map((z, i) => (
                      <td key={spalten[i].titel} className={spalten[i].gruppe === 1 ? 'psw-patient' : undefined}>
                        <ZellInhalt zelle={z} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="psw-wir">
                  <th scope="row">
                    <span className="vgl-unser">Unser Programm</span>
                    <span className="vgl-name">{wir.name}</span>
                    <span className="vgl-sitz">{wir.sitz}</span>
                  </th>
                  <td>
                    <ZellInhalt zelle={wir.preis} />
                  </td>
                  <td colSpan={2} className="psw-bleibt">
                    {wir.verwaltung}
                  </td>
                  {wir.zellen.map((z, i) => (
                    <td key={spalten[i + 3].titel}>
                      <ZellInhalt zelle={z} />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Handy: unsere Karte offen, die anderen zum Aufklappen. Der Inhalt steht auch zugeklappt im HTML. */}
          <div className="vgl-karten">
            {programme.map((p) => (
              <details key={p.name} className="vgl-pk">
                <summary>
                  <div>
                    <h3>{p.name}</h3>
                    <span className="vgl-sitz">{p.sitz}</span>
                    <span className="psw-pk-preis">{p.zellen[0].text}</span>
                  </div>
                  <span className="unterseite-klapp-symbol" aria-hidden="true">
                    <Plus size={18} strokeWidth={2.6} />
                  </span>
                </summary>
                <dl>
                  {spalten.map((s, i) => (
                    <div key={s.titel}>
                      <dt>{s.titel}</dt>
                      <dd>
                        <ZellInhalt zelle={p.zellen[i]} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
            <details className="vgl-pk ist-wir" open>
              <summary>
                <div>
                  <span className="vgl-unser">Unser Programm</span>
                  <h3>{wir.name}</h3>
                  <span className="vgl-sitz">{wir.sitz}</span>
                </div>
                <span className="unterseite-klapp-symbol" aria-hidden="true">
                  <Plus size={18} strokeWidth={2.6} />
                </span>
              </summary>
              <dl>
                <div>
                  <dt>Preis im Monat</dt>
                  <dd>
                    <ZellInhalt zelle={wir.preis} />
                  </dd>
                </div>
                <div>
                  <dt>Verwaltung und Abrechnung</dt>
                  <dd className="psw-bleibt">{wir.verwaltung}</dd>
                </div>
                {wir.zellen.map((z, i) => (
                  <div key={spalten[i + 3].titel}>
                    <dt>{spalten[i + 3].titel}</dt>
                    <dd>
                      <ZellInhalt zelle={z} />
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
          <p className="vgl-stand">
            {tabelle.hinweis} Stand: <Stand />.
          </p>
        </Container>
      </section>

      {/* 3 · Aufgabe 2: Place of Motion */}
      <section style={{ background: '#fff' }}>
        <Container className="section">
          <Reveal>
            <Eyebrow>{aufgabe2.eyebrow}</Eyebrow>
            <UnterseiteH2>{aufgabe2.h2}</UnterseiteH2>
            <p className="unterseite-text" style={{ maxWidth: 780 }}>
              {aufgabe2.lead}
            </p>
          </Reveal>
          <div className="grid-3" style={{ marginTop: 36 }}>
            {aufgabe2.karten.map((k, i) => (
              <Reveal key={k.titel} delay={i * 0.08} style={{ height: '100%' }}>
                <div className="unterseite-karte">
                  <span className="vgl-nummer" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{k.titel}</h3>
                  <p>{k.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="psw-verweis">
            <div>
              <strong>
                {erfuellt[0]} von {zaehlbar} Punkten erfüllt
              </strong>
              <span>{aufgabe2.verweis}</span>
            </div>
            <Link className="btn btn--primary btn--lg btn--caps-off" to="/uebungsplan-software-vergleich">
              Zum Vergleich
              <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 4 · Kombinationen */}
      <section style={{ background: 'var(--pom-stone-bg)' }}>
        <Container className="section">
          <Eyebrow>{kombinationen.eyebrow}</Eyebrow>
          <UnterseiteH2>{kombinationen.h2}</UnterseiteH2>
          <div className="psw-gitter">
            {kombinationen.karten.map((k) => (
              <div key={k.titel} className="psw-kombi">
                <h3>{k.titel}</h3>
                <div className="psw-zeile">
                  <span>Verwaltung</span>
                  <p>{k.verwaltung}</p>
                </div>
                <div className="psw-zeile psw-zeile--wir">
                  <span>Übungspläne</span>
                  <p>
                    <strong>{k.pom}</strong>
                    {k.pomText}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="vgl-stand">
            {kombinationen.hinweis} Stand: <Stand />.
          </p>
        </Container>
      </section>

      {/* 5 · Häufige Fragen */}
      <section style={{ background: '#fff' }}>
        <Container className="section">
          <HaeufigeFragen fragen={fragen} />
        </Container>
      </section>

      {/* 6 · Regeln und Quellen */}
      <section style={{ background: 'var(--pom-stone-bg)' }}>
        <Container className="section">
          <Eyebrow>Regeln und Quellen</Eyebrow>
          <UnterseiteH2>Woher die Angaben stammen</UnterseiteH2>
          <div className="vgl-zwei">
            <div className="unterseite-karte">
              <h3>Unsere Regeln</h3>
              {regeln.map((r) => (
                <p key={r} className="vgl-absatz">
                  {r}
                </p>
              ))}
              <p className="vgl-absatz">
                {korrektur.text} <a href={`mailto:${korrektur.email}`}>{korrektur.email}</a>
              </p>
            </div>
            <div className="unterseite-karte">
              <h3>Quellen</h3>
              <ul className="vgl-quellen">
                {quellen.map((q) => (
                  <li key={q.name}>
                    <strong>{q.name}</strong>
                    <span>
                      {q.links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && ', '}
                          {l.href.startsWith('http') ? (
                            <a href={l.href} target="_blank" rel="noopener noreferrer">
                              {l.label}
                            </a>
                          ) : (
                            <a href={l.href}>{l.label}</a>
                          )}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="vgl-stand" style={{ marginTop: 14 }}>
                Alle Seiten abgerufen am <Stand />.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 7 · Abschluss */}
      <FinalCta heading={schluss.heading} text={schluss.text} />
    </main>
  )
}
