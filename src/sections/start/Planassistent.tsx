import { Tauschen } from './Zeichen'

const VORGABEN = [
  { feld: 'Region', wert: 'Knie' },
  { feld: 'Ziel', wert: 'Kräftigung' },
  { feld: 'Gerät', wert: 'Ohne Gerät' },
]
const VORSCHLAG = [
  { id: 'a165', name: 'Breite Kniebeuge' },
  { id: 'a162', name: 'Ausfallschritt mit Kniehub' },
  { id: 'a209', name: 'Einbeinige Brücke' },
]

/** Was PRO kann: Planassistent, Logo und Farbe, eigene Videos, Vorlagen. */
export function Planassistent() {
  return (
    <section className="assi" id="funktionen">
      <div className="w abstand pro">
        <div>
          <h2>
            In PRO macht dir der <span className="zus">KI-Planassistent</span> einen Vorschlag.
          </h2>
          <p className="lauf">
            Du tippst Region, Ziel und Gerät an. Er stellt daraus einen Plan aus der Bibliothek zusammen. Was deine
            Patient:innen bekommen, entscheidest du.
          </p>
          <ul className="pro-liste">
            <li>
              <b>Dein Logo, deine Farbe</b>
              <span>Dein Logo auf Plan und Ausdruck, deine Praxisfarbe auf dem Ausdruck. Ohne Wasserzeichen.</span>
            </li>
            <li>
              <b>Deine eigenen Videos und PDFs</b>
              <span>
                Einmal gefilmt und hochgeladen, in jedem Plan verwendbar. Merkblätter kannst du genauso mitgeben.
              </span>
            </li>
            <li>
              <b>Deine Vorlagen</b>
              <span>Einmal gebaut, beim nächsten Mal wieder verwendet.</span>
            </li>
          </ul>
        </div>
        <div className="maske">
          <div className="felder">
            {VORGABEN.map((v) => (
              <div className="feld" key={v.feld}>
                <small>{v.feld}</small>
                {v.wert}
              </div>
            ))}
          </div>
          <p className="maske-t">Vorschlag vom Planassistenten</p>
          <ul className="vor">
            {VORSCHLAG.map((u) => (
              <li key={u.id}>
                <img src={`/medien/${u.id}-ende.webp`} alt="" loading="lazy" />
                <b>{u.name}</b>
                <span className="tausch">
                  <Tauschen />
                  <span>Tauschen</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="klein">
            Vereinfachte Vorschau. In der App kannst du zusätzlich Zeit, Erfahrung und Position angeben.
          </p>
        </div>
      </div>
    </section>
  )
}
