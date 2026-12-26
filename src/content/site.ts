/* ============================================================
 * Inhalts-Layer - eine Wahrheit fuer die Wurzel-Website.
 * Copy woertlich aus Notion „Messaging-Brief Website-Wurzel".
 * Preistabelle: PRO €49 ENTSCHIEDEN 11.07.2026 (Stefan; Notion
 * STAMM §3.2 = Master). Die „39 €" im Umsatzrechner und in den
 * Beispielbildern sind ein pricing-neutrales Beispiel, kein Website-Preis.
 * ============================================================ */

/** Externe Ziele (Appendix E). */
export const links = {
  calendly: 'https://calendly.com/placeofmotion/30min',
  appRegister: 'https://app.placeofmotion.com?register=true',
  appLogin: 'https://app.placeofmotion.com',
  demo: 'https://demo.placeofmotion.com',
  /** Kassen in ThriveCart (neues Aussehen seit 15.11. bzw. 25.11.2026). Die PRO-Kasse wählt ohne
   *  Zusatz „Jährlich" vor, mit ?abo=monat „Monatlich" (Kassen-Skript, 25.11.2026). */
  kassePro: 'https://online.placeofmotion.com/pro/',
  kasseProMonatlich: 'https://online.placeofmotion.com/pro/?abo=monat',
  kasseFoundingMember: 'https://online.placeofmotion.com/founding-member/',
  press: {
    orf: 'https://kaernten.orf.at/stories/3138200/',
    meinbezirk:
      'https://www.meinbezirk.at/klagenfurt/c-wirtschaft/physiotherapie-wird-digital_a3683025',
    kleineZeitung:
      'https://www.kleinezeitung.at/artikel/5711233/Place-of-Motion_Klagenfurter-setzt-auf-interaktive-Bewegung',
  },
} as const

/** Primaere / sekundaere CTA-Beschriftungen (CTA-Hierarchie §3). */
/** Die zwei Knöpfe der Website (Befund 2, Stefan 22.11.2026): überall gleiche Reihenfolge,
 *  „Erstgespräch buchen“ bleibt der grüne Hauptknopf. Unter jedem Knopf steht eine Zeile,
 *  was nach dem Klick passiert. Wortlaut der ersten Zeile laut Calendly am 22.11.2026
 *  („20 Minuten per Videocall, ganz unverbindlich“); BASIC braucht bei der Anmeldung nur
 *  E-Mail, Passwort und ein Häkchen. */
export const cta = {
  primary: { label: 'Erstgespräch buchen', href: links.calendly, zeile: '20 Minuten per Videocall, unverbindlich' },
  secondary: { label: 'Kostenlos BASIC starten', href: links.appRegister, zeile: 'Ohne Kreditkarte' },
} as const

export const nav = {
  /** Nur die internen Sektions-Anker als Textlinks. */
  links: [
    { label: 'Übungen', href: '#uebungen' },
    { label: "So geht's", href: '#so-funktionierts' },
    { label: 'Preise', href: '#preise' },
    { label: 'Fragen', href: '#fragen' },
  ],
  // Login = Sekundär-Aktion (Outline), Booking = Primär-CTA (Fill).
  login: { label: 'Anmelden', href: links.appLogin },
  cta: { label: 'Erstgespräch buchen', href: links.calendly },
} as const

/** Umsatzrechner (Stefan 23.11.2026, Website-Audit Befund 9). Nur Praxis-Umsatz, keine Aussage über
 *  Patient:innen. Startwert 1 Plan pro Woche bewusst vorsichtig (bis 18.11.2026 wurde 1 von 93
 *  vergebenen Plänen verkauft), 39 € wie in allen Beispielbildern der Website.
 *  Monat = 4 Wochen, Jahr = 46 Arbeitswochen (Stefan 23.11.2026). PRO-Preis wie in `tarife`. */
export const rechner = {
  plaene: { min: 1, max: 10, start: 1 },
  preis: { min: 10, max: 80, start: 39 },
  wochenProMonat: 4,
  arbeitswochenProJahr: 46,
  proPreisMonat: 49,
} as const

/** Kundenstimmen (Stefan 18.11.2026, Website-Audit Befund 7).
 *  Beide Texte sind WORTGETREU, nichts umformuliert.
 *  - Leon Fian: seine Google-Bewertung vom 18.11.2026, ganz (nur das Smiley am Ende fehlt).
 *    Freigabe per WhatsApp 18.11.2026, 13:17 („Klar.“) für Bewertung und Namen; der
 *    Praxisname ist nicht erfragt und steht deshalb nicht da. Die fünf Sterne gehören zu
 *    dieser einen Bewertung, es gibt bewusst keine Gesamtnote.
 *  - Sarah Arbeiter: zwei aufeinanderfolgende Sätze aus ihrer Rückmeldung
 *    (Freigabe 23.06.2026: voller Name + Verlinkung OK). Der ganze Text lautete:
 *    „Stefan hat mir vor kurzem sein Tool vorgestellt. Ich bin schon lange auf der Suche
 *    nach einem geeigneten Programm. Stefan hat wirklich alles gut durchdacht und die
 *    leichte und rasche Bedienbarkeit haben mich sofort überzeugt. Die Pläne sind wirklich
 *    schnell erstellt und sie kommen bei meinen PatientInnen gut an. Seit meinem Kauf wurde
 *    das Repertoire an Übungen erweitert und er ist offen für neue Vorschläge. Für den Kauf
 *    war für mich noch entscheidend, dass ich ein regionales Unternehmen unterstütze. Ich
 *    freue mich auf eine weitere Zusammenarbeit!“
 *  Kein „Founding Member“ bei den Namen (Stefan 18.11.2026). */
export interface Stimme {
  text: string
  /** Teil des Textes, der farbig hinterlegt ist (muss wörtlich in `text` vorkommen). */
  hervorgehoben: string
  name: string
  rolle: string
  /** Sterne der einzelnen Bewertung, nur bei Google-Bewertungen. */
  sterne?: number
  quelle?: { label: string; href: string }
}
export const stimmen: { google: Stimme; rueckmeldung: Stimme } = {
  google: {
    text: 'Benutze Place of Motion jetzt schon seit ein paar Monaten. Bin sehr zufrieden mit der einfachen Bedienung und der unkomplizierten Erstellung der Trainingshandouts für meine Patienten. Spare mir damit auch viel Zeit. Kann ich nur empfehlen.',
    hervorgehoben: 'Spare mir damit auch viel Zeit.',
    name: 'Leon Fian',
    rolle: 'Physiotherapeut',
    sterne: 5,
    quelle: { label: 'Google-Bewertung', href: 'https://g.page/r/CeMRxCe_4dpfECE' },
  },
  rueckmeldung: {
    text: 'Stefan hat wirklich alles gut durchdacht und die leichte und rasche Bedienbarkeit haben mich sofort überzeugt. Die Pläne sind wirklich schnell erstellt und sie kommen bei meinen PatientInnen gut an.',
    hervorgehoben: 'Die Pläne sind wirklich schnell erstellt',
    name: 'Sarah Arbeiter',
    rolle: 'Physiotherapeutin',
  },
}

/** Gründer-Absatz, gekürzt für die neue Startseite (Entwurf von Stefan abgenommen 25.12.2026).
 *  Presse nur hier, target=_blank. */
export const founder = {
  heading: 'Aus der Praxis, für die Praxis.',
  paragraph:
    'Ich baue an digitaler Physiotherapie, seit ich 2018 meine Praxis in Klagenfurt eröffnet habe. Als einer der ersten ÖGK-Vertragstherapeuten Kärntens kenne ich beide Welten, Kassenabrechnung und Selbstzahler. Place of Motion ist die konsequente Weiterentwicklung.',
  signature: 'Stefan Mikula, Gründer',
  pressLabel: 'Berichtet in',
  press: [
    { label: 'ORF Kärnten', href: links.press.orf },
    { label: 'MeinBezirk', href: links.press.meinbezirk },
    { label: 'Kleine Zeitung', href: links.press.kleineZeitung },
  ],
} as const

/** Direkter Kontakt, neben den Knöpfen (Stefan 22.11.2026: WhatsApp läuft auf der POM-Nummer). */
export const reden = {
  frage: 'Lieber gleich reden?',
  anrufen: 'Anrufen',
  whatsapp: 'auf WhatsApp schreiben',
  nummer: '0681 20157016',
  telHref: 'tel:+4368120157016',
  whatsappHref: 'https://wa.me/4368120157016',
} as const

/** Schlussband der Unterseiten (FinalCta.tsx). Die Startseite hat einen eigenen Schluss. */
export const finalCta = {
  eyebrow: 'Bereit?',
  heading: 'Aus deinem Wissen wird ein Produkt.',
  // Transparenz-Zeile STATT Preistabelle (§8).
  transparency:
    'Kostenlos mit BASIC starten - PRO schaltet KI, Verkauf und deinen Markenauftritt frei.',
} as const

/* ---------------- Häufige Fragen auf der Startseite (11.11.2026) ----------------
 * Sichtbar zum Aufklappen (sections/start/Fragen.tsx) und wortgleich als FAQPage für Suchmaschinen (seo.ts).
 * Aussagen geprüft gegen AGB Punkt 5, Datenschutzerklärung Punkt 18 und die Preistabelle. */
export const startFragen: { frage: string; antwort: string; link?: { label: string; href: string } }[] = [
  {
    frage: 'Was ist Place of Motion?',
    antwort:
      'Place of Motion ist eine Software aus Kärnten. Physiotherapeut:innen erstellen damit Heimübungspläne mit Übungsvideos und geben sie per QR-Code, Link oder Ausdruck weiter. Patient:innen brauchen weder Konto noch App.',
    link: { label: 'Mehr zur Übungsplan-Software', href: '/uebungsplan-software' },
  },
  {
    frage: 'Wie fange ich an?',
    antwort:
      'Du registrierst dich kostenlos mit BASIC, ohne Kreditkarte, und bestätigst deine E-Mail-Adresse. Place of Motion läuft im Browser, am PC und am Handy, du musst nichts installieren. Wenn du es dir lieber zeigen lässt, buchst du ein Erstgespräch.',
  },
  // Befund 6 (Stefan 22.11.2026): vier neue Fragen, Entwürfe aus Notion SEO-Seite Punkt 4.
  {
    frage: 'Funktioniert das auch für ältere Patient:innen?',
    antwort:
      'Der Plan öffnet sich direkt im Browser, über den QR-Code oder über den Link. Ohne App, ohne Konto und ohne Passwort. Wer kein Smartphone hat oder lieber Papier mag, bekommt den Ausdruck mit Bild und Dosierung zu jeder Übung. Du kannst auch beides mitgeben.',
  },
  {
    frage: 'Ersetzt Place of Motion meine Praxissoftware?',
    antwort:
      'Nein, es ergänzt sie. Termine, Kassenabrechnung und Dokumentation bleiben in deinem bisherigen Programm, die Heimübungspläne machst du mit Place of Motion. Beides läuft nebeneinander, ohne Schnittstelle und ohne Umstellung.',
    link: { label: 'Welches Programm wofür?', href: '/physiotherapie-software' },
  },
  {
    frage: 'Was ist der Unterschied zwischen BASIC und PRO?',
    antwort:
      'Mit BASIC nutzt du die Übungsbibliothek mit Videos, legst Aufklärungsvideos dazu und gibst Pläne mit bis zu 5 Übungen per QR-Code, Link und Ausdruck weiter. PRO bringt dazu den KI-Planassistenten, Vorlagen, dein Logo auf Plan und Ausdruck, eigene Videos und Unterlagen und den Verkauf mit Beleg. PRO kostet 49 € im Monat oder 490 € im Jahr.',
  },
  {
    // Seit 16.12.2026 für alle PRO-Konten der neue Planassistent (Vorgaben antippen statt Freitext,
    // Schalter KI_ASSISTENT=alle). Begriffe wie in der App: Region, Ziel, Gerät, Zeit, Erfahrung, Position, Tauschen.
    frage: 'Was macht der KI-Planassistent?',
    antwort:
      'Du tippst an, was der Plan abdecken soll: Region, Ziel und Gerät, auf Wunsch auch Zeit, Erfahrung und Position. Der Assistent schlägt daraus einen Plan mit Übungen aus der Bibliothek vor. Passt eine Übung nicht, tauschst du sie mit einem Tipp aus. Du prüfst den Vorschlag und entscheidest, was deine Patient:innen bekommen.',
  },
  {
    // Wortlaut Stefan 22.11.2026; geprüft an Lang S, McLelland C, MacDonald D, Hamilton DF:
    // Do digital interventions increase adherence to home exercise rehabilitation?
    // Archives of Physiotherapy 2022;12:24 (10 RCTs, 1.117 Teilnehmende, 7 von 10 mit höherer Übungstreue).
    // Übungstreue ist Verhalten, keine Gesundheitswirkung (Regel 13.10.2026).
    frage: 'Üben Patient:innen mit einem digitalen Plan mehr?',
    antwort:
      'Studien zu digitalen Übungsprogrammen sprechen dafür, zumindest für die ersten Wochen. Eine Übersichtsarbeit über 10 Studien mit rund 1.100 Teilnehmenden fand in 7 Studien eine höhere Übungstreue mit digitalem Programm. In den 3 Studien mit längerer Beobachtung gab es keinen Unterschied (Lang und andere, 2022).',
    link: { label: 'Zur Studie', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9527092/' },
  },
  {
    // Geprüft: AVV-Anlage („bis die Praxis ihn abschaltet … nicht von selbst ab“), Knopf in der App heißt „Plan deaktivieren“.
    frage: 'Was passiert mit dem Plan nach der Behandlung?',
    antwort:
      'Der Plan bleibt über QR-Code und Link erreichbar, bis du ihn deaktivierst oder löschst. Place of Motion schaltet Pläne nicht von selbst ab, du entscheidest bei jedem Plan selbst.',
  },
  {
    // Geld-zurück-Garantie (Stefan 05.12.2026), Wortlaut wie AGB Punkt 5 Absatz 2.
    frage: 'Was, wenn PRO nicht zu mir passt?',
    antwort:
      'Dann bekommst du dein Geld zurück. In den ersten 90 Tagen reicht eine Mail an office@placeofmotion.com, einen Grund brauchst du nicht. Du bekommst alles zurück, was du bis dahin für PRO bezahlt hast. Dein Konto bleibt bestehen und läuft als BASIC weiter.',
  },
  {
    frage: 'Wie erreiche ich dich, wenn etwas nicht klappt?',
    antwort:
      'Direkt bei mir: per Telefon oder WhatsApp unter 0681 20157016 oder per E-Mail an office@placeofmotion.com. Du landest in keinem Callcenter, sondern bei Stefan Mikula, der Place of Motion entwickelt.',
  },
]

/* ---------------- Preise (Zahlen aus Notion, NICHT aus dem Dump) ----------------
 * BASIC gratis · PRO 49 €/Monat oder 490 €/Jahr · Founding Member 15 €/Monat, Preis bleibt.
 * Kündigung wie in AGB Punkt 5, Endpreise wie AGB Punkt 4 (Kleinunternehmer).
 * Grenzen von BASIC laut App.tsx PERMISSIONS: maxLessons 5, canSave false (Entwürfe und Vorlagen),
 * watermark + advertFooter am Ausdruck. Hochladen nur PRO (VideoUploadModal canUpload). */
export const tarife = {
  basic: {
    name: 'BASIC',
    preis: 0,
    zusatz: 'Zum Reinschnuppern, ohne Kreditkarte.',
    punkte: [
      'App und Übungsbibliothek mit Videos',
      'Fertige Aufklärungsvideos',
      'Pläne per QR-Code und als Ausdruck',
      'Bis zu 5 Übungen pro Plan',
    ],
    ohne: 'Nicht dabei: Vorlagen, KI-Planassistent, Verkauf, dein Logo, Ausdruck ohne Wasserzeichen',
    knopf: { label: 'Kostenlos starten', href: links.appRegister },
  },
  pro: {
    name: 'PRO',
    // Jährlich ist vorgewählt (Stefan 22.11.2026). Große Zahl = Preis pro Monat (490 / 12 = 40,83,
    // aufgerundet), die Jahressumme steht darunter.
    jaehrlich: {
      preis: 41,
      zusatz: 'Jährlich abgerechnet: 490 € im Voraus, 2 Monate gratis.',
      kasse: links.kassePro,
    },
    monatlich: {
      preis: 49,
      zusatz: 'Monatlich abgerechnet, jederzeit zum Monatsende kündbar.',
      kasse: links.kasseProMonatlich,
    },
    // Stefan 05.12.2026, AGB Punkt 5. Nur PRO, Founding Member hat keine Garantie.
    garantie: '90 Tage Geld-zurück-Garantie',
    punkte: [
      'Unbegrenzt viele Übungen pro Plan',
      'KI-Planassistent',
      'Entwürfe und Vorlagen speichern',
      'Eigene Übungsvideos und PDFs',
      'Dein Logo in App und Ausdruck, ohne Wasserzeichen',
      'Verkauf als Selbstzahler-Leistung, der Umsatz gehört dir',
    ],
    knopf: { label: 'Erstgespräch buchen', href: links.calendly },
    // Kauf auch ohne Gespräch (Stefan 25.11.2026). Wortlaut wie der Kaufknopf der Kasse.
    direkt: { label: 'Direkt mit PRO starten', zeile: 'Ohne Termin zur Kasse. Die Einschulung buchst du danach.' },
  },
  foundingMember: {
    name: 'Founding Member',
    preis: 15,
    zusatz: 'Alles aus PRO. Der Preis gilt für immer.',
    // Stand 11.11.2026: 7 vergeben (Stefan). Nach jedem Kauf von Hand nachziehen, die Kasse
    // sperrt sich nach dem letzten Platz selbst.
    plaetze: { gesamt: 10, frei: 3 },
    punkte: ['Direkter Draht zur Entwicklung'],
    // Stefan 25.11.2026: danach gibt es Founding Member nicht mehr.
    ohne: 'Sind die letzten Plätze vergeben, gibt es nur noch PRO.',
    knopf: { label: 'Erstgespräch buchen', href: links.calendly },
    direkt: { label: 'Direkt Founding Member werden', href: links.kasseFoundingMember },
  },
  fussnote:
    'Monatlich jederzeit zum Monatsende kündbar, das Jahresabo zum Ende der 12 Monate. Endpreise, keine Umsatzsteuer. Keine versteckten Kosten.',
} as const

export const footer = {
  /** Ohne Anrede, passt für Praxen und Einrichtungen (Befund 12, Stefan 26.11.2026); erster Satz wie die
   *  Zeile über der Startseiten-Überschrift. */
  tagline: 'Übungspläne mit Video für Physiotherapie und Ergotherapie. Ohne App für Patient:innen.',
  address: {
    name: 'Place of Motion',
    street: 'Feistritz 34',
    city: '9560 Feldkirchen',
    owner: 'Stefan Mikula',
    phone: '+43 681 20157016',
    phoneHref: 'tel:+4368120157016',
    email: 'office@placeofmotion.com',
  },
  /** Unterseiten im Fußbereich (Spalte „Mehr lesen“), interne Links. */
  pages: [
    { label: 'Übungsplan-Software', href: '/uebungsplan-software' },
    { label: 'Übungsplan-Software im Vergleich', href: '/uebungsplan-software-vergleich' },
    { label: 'Physiotherapie-Software im Überblick', href: '/physiotherapie-software' },
    { label: 'Übungspläne verkaufen', href: '/uebungsplaene-verkaufen' },
    { label: 'Für Einrichtungen', href: '/einrichtungen' },
  ],
  /** Hinweis für alle, die die frühere Praxis suchen (10.11.2026): „stefan mikula physiotherapie“
   *  führt laut Search Console oft hierher. */
  praxis: {
    text: 'Die Physiotherapie-Praxis von Stefan Mikula heißt jetzt Therapie Welzenegg:',
    label: 'therapiewelzenegg.at',
    href: 'https://therapiewelzenegg.at',
  },
  legal: [
    { label: 'Impressum', href: '/impressum' },
    { label: 'Datenschutz', href: '/datenschutz' },
    { label: 'AGB', href: '/agb' },
    { label: 'Auftragsverarbeitung', href: '/auftragsverarbeitung' },
  ],
} as const

/** Rechtliche Stammdaten fuers Impressum (AT: ECG §5, MedienG §25, GewO).
 *  Leere Strings = vor Veroeffentlichung von Stefan zu ergaenzen; die Seite
 *  zeigt dann einen sichtbaren Platzhalter. Nicht-leere Werte sind sinnvolle
 *  Defaults fuer ein Kaerntner IT-Einzelunternehmen und sollten bestaetigt werden. */
export const impressum = {
  legalForm: 'Einzelunternehmen',
  uid: '', // keine UID - Kleinunternehmer (siehe kleinunternehmer)
  kleinunternehmer: true, // § 6 Abs. 1 Z 27 UStG: keine USt, keine UID
  gisa: '39738837', // GISA-Zahl (BH Feldkirchen, GISA-Auszug 10.07.2026)
  gewerbe: 'Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik',
  gewerbebehoerde: 'Bezirkshauptmannschaft Feldkirchen',
  chamber: 'Wirtschaftskammer Kärnten',
  berufsrecht: 'Gewerbeordnung (GewO), abrufbar über ris.bka.gv.at',
  berufsrechtUrl: 'https://www.ris.bka.gv.at',
  /** Stand je Rechtstext, getrennt gepflegt: nur ändern, wenn sich der jeweilige Text ändert. */
  datenschutzStand: 'Dezember 2026',
  agbStand: 'Dezember 2026',
  // Unterlagen (PDF): Fassung 1.1. Beim Livegang Monat prüfen (AGB und AVV gleich).
  avvFassung: 'Fassung 1.1, Stand November 2026',
  // Praxen über Wellpoint (/agb-wellpoint, /avv-wellpoint), freigegeben von Stefan am 10.12.2026.
  // Wellpoint übermittelt die Fassung der Zustimmung: bei jeder Änderung hochzählen.
  agbWellpointStand: 'Dezember 2026',
  avvWellpointFassung: 'Fassung W-1.0, Stand Dezember 2026',
} as const
