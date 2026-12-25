import { useId } from 'react'
import type { LogoZustand } from './logo'

/** Knopf zum Hochladen des Logos. Das Bild bleibt im Browser. */
export function LogoHochladen({ logo, text }: { logo: LogoZustand; text: string }) {
  return (
    <label className="hoch">
      {text}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={(e) => {
          void logo.ausDatei(e.target.files?.[0])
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
}: {
  logo: LogoZustand
  frage: React.ReactNode
  knopf: 'oliv' | 'dunkel'
  platzhalter?: string
  beiFokus?: () => void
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
          logo.ausAdresse()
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
          Plan zeigen
        </button>
      </form>
      <div className="look-u">
        <p id={`${id}-hinweis`} className={logo.fehler ? 'fehl' : 'look-h'} aria-live="polite">
          {logo.fehler || 'Bleibt in deinem Browser. Gesendet oder gespeichert wird nichts.'}
        </p>
        <LogoHochladen logo={logo} text="Oder Logo hochladen" />
      </div>
    </>
  )
}
