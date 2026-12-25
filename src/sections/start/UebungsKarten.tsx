import { useState } from 'react'
import type { Uebung } from '../../content/uebungen'
import { AbspielZeichen, Film, PauseZeichen } from './Film'
import { UebungsBild } from './Muster'
import type { PlanZustand } from './plan'
import { HakenRund, PlusRund } from './Zeichen'

function Karte({
  uebung: u,
  plan,
  spielt,
  abspielen,
}: {
  uebung: Uebung
  plan: PlanZustand
  spielt: boolean
  abspielen: () => void
}) {
  const drin = plan.enthaelt(u)
  const keinPlatz = !drin && plan.voll
  return (
    <article className={['karte', drin && 'an', keinPlatz && 'voll'].filter(Boolean).join(' ')}>
      {u.film ? (
        <button
          type="button"
          className="k-b"
          aria-label={`${spielt ? 'Video stoppen' : 'Video abspielen'}: ${u.name}`}
          onClick={abspielen}
        >
          <UebungsBild uebung={u} />
          {spielt && <Film src={u.film} gestartet />}
          <span className="spiel">{spielt ? <PauseZeichen /> : <AbspielZeichen />}</span>
        </button>
      ) : (
        <div className="k-b">
          <UebungsBild uebung={u} />
        </div>
      )}
      {u.ki && <span className="ki">KI</span>}
      <button
        type="button"
        className="k-n"
        aria-pressed={drin}
        aria-disabled={keinPlatz || undefined}
        onClick={() => plan.umschalten(u)}
      >
        <span>{u.name}</span>
        <i className="plus">{drin ? <HakenRund /> : <PlusRund />}</i>
      </button>
    </article>
  )
}

/** Übungskarten zum Antippen: Bild spielt das Video, der Name legt die Übung in den Plan. */
export function UebungsKarten({ uebungen, plan }: { uebungen: Uebung[]; plan: PlanZustand }) {
  const [spielt, setSpielt] = useState('')
  return (
    <div className="karten">
      {uebungen.map((u) => (
        <Karte
          key={u.id}
          uebung={u}
          plan={plan}
          spielt={spielt === u.id}
          abspielen={() => setSpielt((s) => (s === u.id ? '' : u.id))}
        />
      ))}
    </div>
  )
}

/** Auswahl als Reihe von Knöpfen (Regionen). */
export function Auswahlreihe<T extends string>({
  beschriftung,
  werte,
  gewaehlt,
  waehle,
}: {
  beschriftung: string
  werte: { wert: T; name: string }[]
  gewaehlt: T
  waehle: (wert: T) => void
}) {
  return (
    <div className="chips" role="group" aria-label={beschriftung}>
      {werte.map((w) => (
        <button
          key={w.wert}
          type="button"
          className={w.wert === gewaehlt ? 'chip an' : 'chip'}
          aria-pressed={w.wert === gewaehlt}
          onClick={() => waehle(w.wert)}
        >
          {w.name}
        </button>
      ))}
    </div>
  )
}
