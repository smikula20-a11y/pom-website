import type { ReactNode } from 'react'
import { cta } from '../../content/site'
import { useKennung } from '../../components/kennung'

/** Knopf, der zu Calendly, zur App oder zur Kasse führt (neuer Tab, mit Kennung wo nötig). */
export function KnopfLink({
  href,
  stelle,
  art,
  children,
}: {
  href: string
  /** Stelle auf der Seite für die Kennung (siehe components/kennung.ts). */
  stelle: string
  /** text = schlichter Link statt Knopf. */
  art: 'dunkel' | 'rand' | 'text'
  children: ReactNode
}) {
  const kennung = useKennung()
  return (
    <a className={art === 'text' ? 'weg-l' : `k k-${art}`} href={kennung(href, stelle)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

/** Die zwei Knöpfe der Website, überall in dieser Reihenfolge und ohne Zeile darunter (Stefan 26.12.2026). */
export function Knopfpaar({ stelle }: { stelle: string }) {
  return (
    <div className="ruf">
      <KnopfLink href={cta.primary.href} stelle={stelle} art="dunkel">
        {cta.primary.label}
      </KnopfLink>
      <KnopfLink href={cta.secondary.href} stelle={stelle} art="rand">
        {cta.secondary.label}
      </KnopfLink>
    </div>
  )
}
