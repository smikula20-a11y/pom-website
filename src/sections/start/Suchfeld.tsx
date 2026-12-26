import { BOEGEN, REGIONEN } from '../../content/uebungen'
import { Lupe } from './Zeichen'

/** Regionen zum Filtern im Baukasten. */
export const REGION_FILTER = [
  { wert: '', name: 'Alle' },
  ...REGIONEN.map((name, i) => ({ wert: String(i), name })),
  { wert: 'g', name: 'Gleichgewicht' },
]

/** Lädt alle Bilderbögen voraus, damit beim Suchen und Rollen keine leeren Felder auftauchen. */
export function bilderVorausladen() {
  for (const bogen of BOEGEN) new Image().src = bogen
}

export function Suchfeld({
  wort,
  aendern,
  platzhalter,
}: {
  wort: string
  aendern: (wort: string) => void
  platzhalter: string
}) {
  return (
    <div className="fi-s">
      <Lupe />
      <input
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        aria-label="Übungen suchen"
        placeholder={platzhalter}
        value={wort}
        onFocus={bilderVorausladen}
        onChange={(e) => aendern(e.target.value)}
        // Am Handy schließt „Suchen“ die Tastatur, die Treffer stehen schon darunter.
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
        }}
      />
    </div>
  )
}
