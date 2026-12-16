import { Check, Minus, X } from 'lucide-react'
import type { Zellart, Zelle } from '../content/vergleich'

/** Zellen der Vergleichstabellen (/uebungsplan-software-vergleich und /physiotherapie-software):
 *  Zeichen plus Text. Ja, Nein und Teilweise stehen immer auch als Wort da, für Vorleseprogramme und Suchmaschinen. */

const wort: Record<Zellart, string> = { ja: 'Ja', nein: 'Nein', teils: 'Teilweise', offen: 'Nicht angegeben', text: '' }

export function Zeichen({ art }: { art: Zellart }) {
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

export function ZellInhalt({ zelle }: { zelle: Zelle }) {
  return (
    <span className={`vgl-zelle vgl-zelle--${zelle.art}`}>
      <Zeichen art={zelle.art} />
      {zelle.text && <span className="vgl-zelltext">{zelle.text}</span>}
    </span>
  )
}
