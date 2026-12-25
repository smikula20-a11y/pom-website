/** Kleine Strichzeichen der Startseite. Farbe und Größe kommen aus start.css. */

function Strich({ box, d }: { box: number; d: string }) {
  return (
    <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export const Haken = () => <Strich box={18} d="M3 9.5l4 4 8-9" />
export const Minus = () => <Strich box={18} d="M4 9h10" />
export const PlusRund = () => <Strich box={16} d="M8 2.5v11M2.5 8h11" />
export const HakenRund = () => <Strich box={16} d="M3 8.5l3.4 3.4L13 4.6" />
export const Kreuz = () => <Strich box={14} d="M2 2l10 10M12 2L2 12" />
export const Lupe = () => <Strich box={20} d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM13 13l4 4" />
export const Tauschen = () => <Strich box={20} d="M3 8h12l-3.5-3.5M17 12H5l3.5 3.5" />
export const Aufklappen = () => <Strich box={20} d="M10 2v16M2 10h16" />

/** QR-Code zu placeofmotion.com (nur Muster, führt nicht zu einem Plan). */
export function QrCode() {
  return (
    <svg className="qr" viewBox="0 0 25 25" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M0 0h7v1h-7zM8 0h2v1h-2zM11 0h3v1h-3zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM14 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM12 2h3v1h-3zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM13 3h3v1h-3zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM11 4h2v1h-2zM14 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM16 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM9 7h4v1h-4zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM11 8h1v1h-1zM16 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM3 9h3v1h-3zM7 9h1v1h-1zM9 9h2v1h-2zM12 9h2v1h-2zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM6 10h6v1h-6zM15 10h2v1h-2zM19 10h4v1h-4zM24 10h1v1h-1zM1 11h1v1h-1zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h3v1h-3zM14 11h3v1h-3zM21 11h1v1h-1zM0 12h5v1h-5zM6 12h3v1h-3zM11 12h2v1h-2zM15 12h2v1h-2zM18 12h1v1h-1zM24 12h1v1h-1zM1 13h3v1h-3zM13 13h1v1h-1zM15 13h2v1h-2zM18 13h2v1h-2zM23 13h2v1h-2zM0 14h2v1h-2zM3 14h1v1h-1zM5 14h2v1h-2zM10 14h3v1h-3zM15 14h1v1h-1zM17 14h2v1h-2zM21 14h2v1h-2zM24 14h1v1h-1zM3 15h2v1h-2zM7 15h2v1h-2zM10 15h1v1h-1zM15 15h3v1h-3zM19 15h3v1h-3zM0 16h2v1h-2zM5 16h3v1h-3zM9 16h1v1h-1zM11 16h2v1h-2zM14 16h1v1h-1zM16 16h5v1h-5zM23 16h1v1h-1zM8 17h2v1h-2zM13 17h1v1h-1zM16 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h4v1h-4zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM9 20h1v1h-1zM12 20h1v1h-1zM15 20h6v1h-6zM23 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM9 21h1v1h-1zM11 21h2v1h-2zM15 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM16 22h2v1h-2zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h4v1h-4zM14 23h1v1h-1zM16 23h1v1h-1zM19 23h2v1h-2zM0 24h7v1h-7zM8 24h1v1h-1zM12 24h1v1h-1zM16 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z" />
    </svg>
  )
}
