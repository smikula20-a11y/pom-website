import { FARBEN, type LogoZustand } from './logo'
import { LogoFeld, LogoHochladen } from './LogoFeld'

/** Logo, Farbe und Adresse des Plans ändern, während gebaut wird. */
export function LogoWahl({ logo }: { logo: LogoZustand }) {
  const auftritt = logo.auftritt
  if (!auftritt) {
    return <LogoFeld logo={logo} knopf="dunkel" frage="Mit deinem Logo? Wie lautet deine Website?" />
  }
  const farben = auftritt.logoFarbe ? [{ name: 'Farbe aus deinem Logo', hex: auftritt.logoFarbe }, ...FARBEN] : FARBEN
  return (
    <div className="look-d">
      <div>
        <p className="look-t">
          {auftritt.art === 'bild' ? 'Dein Plan trägt jetzt dein Logo.' : 'Dein Plan trägt jetzt deinen Namen.'}
        </p>
        <p className="look-h">Handy: dein Logo und dein Name. Ausdruck: dazu deine Farbe.</p>
      </div>
      <div className="look-w">
        <span className="farben" role="group" aria-label="Farbe für den Ausdruck">
          {farben.map((f) => (
            <button
              key={f.name}
              type="button"
              className={f.hex === auftritt.farbe ? 'an' : undefined}
              aria-label={f.name}
              aria-pressed={f.hex === auftritt.farbe}
              onClick={() => logo.waehleFarbe(f.hex)}
            >
              <i style={{ background: f.hex }} />
            </button>
          ))}
        </span>
        <LogoHochladen logo={logo} text={auftritt.art === 'bild' ? 'Anderes Logo hochladen' : 'Dein Logo hochladen'} />
        <button type="button" className="weg-l" onClick={logo.verwerfen}>
          Andere Adresse
        </button>
      </div>
    </div>
  )
}
