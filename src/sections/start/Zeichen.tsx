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
export const AufPfeil = () => <Strich box={12} d="M2 4l4 4 4-4" />
export const Aufklappen = () => <Strich box={20} d="M10 2v16M2 10h16" />
