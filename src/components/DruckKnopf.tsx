/** Knopf für Rechtstexte: öffnet den Druckdialog des Browsers, dort lässt sich der Text
 *  auch als PDF speichern (§ 11 ECG: speichern und wiedergeben). Im Ausdruck unsichtbar. */
export function DruckKnopf() {
  return (
    <p className="nicht-drucken">
      <button
        type="button"
        className="btn btn--secondary btn--sm btn--caps-off"
        onClick={() => window.print()}
      >
        Drucken oder als PDF speichern
      </button>
    </p>
  )
}
