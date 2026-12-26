import { useId, useState } from 'react'
import { rechner } from '../../content/site'

const mitPunkten = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

function Regler({
  name,
  anzeige,
  wert,
  min,
  max,
  setze,
}: {
  name: string
  anzeige: string
  wert: number
  min: number
  max: number
  setze: (wert: number) => void
}) {
  const id = useId()
  return (
    <>
      <label htmlFor={id}>
        <span>{name}</span>
        <b>{anzeige}</b>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={wert}
        onChange={(e) => setze(Number(e.target.value))}
      />
    </>
  )
}

/** Umsatzrechner für verkaufte Pläne. Rechenweg und Startwerte stehen in content/site.ts. */
export function Umsatz() {
  const [plaene, setPlaene] = useState<number>(rechner.plaene.start)
  const [preis, setPreis] = useState<number>(rechner.preis.start)
  const proWoche = plaene * preis
  const deckt = Math.ceil(rechner.proPreisMonat / preis)

  return (
    <section>
      <div className="w abstand rech">
        <div>
          <h2>Dein Einkommen hört auf, wenn du aufhörst zu behandeln.</h2>
          <p className="lauf">
            Vergib einen Plan kostenlos oder verkauf ihn als Selbstzahler-Leistung, bar, mit Karte oder per Überweisung.
            Die Honorarnote entsteht automatisch in deinem Namen. Der Umsatz gehört dir.
          </p>
          <div className="rech-a" aria-live="polite">
            <div className="summe">{mitPunkten(proWoche * rechner.arbeitswochenProJahr)} €</div>
            <p>Umsatz im Jahr, {mitPunkten(proWoche * rechner.wochenProMonat)} € im Monat</p>
          </div>
        </div>
        <div className="regler">
          <Regler
            name="Verkaufte Pläne pro Woche"
            anzeige={String(plaene)}
            wert={plaene}
            min={rechner.plaene.min}
            max={rechner.plaene.max}
            setze={setPlaene}
          />
          <Regler
            name="Preis pro Plan"
            anzeige={`${preis} €`}
            wert={preis}
            min={rechner.preis.min}
            max={rechner.preis.max}
            setze={setPreis}
          />
          <p className="deckt">
            PRO kostet {rechner.proPreisMonat} € im Monat. Bei diesem Preis ist das mit{' '}
            {deckt === 1 ? 'einem verkauften Plan' : `${deckt} verkauften Plänen`} im Monat bezahlt.
          </p>
          <p className="klein">
            Rechenbeispiel, kein Versprechen. Monat = {rechner.wochenProMonat} Wochen, Jahr ={' '}
            {rechner.arbeitswochenProJahr} Arbeitswochen. Den Preis legst du selbst fest, verkaufen geht mit PRO.
          </p>
        </div>
      </div>
    </section>
  )
}
