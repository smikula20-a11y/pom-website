import { Check, Minus, Plus, X } from 'lucide-react'
import { KnopfPaar } from '../components/KnopfPaar'
import { Container, Eyebrow, Reveal } from '../components/primitives'
import { HaeufigeFragen, Textlink, UnterseiteH2 } from '../components/Unterseite'
import { FinalCta } from '../sections/MidSections'
import {
  STAND,
  erfuellt,
  fragen,
  kopf,
  korrektur,
  legende,
  praxis,
  programme,
  quellen,
  regeln,
  tabelleH2,
  vorteile,
  zaehlbar,
  zahlen,
  zeilen,
  type Zellart,
  type Zelle,
} from '../content/vergleich'

/** Seite „Übungsplan-Software im Vergleich“ (Entwurf 14.12.2026, Aussehen nach Stefans Bildern Fassung 3).
 *  Alle Texte und Daten stehen in content/vergleich.ts, dort auch die Regeln für Angaben über andere Programme.
 *  Die große Tabelle gibt es zweimal im HTML: am PC als Tabelle, am Handy als eine Karte pro Programm
 *  (jeweils per CSS ein- und ausgeblendet). Ja, Nein und Teilweise stehen immer auch als Text da,
 *  für Vorleseprogramme und für Suchmaschinen. */

const wort: Record<Zellart, string> = { ja: 'Ja', nein: 'Nein', teils: 'Teilweise', offen: 'Nicht angegeben', text: '' }

function Zeichen({ art }: { art: Zellart }) {
  if (art === 'text') return null
  if (art === 'offen') return <span className="vgl-offen">nicht angegeben</span>
  const Icon = art === 'ja' ? Check : art === 'nein' ? X : Minus
  return (
    <span className={`vgl-zeichen vgl-zeichen--${art}`}>
      <Icon size={14} strokeWidth={3.2} aria-hidden="true" />
      <span className="vgl-nur-vorlesen">{wort[art]}</span>
    </span>
  )
}

function ZellInhalt({ zelle }: { zelle: Zelle }) {
  return (
    <span className={`vgl-zelle vgl-zelle--${zelle.art}`}>
      <Zeichen art={zelle.art} />
      {zelle.text && <span className="vgl-zelltext">{zelle.text}</span>}
    </span>
  )
}

export default function UebungsplanSoftwareVergleich() {
  return (
    <main>
      {/* 1 · Kopf mit Kennzahlen */}
      <section className="vgl-kopf">
        <Container className="section">
          <Eyebrow tone="on-olive">
            {kopf.eyebrow} · Stand <time dateTime={STAND.iso}>{STAND.lang}</time>
          </Eyebrow>
          <h1 className="unterseite-h1 vgl-h1">{kopf.h1}</h1>
          <p className="vgl-lead">{kopf.lead}</p>
          <div className="vgl-zahlen">
            {zahlen.map((z) => (
              <div key={z.zahl} className="vgl-zahl">
                <strong>{z.zahl}</strong>
                <span>{z.text}</span>
              </div>
            ))}
          </div>
          <KnopfPaar stelle="vergleich-kopf" aufOlive style={{ marginTop: 34 }} />
        </Container>
      </section>

      {/* 2 · Drei Vorteile */}
      <section style={{ background: '#fff' }}>
        <Container className="section">
          <Reveal>
            <Eyebrow>Kurz gesagt</Eyebrow>
            <UnterseiteH2>Drei Gründe für Place of Motion</UnterseiteH2>
          </Reveal>
          <div className="grid-3" style={{ marginTop: 36 }}>
            {vorteile.map((v, i) => (
              <Reveal key={v.titel} delay={i * 0.08} style={{ height: '100%' }}>
                <div className="unterseite-karte">
                  <span className="vgl-nummer" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{v.titel}</h3>
                  <p>{v.text}</p>
                  {'link' in v && <Textlink {...v.link} />}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 · Die große Tabelle */}
      <section style={{ background: 'var(--pom-stone-bg)' }}>
        <Container className="section" style={{ maxWidth: 1320 }}>
          <Eyebrow>Punkt für Punkt</Eyebrow>
          <UnterseiteH2>{tabelleH2}</UnterseiteH2>
          <ul className="vgl-legende">
            {legende.map((l) => (
              <li key={l.art}>
                {l.art === 'offen' ? <span className="vgl-offen">nicht angegeben</span> : <Zeichen art={l.art} />}
                <span>{l.text}</span>
              </li>
            ))}
          </ul>

          {/* PC: Tabelle */}
          <div className="vgl-tabelle-rahmen">
            <table className="vgl-tabelle">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="vgl-nur-vorlesen">Punkt</span>
                  </th>
                  {programme.map((p) => (
                    <th key={p.name} scope="col" className={p.wir ? 'ist-wir' : undefined}>
                      {p.wir && <span className="vgl-unser">Unser Programm</span>}
                      <span className="vgl-name">{p.name}</span>
                      <span className="vgl-sitz">{p.sitz}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zeilen.map((z) => (
                  <tr key={z.punkt}>
                    <th scope="row">{z.punkt}</th>
                    {z.zellen.map((zelle, i) => (
                      <td key={programme[i].name} className={programme[i].wir ? 'ist-wir' : undefined}>
                        <ZellInhalt zelle={zelle} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Erfüllte Punkte von {zaehlbar}</th>
                  {programme.map((p, i) => (
                    <td key={p.name} className={p.wir ? 'ist-wir' : undefined}>
                      <strong>{erfuellt[i]}</strong>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Handy: eine Karte pro Programm zum Aufklappen, unsere ist beim Laden offen. Der Inhalt steht
              auch zugeklappt vollständig im fertigen HTML. */}
          <div className="vgl-karten">
            {programme.map((p, i) => (
              <details key={p.name} className={p.wir ? 'vgl-pk ist-wir' : 'vgl-pk'} open={p.wir ? true : undefined}>
                <summary>
                  <div>
                    {p.wir && <span className="vgl-unser">Unser Programm</span>}
                    <h3>{p.name}</h3>
                    <span className="vgl-sitz">{p.sitz}</span>
                  </div>
                  <div className="vgl-pk-summe">
                    <strong>{erfuellt[i]}</strong>
                    <span>von {zaehlbar} Punkten</span>
                  </div>
                  <span className="unterseite-klapp-symbol" aria-hidden="true">
                    <Plus size={18} strokeWidth={2.6} />
                  </span>
                </summary>
                <dl>
                  {zeilen.map((z) => (
                    <div key={z.punkt}>
                      <dt>{z.punkt}</dt>
                      <dd>
                        <ZellInhalt zelle={z.zellen[i]} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
          <p className="vgl-stand">
            Stand der Angaben: <time dateTime={STAND.iso}>{STAND.lang}</time>. Quellen und Regeln stehen weiter unten.
          </p>
          <KnopfPaar stelle="vergleich-tabelle" style={{ marginTop: 30 }} />
        </Container>
      </section>

      {/* 4 · Praxisprogramme */}
      <section style={{ background: '#fff' }}>
        <Container className="section">
          <Reveal>
            <Eyebrow>Praxissoftware</Eyebrow>
            <UnterseiteH2>{praxis.h2}</UnterseiteH2>
            <p className="unterseite-text" style={{ maxWidth: 760 }}>
              {praxis.lead}
            </p>
          </Reveal>
          <div className="unterseite-tabelle-rahmen">
            <table className="unterseite-tabelle vgl-praxis">
              <thead>
                <tr>
                  {praxis.spalten.map((s) => (
                    <th key={s} scope="col">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {praxis.zeilen.map((z) => (
                  <tr key={z.name}>
                    <th scope="row">{z.name}</th>
                    <td data-spalte={praxis.spalten[1]}>{z.ueber}</td>
                    <td data-spalte={praxis.spalten[2]}>{z.kosten}</td>
                    <td data-spalte={praxis.spalten[3]}>{z.brauchen}</td>
                  </tr>
                ))}
                <tr className="ist-wir">
                  <th scope="row">
                    <span className="vgl-unser">Unser Programm</span>
                    {praxis.wir.name}
                    <span className="vgl-sitz">{praxis.wir.zusatz}</span>
                  </th>
                  <td data-spalte={praxis.spalten[1]}>{praxis.wir.ueber}</td>
                  <td data-spalte={praxis.spalten[2]}>{praxis.wir.kosten}</td>
                  <td data-spalte={praxis.spalten[3]}>{praxis.wir.brauchen}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 5 · Häufige Fragen */}
      <section style={{ background: 'var(--pom-stone-bg)' }}>
        <Container className="section">
          <HaeufigeFragen fragen={fragen} />
        </Container>
      </section>

      {/* 6 · So haben wir verglichen */}
      <section style={{ background: '#fff' }}>
        <Container className="section">
          <Eyebrow>Regeln und Quellen</Eyebrow>
          <UnterseiteH2>So haben wir verglichen</UnterseiteH2>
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
                Alle Seiten abgerufen am <time dateTime={STAND.iso}>{STAND.lang}</time>.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 7 · Abschluss wie auf der Startseite */}
      <FinalCta />
    </main>
  )
}
