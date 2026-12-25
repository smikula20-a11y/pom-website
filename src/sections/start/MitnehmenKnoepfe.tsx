import { cta } from '../../content/site'
import { KnopfLink } from './Knoepfe'

/** Erst die E-Mail, dann die zwei großen Knöpfe: Vorher soll nur eine Sache zu tun sein. */
export function MitnehmenKnoepfe({ frei }: { frei: boolean }) {
  return frei ? <ZweiWege /> : <OhneMail />
}

function ZweiWege() {
  return (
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
  )
}

function OhneMail() {
  return (
    <p className="ohne-mail">
      Oder gleich:{' '}
      <KnopfLink href={cta.secondary.href} stelle="baukasten" art="text">
        {cta.secondary.label}
      </KnopfLink>{' '}
      oder{' '}
      <KnopfLink href={cta.primary.href} stelle="baukasten" art="text">
        {cta.primary.label}
      </KnopfLink>
    </p>
  )
}
