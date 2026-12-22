/** Texte und Daten der Seite /uebungsplan-software-vergleich (Entwurf 14.12.2026).
 *  Eine Quelle für die sichtbare Seite (pages/UebungsplanSoftwareVergleich.tsx) und für die
 *  maschinenlesbaren Fragen und Antworten (FAQPage in seo.ts).
 *
 *  REGELN (vergleichende Werbung, UWG § 2a, § 2, § 7, Beweislast § 1 Abs 5):
 *  - Über andere Programme steht hier nur, was der Anbieter selbst auf seiner Website schreibt.
 *    Jede Angabe ist am `STAND` an der Quelle gelesen, die Adressen stehen in `quellen`.
 *  - Nichts gefunden = Zellart 'offen' („nicht angegeben“). Das zählt weder als Ja noch als Nein.
 *  - Ja = dabei. Braucht es einen bestimmten Tarif, steht er daneben, für uns gleich wie für die anderen.
 *    Teilweise = nur gegen Aufpreis, erst für größere Teams oder nur ein Teil davon (15.12.2026).
 *  - Keine Wertungen über andere („besser“, „schlechter“), keine Aussagen zur Wirkung bei Patient:innen.
 *  - Überschriften dürfen deutlich für Place of Motion sprechen (Stefan 15.12.2026), aber nur mit Aussagen, die
 *    aus der Tabelle folgen. „Das einzige österreichische der sieben“ stimmt nur, solange sophyapp und anoah bei
 *    „dauerhaft kostenlos“ und „Endpreis“ ein Nein haben: beim Nachlesen mitprüfen.
 *  - Auf der Seite „Punkte erfüllt“ schreiben, nicht „Haken“ (klingt nach „Haken an der Sache“, Stefan 15.12.2026).
 *  - Alle drei Monate nachlesen und `STAND` neu setzen. Veraltete Angaben über andere sind das Risiko.
 *  - Wellpoint steht bewusst nicht bei den Praxisprogrammen (Stefan 14.12.2026). */

import type { FrageAntwort } from './uebungsplanSoftware'

export const STAND = { lang: '15. Dezember 2026', iso: '2026-12-15' } as const

/** Zwischen zwei vollen Durchgängen nachgelesen und ausgebessert. Beim nächsten vollen Durchgang `STAND` neu setzen
 *  und diesen Hinweis entfernen. */
export const NACHTRAG = {
  text: 'Physiopass und Physitrack beim Punkt „weder App noch Konto“ neu geprüft am',
  lang: '22. Dezember 2026',
  iso: '2026-12-22',
} as const

export const PFAD = '/uebungsplan-software-vergleich'

export type Zellart = 'ja' | 'nein' | 'teils' | 'offen' | 'text'
export interface Zelle {
  art: Zellart
  text?: string
}

/** Reihenfolge der Spalten. Place of Motion steht zuerst und ist als unser Programm gekennzeichnet. */
export const programme = [
  { name: 'Place of Motion', sitz: 'Kärnten, Österreich', wir: true },
  { name: 'Kinmo', sitz: 'Amsterdam, Niederlande', wir: false },
  { name: 'Physiopass', sitz: 'Lübeck, Deutschland', wir: false },
  { name: 'Physitrack', sitz: 'Großbritannien', wir: false },
  { name: 'Wibbi', sitz: 'Québec, Kanada', wir: false },
  { name: 'sophyapp', sitz: 'Tirol, Österreich', wir: false },
  { name: 'anoah', sitz: 'Wien, Österreich', wir: false },
] as const

/** Zahl und € nie trennen. */
const fest = (s: string) => s.replace(/(\d) €/g, '$1\u00a0€')
const ja = (text?: string): Zelle => ({ art: 'ja', text })
const nein = (text?: string): Zelle => ({ art: 'nein', text })
const teils = (text: string): Zelle => ({ art: 'teils', text: fest(text) })
const text = (t: string): Zelle => ({ art: 'text', text: fest(t) })
const offen: Zelle = { art: 'offen' }

export interface Zeile {
  punkt: string
  /** true = Zeile mit Ja oder Nein, zählt für die Summe der erfüllten Punkte. */
  zaehlt: boolean
  zellen: Zelle[]
}

export const zeilen: Zeile[] = [
  {
    punkt: 'Preis im Monat für eine Therapeut:in',
    zaehlt: false,
    zellen: [
      text('0 € BASIC, 49 € PRO'),
      text('9 € Flex, 49 € für die ganze Praxis'),
      text('0 € Gratis, 14,99 € Pro'),
      text('22,95 €'),
      text('49 € LITE, 69 € PRO. Bei Jahreszahlung 29 € und 49 €'),
      text('18 €'),
      text('79 €, jährlich im Voraus'),
    ],
  },
  {
    punkt: 'Endpreis, es kommt keine Umsatzsteuer dazu',
    zaehlt: true,
    zellen: [ja(), nein('kommt dazu'), offen, offen, nein('kommt dazu'), nein('kommt dazu'), nein('kommt dazu')],
  },
  {
    punkt: 'Dauerhaft kostenloser Tarif',
    zaehlt: true,
    zellen: [
      ja('BASIC'),
      nein('30 Tage Test'),
      ja('Gratis-Tarif'),
      nein('14 Tage Test'),
      nein('14 Tage Test'),
      nein('30 Tage Test'),
      nein('2 Wochen Test'),
    ],
  },
  {
    punkt: 'Patient:in braucht weder App noch Konto',
    zaehlt: true,
    zellen: [
      ja('QR-Code oder Link'),
      ja('Link im Browser'),
      ja('QR-Code oder Link'),
      teils('nur mit EasyLink, ohne eigene Übungen'),
      nein('Benutzername und Passwort'),
      nein('Registrierung nötig'),
      offen,
    ],
  },
  {
    punkt: 'Plan auch als Ausdruck',
    zaehlt: true,
    zellen: [ja('mit QR-Code'), offen, ja('mit QR-Code'), ja('mit QR-Code'), ja(), ja('zum Mitgeben'), offen],
  },
  {
    punkt: 'Fertige Aufklärungsvideos für Patient:innen',
    zaehlt: true,
    zellen: [ja('in jedem Tarif'), offen, offen, ja('kurze Lernvideos'), offen, offen, offen],
  },
  {
    punkt: 'Eigene PDFs mitgeben, z. B. Merkblätter',
    zaehlt: true,
    zellen: [ja('in PRO'), offen, offen, ja('Lehrvideos und PDFs'), ja('Dokumente und Formulare'), offen, offen],
  },
  {
    punkt: 'Pläne verkaufen, Beleg im eigenen Namen',
    zaehlt: true,
    zellen: [
      ja('in PRO'),
      nein('keine Abrechnung'),
      offen,
      offen,
      teils('Kurs mit Preis, Bezahlung über eigenen Shop'),
      offen,
      teils('Verkauf möglich, Rechnungen 39 € extra'),
    ],
  },
  {
    punkt: '90 Tage Geld-zurück-Garantie',
    zaehlt: true,
    zellen: [ja('für PRO'), offen, offen, offen, offen, offen, nein('laut AGB keine Rückerstattung')],
  },
  {
    punkt: 'Patientendaten in der EU',
    zaehlt: true,
    zellen: [
      ja('Frankfurt'),
      ja('Stockholm'),
      ja('Frankfurt'),
      ja('Frankfurt, bei de.physitrack.com'),
      ja('Frankfurt, Kontodaten der Praxis in Kanada'),
      offen,
      ja('Deutschland'),
    ],
  },
  {
    punkt: 'Anbieter aus Österreich',
    zaehlt: true,
    zellen: [
      ja('Kärnten'),
      nein('Niederlande'),
      nein('Deutschland'),
      nein('Großbritannien'),
      nein('Kanada'),
      ja('Tirol'),
      ja('Wien'),
    ],
  },
  {
    punkt: 'Eigenes Logo am Plan',
    zaehlt: true,
    zellen: [
      ja('in PRO'),
      ja('in jedem Tarif'),
      ja('auch im Gratis-Tarif'),
      teils('Branding für Unternehmen'),
      ja('ab PRO'),
      teils('ab 10 Therapeut:innen'),
      teils('199 € einmalig'),
    ],
  },
  {
    punkt: 'Übungen',
    zaehlt: false,
    zellen: [
      text('eigens gedrehte Videos, eigene hochladen in PRO'),
      text('Bibliothek mit Videos, eigene hinzufügen'),
      text('über 400'),
      text('über 18.000'),
      text('über 23.000'),
      text('über 1.700'),
      text('die Praxis filmt selbst'),
    ],
  },
]

export const zaehlbar = zeilen.filter((z) => z.zaehlt).length
/** Erfüllte Punkte je Programm: Zahl der Zeilen mit „Ja“. */
export const erfuellt = programme.map((_, i) => zeilen.filter((z) => z.zaehlt && z.zellen[i].art === 'ja').length)
/** Höchster Wert unter den anderen Programmen. */
const hoechsterAnderer = Math.max(...erfuellt.slice(1))

export const kopf = {
  eyebrow: 'Vergleich',
  h1: `Übungsplan-Software im Vergleich: Place of Motion erfüllt ${erfuellt[0]} von ${zaehlbar} Punkten`,
  lead: 'Place of Motion ist das einzige österreichische Programm der sieben mit einem dauerhaft kostenlosen Tarif, und es kommt keine Umsatzsteuer dazu. Hier siehst du alle sieben Punkt für Punkt nebeneinander, mit Quelle und Datum.',
} as const

export const tabelleH2 = `${erfuellt[0]} von ${zaehlbar} Punkten erfüllt, kein anderes Programm kommt über ${hoechsterAnderer}`

export const zahlen = [
  {
    zahl: `${erfuellt[0]} von ${zaehlbar}`,
    text: 'Punkten erfüllt, mehr als jedes andere Programm in diesem Vergleich',
  },
  { zahl: '0 €', text: 'zum Starten. BASIC bleibt kostenlos, ohne Ablaufdatum' },
  { zahl: '49 €', text: 'für PRO im Monat. Endpreis, es kommt keine Umsatzsteuer dazu' },
] as const

export const vorteile = [
  {
    titel: 'Der Preis ist der Preis',
    text: '0 € für BASIC, 49 € im Monat für PRO. Das sind Endpreise, keine Umsatzsteuer. Bei Kinmo, Wibbi, sophyapp und anoah kommt laut deren eigenen Angaben die Umsatzsteuer dazu.',
  },
  {
    titel: 'Deine Patient:innen installieren nichts',
    text: 'QR-Code scannen oder Link öffnen, der Plan öffnet sich im Browser. Ohne App, ohne Konto und ohne Passwort. Wer kein Smartphone hat, bekommt den Ausdruck.',
  },
  {
    titel: 'Aufklärung und PDFs im selben Plan',
    text: 'Fertige Aufklärungsvideos zu Rückenschmerz, Nocebo-Effekt und Heben legst du mit einem Klick dazu. Mit PRO gibst du auch eigene Merkblätter als PDF mit.',
  },
  {
    titel: 'Du kannst Pläne verkaufen',
    text: 'Mit PRO gibst du einen Plan auch gegen Bezahlung weiter. Die App erstellt den Beleg in deinem Namen, das Geld geht direkt an dich.',
    link: { label: 'Übungspläne verkaufen', href: '/uebungsplaene-verkaufen' },
  },
] as const

export const legende = [
  { art: 'ja' as Zellart, text: 'Ja, laut Website des Anbieters. Braucht es einen bestimmten Tarif, steht er dabei' },
  { art: 'teils' as Zellart, text: 'Teilweise, gegen Aufpreis, erst für größere Teams oder nur für einen Teil' },
  { art: 'nein' as Zellart, text: 'Nein, laut Website des Anbieters' },
  { art: 'offen' as Zellart, text: 'Nicht angegeben: auf der Website nichts dazu gefunden' },
]

/** Praxisprogramme mit eingebauten oder angebundenen Übungsplänen. */
export const praxis = {
  h2: 'Place of Motion läuft neben jedem Praxisprogramm',
  lead: 'Du arbeitest schon mit synaptos, treatsoft oder PTPM? Dann bleibt dort alles, wie es ist. Place of Motion öffnest du daneben im Browser, ohne Schnittstelle und ohne Umstellung.',
  spalten: ['Praxisprogramm', 'Übungspläne über', 'Was es kostet', 'Was Patient:innen brauchen'],
  zeilen: [
    {
      name: 'synaptos',
      ueber: 'Wibbi, angebunden',
      kosten: 'eigene Wibbi-Lizenz, in der Gruppenpraxis für jedes Teammitglied',
      brauchen: 'Benutzername und Passwort',
    },
    {
      name: 'treatsoft',
      ueber: 'sophyapp, als Zusatzmodul',
      kosten: 'ab 8 € im Monat, Umsatzsteuer kommt dazu',
      brauchen: 'Registrierung in der App',
    },
    {
      name: 'PTPM',
      ueber: 'trainingsplan2GO, eingebaut',
      kosten: 'im Tarif um 35 € im Monat enthalten, für Mitglieder von Physio Austria 28 €',
      brauchen: 'nicht angegeben',
    },
  ],
  wir: {
    name: 'Place of Motion',
    zusatz: 'läuft neben jedem Praxisprogramm',
    ueber: 'eigenes Programm im Browser, keine Schnittstelle nötig',
    kosten: '0 € BASIC, 49 € PRO, Endpreis',
    brauchen: 'QR-Code oder Link, ohne App und ohne Konto',
  },
} as const

export const fragen: FrageAntwort[] = [
  {
    frage: 'Welche Übungsplan-Software ist die beste für Physiotherapie in Österreich?',
    antwort: `In diesem Vergleich erfüllt Place of Motion ${erfuellt[0]} von ${zaehlbar} Punkten, mehr als jedes andere der sieben Programme. Es ist das einzige österreichische darunter mit einem dauerhaft kostenlosen Tarif, und es kommt keine Umsatzsteuer dazu. Place of Motion ist unser eigenes Programm, die Punkte haben wir ausgewählt.`,
  },
  {
    frage: 'Was kostet Übungsplan-Software für Physiotherapie in Österreich?',
    antwort:
      'Zwischen 0 € und 79 € im Monat für eine Therapeut:in. Dauerhaft kostenlos starten kannst du bei Place of Motion und Physiopass. Bei Kinmo, Wibbi, sophyapp und anoah kommt die Umsatzsteuer dazu. Bei Place of Motion sind es Endpreise: 0 € für BASIC, 49 € im Monat für PRO.',
  },
  {
    frage: 'Bei welcher Software brauchen Patient:innen keine App und kein Konto?',
    antwort:
      'Bei Place of Motion, Kinmo und Physiopass öffnet sich der Plan über einen Link oder QR-Code, ohne App und ohne Konto. Physiopass bietet zusätzlich eine App fürs Handy an. Bei Physitrack melden sich Patient:innen mit Programmcode und Geburtsjahr an, in der App oder im Browser. Aktiviert die Therapeut:in dort EasyLink, geht es auch ohne App und ohne Anmeldung, dann aber nur mit den Inhalten von Physitrack und nicht mit eigenen Übungen. Bei Wibbi legen sie Benutzername und Passwort fest, bei sophyapp registrieren sie sich.',
  },
  {
    frage: 'Welche Übungsplan-Software kommt aus Österreich?',
    antwort:
      'Place of Motion aus Kärnten, sophyapp aus Tirol und anoah aus Wien. Kinmo kommt aus den Niederlanden, Physiopass aus Deutschland, Physitrack aus Großbritannien und Wibbi aus Kanada.',
  },
  {
    frage: 'Place of Motion oder Wibbi: Was ist der Unterschied?',
    antwort:
      'Wibbi hat mit über 23.000 Übungen die größere Bibliothek und ist an das Praxisprogramm synaptos angebunden. Patient:innen legen dort Benutzername und Passwort fest, zu den Preisen kommt die Umsatzsteuer dazu. Bei Place of Motion öffnet sich der Plan ohne Konto per QR-Code oder Link, der Preis ist ein Endpreis, und für verkaufte Pläne erstellt das Programm den Beleg in deinem Namen.',
  },
  {
    frage: 'Gibt es eine deutschsprachige Alternative zu Physitrack?',
    antwort:
      'Ja. Place of Motion, Kinmo, Physiopass, Wibbi, sophyapp und anoah gibt es auf Deutsch. Place of Motion, sophyapp und anoah kommen aus Österreich.',
  },
  {
    frage: 'Kann ich Übungspläne an Patient:innen verkaufen?',
    antwort:
      'Mit Place of Motion PRO legst du einen Preis fest und das Programm erstellt den Beleg in deinem Namen. Bei Wibbi gibst du einem Kurs einen Preis, bezahlt wird über deinen eigenen Shop. Bei anoah ist der Verkauf möglich, Rechnungen und Dokumentation kosten 39 € im Monat extra. Kinmo verweist für Rechnungen auf die Praxisverwaltung.',
    link: { label: 'Übungspläne verkaufen', href: '/uebungsplaene-verkaufen' },
  },
  {
    frage: 'Ersetzt eine Übungsplan-Software meine Praxissoftware?',
    antwort:
      'Nein. Termine, Kassenabrechnung und Dokumentation bleiben in deinem Praxisprogramm. Eine Übungsplan-Software wie Place of Motion macht die Heimübungspläne und läuft daneben im Browser.',
    link: { label: 'Übungsplan-Software für Physiotherapie', href: '/uebungsplan-software' },
  },
]

export const regeln = [
  'Place of Motion ist unser Programm. Damit der Vergleich trotzdem stimmt, steht hier über die anderen nur, was die Anbieter selbst auf ihren Websites schreiben.',
  'Finden wir zu einem Punkt nichts, steht dort „nicht angegeben“. Das zählt weder als Ja noch als Nein.',
  'Die Punkte haben wir ausgewählt. Wo andere mehr bieten, steht es dabei, zum Beispiel bei der Zahl der Übungen.',
] as const

export const korrektur = {
  text: 'Stimmt etwas nicht oder hat sich etwas geändert? Schreib uns, wir bessern es aus:',
  email: 'office@placeofmotion.com',
} as const

/** Quellen je Anbieter, alle am `STAND` gelesen. */
export const quellen: { name: string; links: { label: string; href: string }[] }[] = [
  {
    name: 'Place of Motion',
    links: [
      { label: 'Preise', href: '/#preise' },
      { label: 'AGB', href: '/agb' },
    ],
  },
  {
    name: 'Kinmo',
    links: [
      { label: 'Startseite mit Preisen', href: 'https://kinmo.app/de' },
      { label: 'Selbstständig', href: 'https://kinmo.app/de/selbststaendig' },
      { label: 'Bedingungen', href: 'https://kinmo.app/voorwaarden' },
      { label: 'Datenschutz', href: 'https://kinmo.app/privacy' },
    ],
  },
  {
    name: 'Physiopass',
    links: [
      { label: 'Startseite mit Preisen', href: 'https://www.physiopass.eu/' },
      { label: 'Datenschutz', href: 'https://www.physiopass.eu/privacy' },
      { label: 'Impressum', href: 'https://www.physiopass.eu/impressum' },
    ],
  },
  {
    name: 'Physitrack',
    links: [
      { label: 'Startseite', href: 'https://www.physitrack.com/de' },
      { label: 'Kosten', href: 'https://support.physitrack.com/de/article/159-how-much-does-physitrack-cost' },
      { label: 'Sicherheit', href: 'https://www.physitrack.com/de/security' },
      { label: 'PhysiApp', href: 'https://www.physiapp.com/' },
      { label: 'EasyLink', href: 'https://support.physitrack.com/de/article/2005-physiapp-easylink' },
      { label: 'Lernvideos', href: 'https://www.physitrack.com/de/educational-modules' },
      { label: 'Funktionen', href: 'https://www.physitrack.com/de/features' },
    ],
  },
  {
    name: 'Wibbi',
    links: [
      { label: 'Preise', href: 'https://wibbi.de/preise' },
      { label: 'Programme erstellen', href: 'https://wibbi.de/programme-erstellen' },
      { label: 'Selbstzahler-Angebote', href: 'https://wibbi.de/selbstzahler-angebote' },
      { label: 'Erste Schritte', href: 'https://wibbi.de/starterguide' },
      { label: 'Datenschutz', href: 'https://wibbi.de/datenschutz' },
    ],
  },
  {
    name: 'sophyapp',
    links: [
      { label: 'Startseite', href: 'https://www.sophyapp.com/' },
      { label: 'Software', href: 'https://www.sophyapp.com/software/' },
      { label: 'Preise', href: 'https://www.sophyapp.com/app-preise/' },
      { label: 'Impressum', href: 'https://www.sophyapp.com/impressum-datenschutz/' },
    ],
  },
  {
    name: 'anoah',
    links: [
      { label: 'Seite für Physiotherapie mit Preisen', href: 'https://www.anoah.at/physio/' },
      { label: 'AGB', href: 'https://www.anoah.at/agb/' },
    ],
  },
  {
    name: 'Praxisprogramme',
    links: [
      { label: 'synaptos und Wibbi', href: 'https://synaptos.at/warum-synaptos/heimuebungsprogramm-wibbi/' },
      { label: 'synaptos Preise', href: 'https://synaptos.at/preise/' },
      { label: 'treatsoft Pakete', href: 'https://www.treatsoft.at/packages/' },
      { label: 'PTPM Preise', href: 'https://www.ptpm.at/preise_neu.php' },
    ],
  },
]
