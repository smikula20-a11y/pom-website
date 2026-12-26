import type { CSSProperties, ReactNode } from 'react'
import { dosis, type Auftritt, type PlanUebung } from '../../content/plan'
import { ausschnitt, uebung, type Uebung } from '../../content/uebungen'
import { usePlanAdresse } from './planAdresse'
import { QrCode } from './QrCode'

/** Bild einer Übung mit Start und Ende, aus dem Bilderbogen. */
export function UebungsBild({ uebung: u }: { uebung: Uebung }) {
  return <i className="bild" style={ausschnitt(u, 'beide')} />
}

/** Nur die Endstellung, für kleine Zeilen. */
export function EndBild({ uebung: u }: { uebung: Uebung }) {
  return <i className="bild-e" style={ausschnitt(u, 'ende')} />
}

/** Setzt die Praxisfarbe für alles darunter. */
export function praxisFarbe(farbe: string): CSSProperties {
  return { '--p': farbe } as CSSProperties
}

/** Zeichen der erfundenen Praxis Ahornblick. */
export function Ahornblatt() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 38C11 30 11 13 20 2c9 11 9 28 0 36z" />
      <path d="M17 38C6 37-1 27 1 15c11 3 17 12 16 23z" />
      <path d="M23 38c11-1 18-11 16-23-11 3-17 12-16 23z" />
    </svg>
  )
}

export function Buchstabenzeichen({ auftritt }: { auftritt: Auftritt }) {
  return (
    <i className="mz" style={{ background: auftritt.farbe }}>
      {auftritt.kuerzel}
    </i>
  )
}

/** Lange Wörter werden kleiner gesetzt, damit sie nicht mitten im Wort umbrechen. */
function klasseFuer(name: string, zeichen: number) {
  return name.split(' ').some((wort) => wort.length > zeichen) ? 'eng' : undefined
}

function LogoAmBlatt({ auftritt }: { auftritt: Auftritt }) {
  if (auftritt.art === 'leer') return <i>Dein Logo</i>
  if (auftritt.art === 'bild') {
    return (
      <div className="slot-v">
        <img src={auftritt.bild} alt="Dein Logo" />
      </div>
    )
  }
  return (
    <div className="slot-v">
      <b className={klasseFuer(auftritt.name, 11)}>{auftritt.name}</b>
      {auftritt.art === 'beispiel' ? <Ahornblatt /> : <Buchstabenzeichen auftritt={auftritt} />}
    </div>
  )
}

/** Eine Übung am Ausdruck. Ein kürzerer Name ersetzt den aus der Bibliothek. */
export interface PlanZeile extends PlanUebung {
  name?: string
}

/** Der Ausdruck: echtes A4 (210 zu 297), alle Maße in --e, einem Bruchteil der Bühnenbreite. */
export function Blatt({
  auftritt,
  zeilen,
  mitCode = true,
  freierPlatz,
}: {
  auftritt: Auftritt
  zeilen: PlanZeile[]
  /** Ohne Code steht dort ein leerer Platz. */
  mitCode?: boolean
  /** Text für den gestrichelten Platz unter der letzten Übung, solange gebaut wird. */
  freierPlatz?: string
}) {
  const adresse = usePlanAdresse(zeilen, auftritt)
  return (
    <div className="a4">
      <div className="a4-k">
        <div>
          <b>Dein Übungsplan</b>
          <span>{zeilen.length === 1 ? '1 Übung' : `${zeilen.length} Übungen`}</span>
        </div>
        <div className="slot">
          <LogoAmBlatt auftritt={auftritt} />
        </div>
      </div>
      <div className="a4-l" />
      <div className="a4-u">
        {zeilen.map((z) => (
          <div className="a4-z" key={z.uebung.id}>
            <UebungsBild uebung={z.uebung} />
            <div>
              <b>{z.name ?? z.uebung.name}</b>
              <span>
                <small>Dosierung</small>
                {dosis(z)}
              </span>
            </div>
          </div>
        ))}
        {freierPlatz && <div className="a4-frei">{freierPlatz}</div>}
      </div>
      <div className="a4-q">
        <div>
          <b>Alle Videos am Handy</b>
          <p>Mit der Handykamera scannen. Ohne App, ohne Konto.</p>
        </div>
        {mitCode ? <QrCode adresse={adresse} /> : <i className="qr-leer">QR-Code</i>}
      </div>
    </div>
  )
}

/** Kopf des Plans am Handy: Logo, Name der Praxis, Anzahl der Übungen. */
export function HandyKopf({ auftritt, anzahl }: { auftritt: Auftritt; anzahl: string }) {
  return (
    <div className="tel-k">
      <div className="tel-m">
        {auftritt.art === 'leer' && <i className="tel-lo leer-l">Logo</i>}
        {auftritt.art === 'beispiel' && (
          <i className="tel-lo">
            <Ahornblatt />
          </i>
        )}
        {auftritt.art === 'zeichen' && (
          <i className="tel-lo">
            <Buchstabenzeichen auftritt={auftritt} />
          </i>
        )}
        {auftritt.art === 'bild' && (
          <i className="tel-lo">
            <img src={auftritt.bild} alt="" />
          </i>
        )}
        <span>
          <b className={klasseFuer(auftritt.name, 14)}>{auftritt.name}</b>
        </span>
      </div>
      <strong>Dein Übungsplan</strong>
      <small>{anzahl}</small>
    </div>
  )
}

export function Handy({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`tel ${className}`.trim()}>
      <div className="tel-s">{children}</div>
    </div>
  )
}

/** Eine zugeklappte Übung am Handy. */
export function HandyZeile({ uebung: u, name }: { uebung: Uebung; name: string }) {
  return (
    <div className="tel-u zu">
      <b>
        <EndBild uebung={u} />
        {name}
      </b>
    </div>
  )
}

/** Der Musterplan oben auf der Seite und in Schritt 2. */
export const MUSTERPLAN: (PlanZeile & { kurz: string })[] = [
  { uebung: uebung('a218'), kurz: 'Bird Dog', saetze: 3, wiederholungen: 10 },
  {
    uebung: uebung('a86'),
    name: 'Schultermobilisation mit Stab',
    kurz: 'Schultermobilisation',
    saetze: 3,
    wiederholungen: 12,
  },
  { uebung: uebung('a209'), kurz: 'Einbeinige Brücke', saetze: 3, wiederholungen: 10 },
]
