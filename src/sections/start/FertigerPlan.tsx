import { cta } from '../../content/site'
import { KnopfLink } from './Knoepfe'
import { OHNE_LOGO, type Auftritt } from './logo'
import { Blatt, Handy, HandyKopf, HandyZeile, praxisFarbe } from './Muster'
import { anzahlUebungen, type PlanZustand } from './plan'

/** Der fertige Plan auf Papier und am Handy, daneben die zwei Wege in die App. */
export function FertigerPlan({
  plan,
  auftritt: eigener,
  mitLogo,
}: {
  plan: PlanZustand
  auftritt: Auftritt | null
  mitLogo: () => void
}) {
  const auftritt = eigener ?? OHNE_LOGO
  const { dauer } = plan
  return (
    <div className="bau bau-f">
      <div className="schau" style={praxisFarbe(auftritt.farbe)}>
        <div className="b-in">
          <div className="b-blatt">
            <Blatt
              auftritt={auftritt}
              zeilen={plan.uebungen.map((u) => ({ uebung: u, name: u.name, dosis: plan.dosis }))}
            />
          </div>
          <div className="b-tel">
            <Handy>
              <HandyKopf auftritt={auftritt} anzahl={anzahlUebungen(plan.uebungen.length)} />
              {plan.uebungen.map((u) => (
                <HandyZeile key={u.id} uebung={u} name={u.name} />
              ))}
            </Handy>
          </div>
        </div>
      </div>
      <div className="post">
        <h2>{dauer ? `Fertig in ${dauer} ${dauer === 1 ? 'Sekunde' : 'Sekunden'}.` : 'Dein Plan ist fertig.'}</h2>
        <p className="bau-p">
          {eigener
            ? `So sieht dein Plan mit PRO aus: am Handy und auf Papier, beides mit deinem ${eigener.art === 'bild' ? 'Logo' : 'Namen'}.`
            : 'So bekommt ihn deine Patient:in: am Handy oder auf Papier.'}
        </p>
        {!eigener && (
          <button type="button" className="weg-l logo-dazu" onClick={mitLogo}>
            Mit deinem Logo ansehen
          </button>
        )}
        <div className="weiter">
          <p className="look-t">Und für deine Patient:innen?</p>
          <KnopfLink href={cta.primary.href} stelle="baukasten" art="dunkel">
            Mit meinem Logo: Erstgespräch buchen
          </KnopfLink>
          <small>20 Minuten per Videocall. Dein Logo gehört zu PRO.</small>
          <KnopfLink href={cta.secondary.href} stelle="baukasten" art="rand">
            Ohne Logo gratis starten
          </KnopfLink>
          <small>Mit BASIC, ohne Kreditkarte.</small>
        </div>
        <button type="button" className="weg-l" onClick={plan.weiterbauen}>
          Zurück zum Plan
        </button>
      </div>
    </div>
  )
}
