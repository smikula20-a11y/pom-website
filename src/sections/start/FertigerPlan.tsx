import { cta } from '../../content/site'
import { KnopfLink } from './Knoepfe'
import { OHNE_LOGO, type Auftritt } from './logo'
import { Blatt, Handy, HandyKopf, HandyZeile, praxisFarbe } from './Muster'
import { anzahlUebungen, type PlanZustand } from './plan'
import { usePlanAdresse } from './planAdresse'
import { QrCode } from './QrCode'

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
  const adresse = usePlanAdresse(plan.zeilen, auftritt)
  return (
    <div className="bau bau-f">
      <div className="schau" style={praxisFarbe(auftritt.farbe)}>
        <div className="b-in">
          <div className="b-blatt">
            <Blatt auftritt={auftritt} zeilen={plan.zeilen} />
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
        {eigener?.art === 'bild' && (
          <p className="scan-h">Dein Logo bleibt in diesem Browser. Am Handy stehen dein Name und deine Farbe.</p>
        )}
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
