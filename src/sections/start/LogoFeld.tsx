import { useId } from 'react'
import type { LogoZustand } from './logo'

/** Knopf zum Hochladen des Logos. Das Bild bleibt im Browser. */
export function LogoHochladen({ logo, text, danach }: { logo: LogoZustand; text: string; danach?: () => void }) {
  return (
    <label className="hoch">
      {text}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={(e) => {
          void logo.ausDatei(e.target.files?.[0]).then((geklappt) => geklappt && danach?.())
          // Dieselbe Datei soll sich ein zweites Mal wählen lassen.
          e.target.value = ''
        }}
      />
    </label>
  )
}

/** Eingabe der Website-Adresse mit Knopf und Hochladen, oben auf der Seite und im Baukasten. */
export function LogoFeld({
  logo,
  frage,
  knopf,
  platzhalter = 'deine-praxis.at',
  beiFokus,
  weiter,
}: {
  logo: LogoZustand
  frage: React.ReactNode
  knopf: 'oliv' | 'dunkel'
  platzhalter?: string
  beiFokus?: () => void
  /** Oben auf der Seite geht es nach der Eingabe an derselben Stelle mit den Übungen weiter. */
  weiter?: () => void
}) {
  const id = useId()
  return (
    <>
      <label className="look-t" htmlFor={id}>
        {frage}
      </label>
      <form
        className="look-e"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          if (logo.ausAdresse()) weiter?.()
        }}
      >
        <input
          id={id}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={platzhalter}
          value={logo.adresse}
          onChange={(e) => logo.tippe(e.target.value)}
          onFocus={beiFokus}
          aria-invalid={logo.fehler ? true : undefined}
          aria-describedby={`${id}-hinweis`}
        />
        <button type="submit" className={`k k-${knopf}`}>
          {weiter ? 'Plan starten' : 'Logo dazu'}
        </button>
      </form>
      <div className="look-u">
        <p id={`${id}-hinweis`} className={logo.fehler ? 'fehl' : 'look-h'} aria-live="polite">
          {logo.fehler || 'Bleibt in deinem Browser, bis du dir den Plan schicken lässt.'}
        </p>
        <LogoHochladen logo={logo} text="Oder Logo hochladen" danach={weiter} />
        {weiter && (
          <button type="button" className="weg-l" onClick={weiter}>
            Ohne Logo gleich Übungen aussuchen
          </button>
        )}
      </div>
    </>
  )
}
