import { useId, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Auftritt, PlanUebung } from '../../content/plan'
import { TIPPS_ZUSTIMMUNG } from '../../content/tipps'
import { usePlanAdresse } from './planAdresse'
import type { PlanPost, Versand } from './planPost'
import { QrCode } from './QrCode'

/**
 * Den fertigen Plan mitnehmen: E-Mail-Adresse eingeben, dann erscheint sofort der QR-Code und die
 * Mail mit dem PDF geht raus. Stefan 25.12.2026: Diese Mail ist der Lead-Magnet.
 */
export function PlanSchicken({
  zeilen,
  auftritt,
  post,
}: {
  zeilen: PlanUebung[]
  auftritt: Auftritt
  post: PlanPost
}) {
  const versand = post.versandFuer(zeilen, auftritt)
  return (
    <>
      {post.frei && <Code zeilen={zeilen} auftritt={auftritt} />}
      {versand.art === 'offen' ? (
        <Formular
          post={post}
          fehler={versand.fehler}
          mitLogo={auftritt.art === 'bild'}
          schicke={(betreff) => post.schicke(zeilen, auftritt, betreff)}
        />
      ) : (
        <Stand versand={versand} post={post} />
      )}
    </>
  )
}

function Formular({
  post,
  fehler,
  mitLogo,
  schicke,
}: {
  post: PlanPost
  fehler?: string
  mitLogo: boolean
  schicke: (betreff: string) => void
}) {
  const id = useId()
  function abschicken(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    schicke(String(new FormData(e.currentTarget).get('betreff') ?? ''))
  }
  return (
    <form className="mit" noValidate onSubmit={abschicken}>
      <label className="look-t" htmlFor={id}>
        {post.frei ? 'Den Plan als PDF per E-Mail holen' : 'Hol dir deinen Plan aufs Handy und als PDF.'}
      </label>
      {!post.frei && <p className="look-h">Am Handy öffnest du ihn sofort, das PDF kommt per Mail.</p>}
      <div className="look-e">
        <input
          id={id}
          type="email"
          name="mail"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Deine E-Mail-Adresse"
          value={post.mail}
          onChange={(e) => post.tippe(e.target.value)}
          aria-invalid={fehler ? true : undefined}
          aria-describedby={`${id}-hinweis`}
        />
        <button type="submit" className="k k-oliv">
          Plan schicken
        </button>
      </div>
      {/* Falle für Programme, die jedes Feld ausfüllen (api/plan-mail.ts). */}
      <input className="falle" type="text" name="betreff" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id={`${id}-hinweis`} className={fehler ? 'fehl' : 'look-h'} aria-live="polite">
        {fehler ?? (
          <>
            Deine Adresse{mitLogo && ' und dein Logo'} nutzen wir nur für diese eine Mail.{' '}
            <Link to="/datenschutz">Datenschutz</Link>
          </>
        )}
      </p>
      <label className="zustimmung">
        <input type="checkbox" checked={post.tipps} onChange={(e) => post.setTipps(e.target.checked)} />
        <span>{TIPPS_ZUSTIMMUNG}</span>
      </label>
    </form>
  )
}

function Code({ zeilen, auftritt }: { zeilen: PlanUebung[]; auftritt: Auftritt }) {
  const adresse = usePlanAdresse(zeilen, auftritt)
  return (
    <>
      <div className="scan">
        <QrCode adresse={adresse} beschreibung="QR-Code, der diesen Plan am Handy öffnet" />
        <div>
          <b>Scann den Code mit deinem Handy.</b>
          <p>Dein Plan öffnet sich sofort, so wie bei deinen Patient:innen.</p>
          <a className="k k-oliv" href={adresse} target="_blank" rel="noopener">
            Meinen Plan öffnen
          </a>
          <a className="weg-l" href={adresse} target="_blank" rel="noopener">
            Hier am Bildschirm öffnen
          </a>
        </div>
      </div>
      {auftritt.art === 'bild' && (
        <p className="scan-h">Dein Logo steht im PDF. Am Handy stehen dein Name und deine Farbe.</p>
      )}
    </>
  )
}

function Stand({ versand, post }: { versand: Exclude<Versand, { art: 'offen' }>; post: PlanPost }) {
  return (
    <div className="stand" role="status">
      {versand.art === 'laeuft' && <p>Die Mail mit deinem PDF geht gerade raus.</p>}
      {versand.art === 'raus' && (
        <p>
          Dein PDF ist unterwegs an <b>{post.mail.trim()}</b>. Nichts da? Schau im Spam-Ordner nach.
          {post.tipps && ' Für die Tipps bestätige bitte noch den Knopf in der Mail.'}
        </p>
      )}
      {versand.art === 'nurPdf' && (
        <>
          <p>Die Mail ging gerade nicht raus. Dein PDF bekommst du gleich hier.</p>
          <a className="k k-rand" href={versand.pdf} download="Dein-Uebungsplan.pdf">
            PDF laden
          </a>
        </>
      )}
    </div>
  )
}
