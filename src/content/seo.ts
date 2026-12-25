/** Titel und Beschreibung je Seite. Beim Bauen (scripts/prerender.mjs) landen sie
 *  im <head> der fertigen HTML-Datei, im Browser setzt Seitentitel.tsx sie bei
 *  jedem Seitenwechsel. Hauptadresse ist placeofmotion.com (www leitet dorthin um). */
import { alleFragen, kopf } from './uebungsplanSoftware'
import { startFragen } from './site'
import { NACHTRAG, fragen as vergleichFragen, kopf as vergleichKopf } from './vergleich'
import { STAND as ueberblickStand, fragen as ueberblickFragen, kopf as ueberblickKopf } from './physiotherapieSoftware'

export const SITE_URL = 'https://placeofmotion.com'

export const seiten = {
  '/': {
    // Wortlaut aus der Suchbegriff-Auswertung vom 23.12.2026 (Notion, Gesamtbericht Suchbegriffe):
    // Name vorne, weil fast alle nach „Place of Motion“ suchen; dazu die Wörter der Therapeut:innen.
    title: 'Place of Motion - Übungspläne für Physio- und Ergotherapie',
    description:
      'Stell Heimübungen zu einem Plan mit Video zusammen und gib ihn per QR-Code, Link oder Ausdruck mit. Patient:innen brauchen keine App. Kostenlos starten.',
  },
  '/uebungsplan-software': {
    title: 'Übungsplan-Software für Physiotherapie in Österreich | Place of Motion',
    description:
      'Heimübungspläne mit Video pro Übung erstellen und per QR-Code, Link oder Ausdruck weitergeben, ohne App für Patient:innen. Aus Kärnten, kostenlos starten.',
  },
  '/uebungsplan-software-vergleich': {
    title: 'Übungsplan-Software im Vergleich: 7 Programme für Physiotherapie | Place of Motion',
    description:
      'Place of Motion, Kinmo, Physiopass, Physitrack, Wibbi, sophyapp und anoah im Vergleich: Preis, Umsatzsteuer, App für Patient:innen, Ausdruck, Datenort. Mit Quellen.',
  },
  '/physiotherapie-software': {
    title: 'Physiotherapie-Software in Österreich: Welches Programm wofür? | Place of Motion',
    description:
      'synaptos, treatsoft, appointmed, PTPM und Latido im Überblick: Preis, WAHonline, Kassenabrechnung, Übungspläne. Dazu Place of Motion. Mit Quellen.',
  },
  '/uebungsplaene-verkaufen': {
    title: 'Übungspläne als Selbstzahlerleistung verkaufen | Place of Motion',
    description:
      'Heimübungspläne als Selbstzahlerleistung anbieten: Preis selbst festlegen, bar, mit Karte oder per Überweisung kassieren, Beleg in deinem Namen.',
  },
  '/einrichtungen': {
    title: 'Place of Motion für Krankenhäuser, Reha- und Therapiezentren',
    description:
      'Heimübungspläne mit Video für Ihr ganzes Team: eigene Zugänge, Logo des Hauses, Ausgabe per QR-Code, Patient:innen ohne Konto und ohne App.',
  },
  '/impressum': {
    title: 'Impressum | Place of Motion',
    description: 'Impressum von Place of Motion: Anbieter, Kontakt und Firmendaten.',
  },
  '/datenschutz': {
    title: 'Datenschutzerklärung für Website und App | Place of Motion',
    description:
      'Datenschutzerklärung von Place of Motion für die Website placeofmotion.com und die Web-App: welche Daten, wozu, wie lange, welche Dienstleister.',
  },
  '/agb': {
    title: 'AGB | Place of Motion',
    description: 'Allgemeine Geschäftsbedingungen von Place of Motion.',
  },
  '/auftragsverarbeitung': {
    title: 'Vertrag zur Auftragsverarbeitung | Place of Motion',
    description:
      'Vertrag zur Auftragsverarbeitung nach Art 28 DSGVO für Praxen, die Place of Motion nutzen: Daten, Schutzmaßnahmen, Dienstleister.',
  },
  '/agb-wellpoint': {
    title: 'Zusatzbedingungen für Praxen über Wellpoint | Place of Motion',
    description:
      'Zusatzbedingungen zu den AGB für Praxen, die Place of Motion über die Praxissoftware Wellpoint nutzen: Tarife, Zahlung, Kündigung, Garantie.',
  },
  '/avv-wellpoint': {
    title: 'Vertrag zur Auftragsverarbeitung für Praxen über Wellpoint | Place of Motion',
    description:
      'Vertrag zur Auftragsverarbeitung nach Art 28 DSGVO für Praxen, die Place of Motion über Wellpoint nutzen: Daten, Schutzmaßnahmen, Dienstleister.',
  },
} as const

export type Seitenpfad = keyof typeof seiten

/** Seiten, die man nur über QR-Code, Mail oder einen geteilten Link erreicht (nicht im Index, nicht in der Sitemap). */
export const seitenOhneIndex: Record<string, { title: string; description: string }> = {
  // Nicht im Index: gleicher Baukasten wie auf der Startseite, bei Google soll die Startseite gefunden werden.
  '/plan': {
    title: 'Bau dir deinen ersten Übungsplan | Place of Motion',
    description:
      'Übungen antippen, fertig. Du bekommst den Plan aufs Handy und als PDF per E-Mail. Gratis und ohne Konto, für Physio- und Ergotherapie.',
  },
  '/dein-plan': {
    title: 'Dein Übungsplan | Place of Motion',
    description: 'Probeplan mit Übungsvideos, zusammengestellt auf placeofmotion.com.',
  },
  '/tipps-bestaetigen': {
    title: 'Tipps per E-Mail | Place of Motion',
    description: 'Bestätigung für Tipps und Neues von Place of Motion per E-Mail.',
  },
}

/** Für unbekannte Adressen (404.html, nicht im Index). */
export const nichtGefunden = {
  title: 'Seite nicht gefunden | Place of Motion',
  description: 'Diese Seite gibt es auf placeofmotion.com nicht.',
} as const

/** Firmen-Steckbrief für Suchmaschinen (schema.org), nur auf der Startseite. */
export const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Place of Motion',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logos/pom-olive-icon.svg`,
  email: 'office@placeofmotion.com',
} as const

/** Zusätzliche maschinenlesbare Angaben je Seite (schema.org), landen beim Bauen im <head>.
 *  /uebungsplan-software: Fragen und Antworten wortgleich zum sichtbaren Text, dazu ein Steckbrief
 *  der Software mit den beiden Tarifen. Keine Bewertungen, keine Kundenzahlen. */
export const strukturierteDaten: Partial<Record<Seitenpfad, object[]>> = {
  '/physiotherapie-software': [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: ueberblickKopf.h1,
      url: `${SITE_URL}/physiotherapie-software`,
      description: ueberblickKopf.lead,
      inLanguage: 'de-AT',
      dateModified: ueberblickStand.iso,
      publisher: { '@type': 'Organization', name: 'Place of Motion', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de-AT',
      mainEntity: ueberblickFragen.map((f) => ({
        '@type': 'Question',
        name: f.frage,
        acceptedAnswer: { '@type': 'Answer', text: f.antwort },
      })),
    },
  ],
  '/uebungsplan-software-vergleich': [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: vergleichKopf.h1,
      url: `${SITE_URL}/uebungsplan-software-vergleich`,
      description: vergleichKopf.lead,
      inLanguage: 'de-AT',
      dateModified: NACHTRAG.iso,
      publisher: { '@type': 'Organization', name: 'Place of Motion', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de-AT',
      mainEntity: vergleichFragen.map((f) => ({
        '@type': 'Question',
        name: f.frage,
        acceptedAnswer: { '@type': 'Answer', text: f.antwort },
      })),
    },
  ],
  '/': [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de-AT',
      mainEntity: startFragen.map((f) => ({
        '@type': 'Question',
        name: f.frage,
        acceptedAnswer: { '@type': 'Answer', text: f.antwort },
      })),
    },
  ],
  '/uebungsplan-software': [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de-AT',
      mainEntity: alleFragen.map((f) => ({
        '@type': 'Question',
        name: f.frage,
        acceptedAnswer: { '@type': 'Answer', text: f.antwort },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Place of Motion',
      url: `${SITE_URL}/uebungsplan-software`,
      description: kopf.lead,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Übungsplan-Software für Physiotherapie',
      operatingSystem: 'Web',
      inLanguage: 'de-AT',
      publisher: { '@type': 'Organization', name: 'Place of Motion', url: `${SITE_URL}/` },
      offers: [
        { '@type': 'Offer', name: 'BASIC', price: '0', priceCurrency: 'EUR' },
        {
          '@type': 'Offer',
          name: 'PRO',
          price: '49',
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '49',
            priceCurrency: 'EUR',
            billingDuration: 'P1M',
          },
        },
      ],
    },
  ],
}
