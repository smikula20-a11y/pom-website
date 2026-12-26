/**
 * Was die Website zählt (Stefan 26.12.2026): vier Schritte vom Öffnen bis zur E-Mail, als bloße Summen.
 * Ohne Cookies, ohne Wiedererkennen, siehe server/zaehlung.ts und Datenschutzerklärung Punkt 9.
 * Die Ziffern halten die Schritte in der Auswertung bei Vercel in der richtigen Reihenfolge.
 */
export const SCHRITTE = {
  offen: '1 Seite geöffnet',
  begonnen: '2 Plan begonnen',
  fertig: '3 Plan fertig',
  mail: '4 E-Mail eingetragen',
} as const

export type Schritt = keyof typeof SCHRITTE

/** Startseite oder die kurze Seite /plan. */
export const ZAEHLSEITEN = ['Startseite', 'Kurze Seite'] as const
export type Zaehlseite = (typeof ZAEHLSEITEN)[number]
