import type { Ref } from 'react'
import { BOEGEN, REGIONEN } from '../../content/uebungen'
import { Lupe } from './Zeichen'

/** Regionen zum Filtern, im Baukasten und im Fenster mit allen Übungen gleich. */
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
  feld,
}: {
  wort: string
  aendern: (wort: string) => void
  platzhalter: string
  feld?: Ref<HTMLInputElement>
}) {
  return (
    <div className="fi-s">
      <Lupe />
      <input
        ref={feld}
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
