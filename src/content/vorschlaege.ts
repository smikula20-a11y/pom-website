import { uebung, type Uebung } from './uebungen'

/**
 * Beispielvorschläge für den Planassistenten auf der Startseite. Die Übungen und die Dosierung sind mit den
 * Regeln der App ausgerechnet (place-of-motion, src/planassistent.ts: kandidaten und dosis, Erfahrung „Mittel“,
 * Stand 26.12.2026). Die ersten drei stehen im Vorschlag, die übrigen kommen beim Tauschen.
 */

export const PA_REGIONEN = ['Knie', 'Schulter', 'Rücken', 'Hüfte'] as const
export const PA_ZIELE = ['Kräftigung', 'Beweglichkeit'] as const
export const PA_GERAETE = ['Ohne Gerät', 'Theraband'] as const

export interface Vorgaben {
  region: (typeof PA_REGIONEN)[number]
  ziel: (typeof PA_ZIELE)[number]
  geraet: (typeof PA_GERAETE)[number]
}

export interface Vorschlag {
  uebung: Uebung
  dosis: string
}

const KRAFT = '3 × 12 bis 15\u00a0Wdh.'
const LOCKER = '2 × 10 bis 15\u00a0Wdh.'
const HALTEN = '3 × 30\u00a0s halten'
const JE_SEITE = ' je\u00a0Seite'

type Zeile = [id: string, dosis: string]

const LISTEN: Record<string, Zeile[]> = {
  'Knie Kräftigung Ohne Gerät': [
    ['a165', KRAFT],
    ['a232', KRAFT + JE_SEITE],
    ['a228', KRAFT + JE_SEITE],
    ['a94', '3 × 10 Schritte'],
    ['a222', KRAFT],
    ['a209', KRAFT + JE_SEITE],
  ],
  'Knie Beweglichkeit Ohne Gerät': [
    ['a206', LOCKER + JE_SEITE],
    ['a167', LOCKER + JE_SEITE],
    ['a207', HALTEN + JE_SEITE],
    ['a164', LOCKER + JE_SEITE],
    ['a160', LOCKER + JE_SEITE],
  ],
  'Schulter Kräftigung Ohne Gerät': [
    ['a100', KRAFT],
    ['a212', LOCKER + JE_SEITE],
    ['a224', LOCKER],
    ['a210', LOCKER + JE_SEITE],
    ['a170', KRAFT + JE_SEITE],
  ],
  'Schulter Beweglichkeit Ohne Gerät': [
    ['a148', LOCKER + JE_SEITE],
    ['a231', HALTEN + JE_SEITE],
    ['a158', LOCKER + JE_SEITE],
    ['a157', LOCKER],
    ['a224', LOCKER],
  ],
  'Schulter Kräftigung Theraband': [
    ['a225', KRAFT],
    ['a95', KRAFT],
    ['a178', KRAFT],
    ['a104', KRAFT + JE_SEITE],
    ['a176', KRAFT + JE_SEITE],
  ],
  'Rücken Kräftigung Ohne Gerät': [
    ['a218', KRAFT + JE_SEITE],
    ['a209', KRAFT + JE_SEITE],
    ['a138', KRAFT],
    ['a214', KRAFT + JE_SEITE],
    ['a91', KRAFT + JE_SEITE],
  ],
  'Rücken Beweglichkeit Ohne Gerät': [
    ['a208', LOCKER],
    ['a148', LOCKER + JE_SEITE],
    ['a215', HALTEN],
    ['a152', HALTEN],
    ['a203', LOCKER],
  ],
  'Rücken Kräftigung Theraband': [
    ['a175', KRAFT],
    ['a174', KRAFT + JE_SEITE],
    ['a177', KRAFT + JE_SEITE],
    ['a96', KRAFT + JE_SEITE],
    ['a173', KRAFT + JE_SEITE],
  ],
  'Hüfte Kräftigung Ohne Gerät': [
    ['a82', KRAFT + JE_SEITE],
    ['a209', KRAFT + JE_SEITE],
    ['a98', KRAFT + JE_SEITE],
    ['a214', KRAFT + JE_SEITE],
    ['a165', KRAFT],
  ],
  'Hüfte Beweglichkeit Ohne Gerät': [
    ['a166', HALTEN + JE_SEITE],
    ['a219', LOCKER],
    ['a216', LOCKER + JE_SEITE],
    ['a88', HALTEN + JE_SEITE],
    ['a160', LOCKER + JE_SEITE],
  ],
  'Hüfte Kräftigung Theraband': [
    ['a83', KRAFT + JE_SEITE],
    ['a90', KRAFT + JE_SEITE],
    ['a92', KRAFT + JE_SEITE],
    ['a84', KRAFT + JE_SEITE],
    ['a217', KRAFT + JE_SEITE],
  ],
}

/** Alle passenden Übungen zu den Vorgaben, leer wenn es keine gibt (wie die grauen Knöpfe in der App). */
export function vorschlaege({ region, ziel, geraet }: Vorgaben): Vorschlag[] {
  return (LISTEN[`${region} ${ziel} ${geraet}`] ?? []).map(([id, dosis]) => ({ uebung: uebung(id), dosis }))
}
