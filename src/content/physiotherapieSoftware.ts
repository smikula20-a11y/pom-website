/** Texte und Daten der Seite /physiotherapie-software (Überblick, 15.12.2026).
 *  Eine Quelle für die sichtbare Seite (pages/PhysiotherapieSoftware.tsx) und für die
 *  maschinenlesbaren Fragen und Antworten (FAQPage in seo.ts).
 *
 *  REGELN wie in content/vergleich.ts (vergleichende Werbung, UWG § 2a, § 2, § 7):
 *  - Über andere Programme nur, was der Anbieter auf seiner Website schreibt, gelesen am `STAND`, Adresse in `quellen`.
 *  - Nichts gefunden = Zellart 'offen' („nicht angegeben“), das ist kein Nein.
 *  - Reguläre Preise. Aktionen stehen nicht drin, weil sie ablaufen (appointmed bis 31.12.2026: 3 Monate zum halben Preis).
 *  - Alle drei Monate nachlesen und `STAND` neu setzen.
 *  - Die fünf Praxisprogramme sind eine Auswahl, das steht auch so auf der Seite. */

import type { FrageAntwort } from './uebungsplanSoftware'
import type { Zelle } from './vergleich'

export const STAND = { lang: '15. Dezember 2026', iso: '2026-12-15' } as const

/** Zahl und € oder % nie trennen. */
const fest = (s: string) => s.replace(/(\d) ([€%])/g, '$1 $2')

const ja = (text?: string): Zelle => ({ art: 'ja', text: text && fest(text) })
const teils = (text: string): Zelle => ({ art: 'teils', text: fest(text) })
const text = (t: string): Zelle => ({ art: 'text', text: fest(t) })
const offen: Zelle = { art: 'offen' }

export const kopf = {
  eyebrow: 'Überblick',
  h1: 'Physiotherapie-Software in Österreich: Welches Programm wofür?',
  lead: 'In deiner Praxis gibt es zwei Aufgaben für Software: die Verwaltung und alles, was deine Patient:innen mit nach Hause nehmen. Hier siehst du, welches Programm was übernimmt und was es kostet, mit Quelle und Datum.',
} as const

export const aufgaben = {
  verwaltung: {
    schritt: 'Aufgabe 1',
    titel: 'Termine, Dokumentation, Abrechnung',
    text: 'Dafür gibt es Praxisprogramme. Fünf aus Österreich stehen unten, direkt neben Place of Motion.',
    namen: 'synaptos · treatsoft · appointmed · PTPM · Latido',
  },
  uebungen: {
    schritt: 'Aufgabe 2',
    titel: 'Übungspläne und Aufklärung: Place of Motion',
    punkte: [
      'Kostenlos starten, PRO 49 € im Monat als Endpreis',
      'Übungen, Aufklärungsvideos und eigene PDFs in einem Plan',
      'Patient:innen brauchen weder App noch Konto',
      'Läuft neben jedem Praxisprogramm',
    ].map(fest),
  },
}

/** Spalten der Tabelle: zuerst Verwaltung, dann alles für die Patient:innen. */
export const gruppen = ['Aufgabe 1: Verwaltung', 'Aufgabe 2: für deine Patient:innen'] as const
export const spalten = [
  { titel: 'Preis im Monat, Umsatzsteuer kommt dazu', gruppe: 0 },
  { titel: 'Honorarnote über WAHonline einreichen', gruppe: 0 },
  { titel: 'Direkt mit den Kassen abrechnen', gruppe: 0 },
  { titel: 'Übungspläne', gruppe: 1 },
  { titel: 'Fertige Aufklärungsvideos', gruppe: 1 },
  { titel: 'Eigene PDFs mitgeben, z. B. Merkblätter', gruppe: 1 },
] as const

export const programme: { name: string; sitz: string; zellen: Zelle[] }[] = [
  {
    name: 'synaptos',
    sitz: 'Klagenfurt, Kärnten',
    zellen: [
      text('30 € bis 7.500 € Umsatz, sonst ab 45 €'),
      ja(),
      ja('ab dem Tarif um 45 €'),
      teils('über Wibbi, mit eigenem Wibbi-Abo'),
      offen,
      offen,
    ],
  },
  {
    name: 'treatsoft',
    sitz: 'Wildschönau, Tirol',
    zellen: [
      text('je nach gewählten Modulen'),
      ja('als Zusatzmodul'),
      ja('als Zusatzmodul'),
      teils('über sophyapp, Zusatzmodul ab 8 €'),
      offen,
      offen,
    ],
  },
  {
    name: 'appointmed',
    sitz: 'Wien',
    zellen: [
      text('45 € MINI, 85 € BASIC'),
      ja('im Tarif MINI 9,50 € extra'),
      offen,
      teils('eigene Übungsunterlagen senden'),
      offen,
      ja('5 Sendungen im Monat gratis, dann 0,50 € pro Versand. In MINI 9,50 € extra'),
    ],
  },
  {
    name: 'PTPM',
    sitz: 'Puchenau, Oberösterreich',
    zellen: [
      text('19 bis 35 €, mit Umsatzlimit 1 € pro Woche'),
      ja('im Tarif um 35 €'),
      ja('ab dem Tarif um 23 €'),
      ja('trainingsplan2GO, im Tarif um 35 €'),
      offen,
      offen,
    ],
  },
  {
    name: 'Latido',
    sitz: 'Wien',
    zellen: [
      text('67 €, jährlich im Voraus'),
      ja('als Zusatzmodul, 15 €'),
      { art: 'offen', text: 'Zusatzmodul nur für Wahlärzt:innen genannt' },
      offen,
      offen,
      ja('Dokumente teilen, 0,49 € pro Patient:in, höchstens 49 € im Monat'),
    ],
  },
]

/** Schlusszeile der Tabelle. Aufgabe 1 bleibt im Praxisprogramm, darum nur eine gemeinsame Zelle. */
export const wir = {
  name: 'Place of Motion',
  sitz: 'Feldkirchen, Kärnten',
  preis: text('0 € BASIC, 49 € PRO. Endpreis, keine Umsatzsteuer'),
  verwaltung: 'Bleibt in deinem Praxisprogramm',
  zellen: [
    ja('mit Video, ohne App und ohne Konto'),
    ja('Rückenschmerz, Nocebo-Effekt, Heben'),
    ja('in PRO, direkt im Plan'),
  ],
}

export const tabelle = {
  eyebrow: 'Der Überblick',
  h2: 'Fünf Praxisprogramme und Place\u00a0of\u00a0Motion nebeneinander',
  lead: 'Alle fünf Praxisprogramme machen Termine, Dokumentation und Honorarnoten. Place of Motion kommt für Übungspläne, Aufklärung und Unterlagen dazu.',
  hinweis:
    'Alle Angaben stammen von den Websites der Anbieter, reguläre Preise ohne Aktionen. „Nicht angegeben“ heißt: dort nichts dazu gefunden. Ein Strich heißt: über ein anderes Programm oder nur zum Teil.',
} as const

export const aufgabe2 = {
  eyebrow: 'Aufgabe 2: für deine Patient:innen',
  h2: 'Übungspläne, Aufklärung und Unterlagen: Place of Motion',
  lead: 'Entwickelt von einem Physiotherapeuten mit eigener Praxis in Klagenfurt. Es läuft im Browser, neben deinem Praxisprogramm.',
  karten: [
    {
      titel: 'Plan mit Video, ohne App',
      text: 'Deine Patient:innen scannen den QR-Code oder öffnen den Link. Sie brauchen weder App noch Konto. Wer kein Smartphone hat, bekommt den Ausdruck.',
    },
    {
      titel: 'Aufklärung und PDFs im selben Plan',
      text: 'Fertige Aufklärungsvideos zu Rückenschmerz, Nocebo-Effekt und Heben legst du mit einem Klick dazu. Mit PRO gibst du auch eigene Merkblätter als PDF mit.',
    },
    {
      titel: 'Kostenlos starten',
      text: fest(
        'BASIC bleibt bei 0 €. PRO kostet 49 € im Monat, das ist der Endpreis ohne zusätzliche Umsatzsteuer. Für PRO gilt eine Geld-zurück-Garantie von 90 Tagen.',
      ),
    },
  ],
  verweis: 'Place of Motion im Vergleich mit sechs anderen Übungsplan-Programmen',
}

export const kombinationen = {
  eyebrow: 'Was passt zu dir?',
  h2: 'Welche Kombination für welche Praxis?',
  karten: [
    {
      titel: 'Du fängst gerade an',
      verwaltung:
        'synaptos hat einen Gründer-Tarif um 30 € bis 7.500 € Umsatz, PTPM einen Einsteiger-Tarif mit Umsatzlimit um 1 € pro Woche. appointmed gibt beim Start im ersten Jahr 25 % Rabatt auf BASIC.',
      pom: 'Place of Motion BASIC',
      pomText: ' um 0 €',
    },
    {
      titel: 'Du arbeitest als Wahltherapeut:in',
      verwaltung:
        'Alle fünf Programme können Honorarnoten über WAHonline einreichen, je nach Tarif oder mit Zusatzmodul.',
      pom: 'Place of Motion PRO',
      pomText: ', damit kannst du Pläne auch verkaufen, mit Beleg in deinem Namen',
    },
    {
      titel: 'Du hast einen Kassenvertrag',
      verwaltung:
        'Die Direktverrechnung mit den Kassen bieten synaptos ab dem Tarif um 45 €, PTPM ab 23 € und treatsoft als Zusatzmodul an.',
      pom: 'Place of Motion',
      pomText: ', BASIC oder PRO',
    },
    {
      titel: 'Ihr seid eine Gruppenpraxis',
      verwaltung:
        'PTPM kostet 59 € für bis zu 5 und 119 € für bis zu 10 Therapeut:innen. synaptos gibt ab 2 Selbstständigen 10 % Rabatt, bei 5 sind es 20 %. appointmed gibt ab der zweiten Person 15 % und ab der sechsten 25 %.',
      pom: 'Place of Motion',
      pomText: ' mit eigenem Konto für jede:n und einem eigenen Angebot für Gruppen',
    },
  ].map((k) => ({ ...k, verwaltung: fest(k.verwaltung), pomText: fest(k.pomText) })),
  hinweis: 'Preise der Praxisprogramme im Monat, Umsatzsteuer kommt dazu. Angaben der Anbieter.',
}

const fragenRoh: FrageAntwort[] = [
  {
    frage: 'Welche Software brauche ich als Physiotherapeut:in in Österreich?',
    antwort:
      'Ein Praxisprogramm für Termine, Dokumentation und Honorarnoten, zum Beispiel synaptos, treatsoft, appointmed, PTPM oder Latido. Für Heimübungspläne mit Video nimmst du Place of Motion dazu. Das ist unser eigenes Programm.',
  },
  {
    frage: 'Was kostet Physiotherapie-Software in Österreich?',
    antwort:
      'Die Praxisprogramme in diesem Überblick beginnen bei 19 € im Monat, mit Umsatzlimit auch darunter. Die Umsatzsteuer kommt dazu. Bei treatsoft hängt der Preis von den gewählten Modulen ab. Place of Motion kostet 0 € für BASIC und 49 € im Monat für PRO, beides Endpreise.',
  },
  {
    frage: 'Gibt es kostenlose Software für Physiotherapie?',
    antwort:
      'Für Übungspläne ja: Place of Motion BASIC bleibt kostenlos, ohne Ablaufdatum. Die fünf Praxisprogramme kannst du gratis testen, synaptos, appointmed und PTPM 14 Tage, treatsoft 30 Tage, Latido mit einem Testzugang auf Anfrage.',
  },
  {
    frage: 'Welche Praxissoftware hat Übungspläne dabei?',
    antwort:
      'PTPM enthält trainingsplan2GO im Tarif um 35 €. synaptos arbeitet mit Wibbi zusammen, dafür brauchst du ein eigenes Wibbi-Abo. Bei treatsoft kommt sophyapp als Zusatzmodul dazu. Mit appointmed kannst du eigene Übungsunterlagen senden. Place of Motion kannst du neben jedem dieser Programme verwenden.',
    link: { label: 'Übungsplan-Programme im Vergleich', href: '/uebungsplan-software-vergleich' },
  },
  {
    frage: 'Muss ich für Place of Motion mein Praxisprogramm wechseln?',
    antwort:
      'Nein. Termine, Abrechnung und Dokumentation bleiben, wo sie sind. Place of Motion öffnest du daneben im Browser, du musst nichts installieren.',
    link: { label: 'So funktioniert die Übungsplan-Software', href: '/uebungsplan-software' },
  },
]
export const fragen: FrageAntwort[] = fragenRoh.map((f) => ({ ...f, antwort: fest(f.antwort) }))

export const regeln = [
  'Place of Motion ist unser Programm. Über die anderen steht hier nur, was die Anbieter selbst auf ihren Websites schreiben.',
  'Die fünf Praxisprogramme sind eine Auswahl, es gibt in Österreich noch weitere. Die Reihenfolge ist keine Wertung.',
] as const

/** Quellen je Anbieter, alle am `STAND` gelesen. */
export const quellen: { name: string; links: { label: string; href: string }[] }[] = [
  {
    name: 'synaptos',
    links: [
      { label: 'Preise', href: 'https://synaptos.at/preise/' },
      { label: 'Abrechnung', href: 'https://synaptos.at/warum-synaptos/abrechnungssoftware/' },
      { label: 'Wibbi', href: 'https://synaptos.at/warum-synaptos/heimuebungsprogramm-wibbi/' },
    ],
  },
  {
    name: 'treatsoft',
    links: [
      { label: 'Pakete', href: 'https://www.treatsoft.at/packages/' },
      { label: 'Funktionen', href: 'https://www.treatsoft.at/funktionen/' },
      { label: 'sophyapp Preise', href: 'https://www.sophyapp.com/app-preise/' },
    ],
  },
  {
    name: 'appointmed',
    links: [
      { label: 'Preise', href: 'https://www.appointmed.com/preise' },
      { label: 'Physiotherapie', href: 'https://www.appointmed.com/praxissoftware-physiotherapie' },
    ],
  },
  { name: 'PTPM', links: [{ label: 'Preise', href: 'https://www.ptpm.at/preise_neu.php' }] },
  {
    name: 'Latido',
    links: [
      { label: 'Preise und Module', href: 'https://latido.at/preise/' },
      { label: 'Funktionen', href: 'https://latido.at/funktionen/' },
    ],
  },
  {
    name: 'Place of Motion',
    links: [
      { label: 'Preise', href: '/#preise' },
      { label: 'AGB', href: '/agb' },
    ],
  },
]

export const schluss = {
  heading: 'Dein Praxisprogramm bleibt. Place\u00a0of\u00a0Motion kommt dazu.',
  text: 'Starte kostenlos mit BASIC oder lass dir Place of Motion in einem Erstgespräch zeigen.',
} as const
