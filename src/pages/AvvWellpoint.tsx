import { impressum } from '../content/site'
import { DruckKnopf } from '../components/DruckKnopf'

/** Vertrag zur Auftragsverarbeitung für Praxen, die Place of Motion über Wellpoint nutzen.
 *  Wortlaut aus avv-praxen-ueber-wellpoint-entwurf-2.md mit Stefans Entscheidungen vom
 *  10.12.2026 (1.4 Gemeinschaftspraxen). Die Adresse /avv-wellpoint ist Wellpoint zugesagt und
 *  darf sich nicht ändern. Änderungen nur nach Freigabe durch Stefan (13.1: 30 Tage Vorlauf).
 *  Fassung und Stand stehen in content/site.ts. */
export default function AvvWellpoint() {
  return (
    <main style={{ background: '#fff' }}>
      <div className="section prose">
        <h1>Vertrag zur Auftragsverarbeitung für Praxen, die Place of Motion über Wellpoint nutzen</h1>
        <p className="lead">nach Art 28 der Datenschutz-Grundverordnung (DSGVO)</p>
        <p className="lead">{impressum.avvWellpointFassung}</p>
        <DruckKnopf />

        <h2>Die Parteien</h2>
        <p>
          <strong>Die Praxis</strong> ist die Person oder das Unternehmen, das Place of Motion in
          der Praxissoftware Wellpoint bucht. Sie ist Verantwortliche im Sinne der DSGVO.
        </p>
        <p>
          <strong>Place of Motion</strong> ist Stefan Mikula, Place of Motion, Einzelunternehmen,
          Feistritz 34, 9560 Feldkirchen, Österreich, GISA-Zahl 39738837,
          E-Mail <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>,
          Telefon <a href="tel:+4368120157016">+43 681 20157016</a>. Place of Motion ist
          Auftragsverarbeiter.
        </p>
        <p>Place of Motion ist ein Einzelunternehmen ohne Mitarbeiterinnen und Mitarbeiter.</p>
        <p>
          <strong>Wellpoint</strong> ist die PCM Solution GmbH, Kohlerweg 155, 5531 Eben im Pongau,
          Betreiberin der Praxissoftware Wellpoint. Wellpoint ist nicht Partei dieses Vertrags.
          Wellpoint verarbeitet die Daten der Praxis nach einem eigenen Vertrag mit der Praxis und
          übermittelt sie im Auftrag der Praxis an Place of Motion.
        </p>

        <h2>1. Worum es geht</h2>
        <p>
          1.1 Place of Motion betreibt eine Schnittstelle und eine Plan-Seite unter
          plan.placeofmotion.com. Über Wellpoint stellt die Praxis Heimübungspläne mit
          Übungsvideos aus dem Katalog von Place of Motion zusammen. Wellpoint übermittelt sie an
          Place of Motion. Patientinnen und Patienten öffnen ihren Plan über einen Link oder
          QR-Code auf der Plan-Seite, ohne Anmeldung, und können ihn ausdrucken. Dabei verarbeitet
          Place of Motion personenbezogene Daten im Auftrag der Praxis.
        </p>
        <p>
          1.2 Welche Daten das sind, wen sie betreffen, wozu sie verarbeitet werden und wie lange,
          steht in <strong>Anlage 1</strong>.
        </p>
        <p>
          1.3 Dieser Vertrag ergänzt die <a href="/agb">Allgemeinen Geschäftsbedingungen</a> von
          Place of Motion und die{' '}
          <a href="/agb-wellpoint">
            Zusatzbedingungen für Praxen, die Place of Motion über Wellpoint nutzen
          </a>{' '}
          (gemeinsam „AGB“). In Fragen des Datenschutzes geht er den AGB vor.
        </p>
        <p>
          1.4 Wer in Wellpoint zustimmt, stimmt für die Praxis zu. Arbeiten in der Praxis mehrere
          selbstständige Therapeutinnen und Therapeuten, die jeweils selbst Verantwortliche sind,
          gilt dieser Vertrag mit jeder und jedem von ihnen für die eigenen Patientinnen und
          Patienten. Die zustimmende Person sichert zu, dass sie für alle zustimmen darf.
        </p>

        <h2>2. Abschluss und Dauer</h2>
        <p>
          2.1 Der Vertrag kommt zustande, wenn die Praxis ihm in Wellpoint zustimmt, wenn sie Place
          of Motion bucht oder freischaltet. Wellpoint übermittelt Place of Motion den Zeitpunkt der
          Zustimmung und die Fassung dieses Vertrags. Ohne Zustimmung legt Wellpoint die Praxis bei
          Place of Motion nicht an.
        </p>
        <p>
          2.2 Der Vertrag gilt, solange die Praxis Place of Motion nutzt, also bis zum Ende der
          Nutzung nach 10.2. Ein Wechsel des Tarifs, etwa zwischen Gratis und PRO, ändert daran
          nichts.
        </p>
        <p>
          2.3 Der Vertrag endet erst, wenn Place of Motion die Daten der Praxis nach Punkt 10
          gelöscht hat.
        </p>

        <h2>3. Weisungen</h2>
        <p>
          3.1 Place of Motion verarbeitet die Daten nur auf dokumentierte Weisung der Praxis, auch
          in Bezug auf Übermittlungen in Drittländer. Weisungen sind dieser Vertrag, die AGB und
          alles, was die Praxis in Wellpoint auslöst und was Wellpoint dafür an die Schnittstelle
          schickt, zum Beispiel einen Plan anlegen, ändern, abschalten oder löschen.
        </p>
        <p>
          3.2 Weitere Weisungen erteilt die Praxis per E-Mail
          an <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>, und zwar von
          der E-Mail-Adresse, die Wellpoint bei der Buchung übermittelt hat.
        </p>
        <p>
          3.3 Ist Place of Motion durch das Recht der Europäischen Union oder Österreichs zu einer
          Verarbeitung verpflichtet, teilt Place of Motion das der Praxis vorher mit, soweit das
          Gesetz eine solche Mitteilung nicht wegen eines wichtigen öffentlichen Interesses
          verbietet.
        </p>
        <p>
          3.4 Hält Place of Motion eine Weisung für rechtswidrig, teilt Place of Motion das der
          Praxis unverzüglich mit und darf die Ausführung aussetzen, bis die Praxis die Weisung
          bestätigt oder ändert.
        </p>
        <p>
          3.5 Verlangt eine Behörde von Place of Motion die Herausgabe von Daten der Praxis,
          informiert Place of Motion die Praxis unverzüglich, soweit das gesetzlich erlaubt ist,
          und verweist die Behörde an die Praxis.
        </p>

        <h2>4. Eigene Zwecke und Zahlen</h2>
        <p>
          4.1 Place of Motion verarbeitet die Daten nicht für eigene Zwecke, gibt sie nicht an
          Dritte weiter und verwendet sie nicht für Profilbildung oder Werbung. Ausgenommen sind nur
          die Zahlen nach 4.2 und 4.3. Dritte in diesem Sinn sind nicht die Dienstleister nach
          Anlage 3 und nicht Wellpoint, soweit Wellpoint die Daten im Auftrag der Praxis abruft.
        </p>
        <p>
          4.2 <strong>Zahlen je Praxis.</strong> Place of Motion zählt, wie viele Zugänge, Pläne,
          Fassungen, Öffnungen, Videoabrufe und Planvorschläge es gibt, auch je Praxis. Diese
          Zahlen verwendet Place of Motion für die Abrechnung, den Betrieb, die Fehlersuche und um
          der Praxis auf Anfrage zu helfen. Wellpoint kann sie je Praxis und Monat über die
          Schnittstelle abrufen. Place of Motion verwendet die Zahlen der Praxis nicht, um die
          Praxis zu bewerben.
        </p>
        <p>
          4.3 <strong>Gesamtzahlen.</strong> Die Praxis beauftragt Place of Motion, aus den Daten
          Gesamtzahlen zu bilden, die keine Person, keine Praxis und keinen Plan erkennen lassen.
          Beispiele sind die Zahl der Pläne je Monat, der Anteil der geöffneten Pläne und wie oft
          eine Übung oder eine Dosierung vergeben wird. Place of Motion verwendet diese Zahlen, um
          den Dienst zu betreiben und zu verbessern, etwa die Übungsbibliothek. Place of Motion
          nennt sie nie zusammen mit dem Namen einer Praxis.
        </p>
        <p>
          4.4 Place of Motion verwendet die Daten nicht zum Training, zur Verbesserung oder zur
          Entwicklung von KI-Modellen, auch nicht in anonymisierter oder pseudonymisierter Form.
        </p>

        <h2>5. Vertraulichkeit</h2>
        <p>
          5.1 Zugang zu den Daten hat nur Stefan Mikula. Er behandelt sie vertraulich, auch nach dem
          Ende dieses Vertrags.
        </p>
        <p>
          5.2 Setzt Place of Motion künftig weitere Personen mit Zugang zu den Daten ein,
          verpflichtet Place of Motion sie vorher schriftlich zur Vertraulichkeit und zum
          Datengeheimnis nach § 6 DSG. Diese Pflicht gilt auch nach dem Ende ihrer Tätigkeit.
        </p>
        <p>
          5.3 Place of Motion beachtet, dass die Daten der beruflichen Verschwiegenheitspflicht der
          Praxis unterliegen.
        </p>
        <p>
          5.4 Place of Motion sieht Inhalte von Plänen nur ein, soweit es für den Betrieb, die
          Fehlersuche, eine Löschung oder die Hilfe im Einzelfall nötig ist. In die Pläne der Praxis
          sieht Place of Motion zur Hilfe nur auf Anfrage der Praxis oder von Wellpoint in ihrem
          Namen. Die Anfrage dient als Nachweis.
        </p>

        <h2>6. Sicherheit</h2>
        <p>
          6.1 Heimübungspläne können Rückschlüsse auf die Gesundheit zulassen. Place of Motion
          behandelt sie als Gesundheitsdaten im Sinne des Art 9 DSGVO.
        </p>
        <p>
          6.2 Place of Motion trifft die technischen und organisatorischen Maßnahmen nach{' '}
          <strong>Anlage 2</strong> (Art 32 DSGVO). Place of Motion darf sie ändern, wenn das
          Schutzniveau dadurch nicht sinkt. Die jeweils aktuelle Anlage 2 stellt Place of Motion der
          Praxis auf Anfrage zur Verfügung.
        </p>
        <p>
          6.3 Place of Motion prüft Anlage 2 und Anlage 3 mindestens einmal jährlich und hält das
          Ergebnis schriftlich fest.
        </p>

        <h2>7. Unterauftragsverarbeiter</h2>
        <p>
          7.1 Die Praxis erlaubt Place of Motion, die in <strong>Anlage 3 Teil A</strong> genannten
          Unterauftragsverarbeiter einzusetzen.
        </p>
        <p>
          7.2 Die Praxis erlaubt Place of Motion allgemein, Unterauftragsverarbeiter zu wechseln
          oder weitere einzusetzen. Place of Motion kündigt jede solche Änderung mindestens 14 Tage
          vorher per E-Mail an die Adresse nach 3.2 an. Das gilt auch für einen neuen Dienst nach
          Anlage 3 Teil B.
        </p>
        <p>
          7.3 Die Praxis kann der Änderung bis zu ihrem Wirksamwerden per E-Mail widersprechen.
          Kann Place of Motion die Änderung nicht abwenden, können beide Seiten die Nutzung von
          Place of Motion und diesen Vertrag sofort beenden. Im Voraus bezahlte Entgelte für die
          Zeit nach dem Ende werden der Praxis über Wellpoint anteilig zurückgezahlt.
        </p>
        <p>
          7.4 Place of Motion schließt mit jedem Unterauftragsverarbeiter einen Vertrag, der ihm im
          Wesentlichen dieselben Datenschutzpflichten auferlegt wie dieser Vertrag (Art 28 Abs 4
          DSGVO). Wo deren Zusagen abweichen, etwa bei der Meldefrist für Datenpannen, steht das in
          Anlage 3.
        </p>
        <p>
          7.5 Kommt ein Unterauftragsverarbeiter seinen Datenschutzpflichten nicht nach, haftet
          Place of Motion der Praxis dafür nach Punkt 12.
        </p>
        <p>
          7.6 Keine Unterauftragsverarbeiter sind Nebenleistungen ohne Zugriff auf die Daten, etwa
          Telekommunikation.
        </p>
        <p>
          7.7 Die Unterauftragsverarbeiter setzen ihrerseits weitere Dienstleister ein. Wo deren
          Listen zu finden sind, steht in Anlage 3. Erfährt Place of Motion von einer Änderung, die
          den Speicherort der Daten oder eine Übermittlung in ein Drittland betrifft, informiert
          Place of Motion die Praxis.
        </p>

        <h2>8. Ort der Verarbeitung, Drittländer</h2>
        <p>
          8.1 Personenbezogene Daten verarbeitet Place of Motion nur in der Europäischen Union. Die
          Server und die Datenbank stehen bei Hetzner in Deutschland, die Sicherungskopie liegt bei
          Hetzner in Finnland, die Videos liegen bei Bunny in Frankfurt am Main. Bunny liefert die
          Videodateien nur von Standorten in der Europäischen Union aus.
        </p>
        <p>
          8.2 Eine Übermittlung in ein Drittland ist nur mit vorheriger Zustimmung der Praxis in
          Textform zulässig, und nur wenn die Voraussetzungen der Art 44 bis 49 DSGVO erfüllt sind.
          Das gilt auch für einen Fernzugriff aus einem Drittland.
        </p>
        <p>
          8.3 <strong>Planvorschlag.</strong> Ist der Planvorschlag für die Praxis eingeschaltet,
          fragt Place of Motion dafür den KI-Dienst nach Anlage 3 Teil B an. Dieser erhält nur
          Werte, die aus festen Listen angetippt werden (zum Beispiel Körperregion, Ziel, Dauer),
          und die dazu passenden Übungen aus dem Katalog. Er erhält nichts zu Praxis, Plan,
          Therapeutin, Therapeut, Patientin oder Patient und keine Kennung. Freien Text nimmt der
          Planvorschlag nicht an. Damit werden keine personenbezogenen Daten übermittelt. Die Praxis
          kann den Planvorschlag in Wellpoint abschalten lassen.
        </p>

        <h2>9. Unterstützung der Praxis</h2>
        <p>
          9.1 <strong>Rechte der Patientinnen und Patienten.</strong> Über Wellpoint kann die Praxis
          jeden Plan mit allen Fassungen und Öffnungen abrufen, ändern, abschalten und löschen.
          Damit kann sie Anfragen nach Kapitel III DSGVO selbst erfüllen. Place of Motion kennt
          keine Namen und kann einen Plan keiner Person zuordnen. Braucht die Praxis darüber hinaus
          Hilfe, unterstützt Place of Motion sie auf Anfrage.
        </p>
        <p>
          9.2 Wendet sich eine betroffene Person direkt an Place of Motion, leitet Place of Motion
          die Anfrage unverzüglich, spätestens binnen 3 Werktagen, an die Praxis weiter und teilt
          das der Person mit. Lässt sich die Praxis nicht zuordnen, bittet Place of Motion die
          Person, sich an ihre Praxis zu wenden.
        </p>
        <p>
          9.3 <strong>Verletzung des Schutzes personenbezogener Daten.</strong> Place of Motion
          meldet der Praxis jede Verletzung, die ihre Daten betrifft, und einen begründeten Verdacht
          darauf unverzüglich, spätestens binnen 24 Stunden, nachdem Place of Motion davon erfahren
          hat. Dafür genügt eine kurze Erstmeldung per E-Mail an die Adresse nach 3.2 mit dem, was
          bis dahin bekannt ist. Die übrigen Angaben nach Art 33 Abs 3 DSGVO reicht Place of Motion
          unverzüglich nach, sobald sie vorliegen. Place of Motion informiert innerhalb derselben
          Frist auch Wellpoint, damit Wellpoint die Praxis unterstützen kann.
        </p>
        <p>
          9.4 Erfährt Place of Motion von der Verletzung durch einen Unterauftragsverarbeiter, läuft
          die Frist ab dessen Meldung an Place of Motion.
        </p>
        <p>
          9.5 Place of Motion ergreift unverzüglich Maßnahmen, um den Schaden einzudämmen, und hält
          den Vorfall schriftlich fest. Ob eine Verletzung der Datenschutzbehörde oder den
          betroffenen Personen gemeldet wird, entscheidet die Praxis.
        </p>
        <p>
          9.6 <strong>Weitere Pflichten der Praxis.</strong> Place of Motion unterstützt die Praxis
          auf Anfrage bei ihren Pflichten nach Art 32 bis 36 DSGVO (Sicherheit, Meldungen,
          Datenschutz-Folgenabschätzung, vorherige Konsultation), soweit es um die Verarbeitung
          durch Place of Motion geht.
        </p>
        <p>
          9.7 Place of Motion stellt der Praxis über Wellpoint einen Textbaustein für ihre
          Datenschutzinformation an Patientinnen und Patienten (Art 13 DSGVO) zur Verfügung.
        </p>
        <p>
          9.8 <strong>Kontrolle.</strong> Place of Motion stellt der Praxis auf Anfrage alle
          Informationen zur Verfügung, die sie braucht, um die Einhaltung dieses Vertrags zu prüfen.
          Dazu gehören Anlage 2, die Verträge mit den Unterauftragsverarbeitern und schriftliche
          Auskünfte. Reicht das nicht aus, kann die Praxis nach Terminvereinbarung selbst prüfen
          oder eine zur Verschwiegenheit verpflichtete Person damit beauftragen. Place of Motion
          betreibt keine eigenen Rechenzentren. Die Prüfung findet deshalb in der Regel per
          Videogespräch mit Einsicht in die Einstellungen der Dienste statt. Eine Kontrolle vor Ort
          ist nach einer Datenpanne, bei begründetem Verdacht oder wenn Unterlagen und
          Videogespräch nachweislich nicht reichen zulässig, mit mindestens 14 Tagen Vorlauf, nach
          einer Datenpanne auch kurzfristig.
        </p>
        <p>
          9.9 Place of Motion führt ein Verzeichnis der Verarbeitungstätigkeiten nach Art 30 Abs 2
          DSGVO.
        </p>

        <h2>10. Ende, Rückgabe und Löschung</h2>
        <p>
          10.1 <strong>Einzelne Pläne</strong> löscht die Praxis über Wellpoint selbst. Mit dem
          Löschen sind der Plan, alle seine Fassungen, seine Öffnungen und die dazu gespeicherten
          PDFs sofort aus der Datenbank entfernt. Der Link des Plans funktioniert dann nicht mehr.
        </p>
        <p>
          10.2 <strong>Ende der Nutzung.</strong> Die Nutzung endet, wenn die Praxis Place of Motion
          in Wellpoint ganz beendet (nicht nur PRO), wenn ihr Vertrag mit Wellpoint endet oder wenn
          sie per E-Mail die Löschung verlangt. Dann löscht Place of Motion binnen 30 Tagen alle
          Daten der Praxis nach diesem Vertrag: Name, Logo, Kennung, Einstellungen und alle Pläne.
          Die Frist beginnt, sobald Place of Motion vom Ende erfährt, in Wellpoint-Fällen durch die
          Meldung von Wellpoint. Mit der Löschung funktionieren die ausgegebenen Links und QR-Codes
          nicht mehr. Wechselt die Praxis nur von PRO auf Gratis, wird nichts gelöscht.
        </p>
        <p>
          10.3 Bis zur Löschung kann die Praxis jeden Plan über Wellpoint abrufen und als PDF
          speichern. Auf Wunsch stellt Place of Motion der Praxis einmal einen Auszug ihrer Pläne in
          einem gängigen, maschinenlesbaren Format bereit.
        </p>
        <p>
          10.4 Endet die Zusammenarbeit von Place of Motion und Wellpoint, informiert Place of
          Motion die Praxis per E-Mail, ab wann Place of Motion in Wellpoint nicht mehr zur
          Verfügung steht und wie sie Place of Motion direkt weiter nutzen kann. Erklärt die Praxis
          nicht bis zu diesem Tag, Place of Motion weiter zu nutzen, gilt 10.2.
        </p>
        <p>
          10.5 Nicht gelöscht werden die Zählung für die Abrechnung und die Gesamtzahlen nach 4.3.
          Nach der Löschung der Praxis enthalten sie keinen Bezug mehr zu einer Praxis, einem Plan
          oder einer Person.
        </p>
        <p>
          10.6 Das Protokoll der Schnittstelle (ohne Inhalte) wird nach 30 Tagen gelöscht.
          Abgelegte PDFs, die 30 Tage nicht abgerufen wurden, werden gelöscht.
        </p>
        <p>
          10.7 Sicherungskopien laufen im Sicherungszyklus aus, spätestens 60 Tage nach der
          Löschung. Bis dahin verwendet Place of Motion sie nur, um nach einem Ausfall den Betrieb
          wiederherzustellen. Muss Place of Motion eine Sicherung zurückspielen, informiert Place of
          Motion die Praxis und Wellpoint, damit Löschungen seit dem Stand der Sicherung wiederholt
          werden können.
        </p>
        <p>10.8 Place of Motion bestätigt der Praxis die Löschung nach 10.2 per E-Mail.</p>
        <p>
          10.9 Place of Motion löscht nicht, soweit ein Gesetz der Europäischen Union oder
          Österreichs Place of Motion zur Aufbewahrung verpflichtet. Die Daten werden dann gesperrt
          und nur für diesen Zweck verarbeitet.
        </p>
        <p>
          10.10 <strong>Aufbewahrungspflichten der Praxis.</strong> Place of Motion ist kein Archiv.
          Pflichten der Praxis zur Dokumentation und Aufbewahrung erfüllt die Praxis selbst, etwa in
          Wellpoint.
        </p>

        <h2>11. Pflichten der Praxis</h2>
        <p>
          11.1 Die Praxis ist dafür verantwortlich, dass sie die Daten verarbeiten darf, und
          informiert ihre Patientinnen und Patienten über die Verarbeitung (Art 13 DSGVO). Dafür
          gibt es den Textbaustein nach 9.7.
        </p>
        <p>
          11.2 Die Schnittstelle hat keine Felder für Namen, Geburtsdaten, Anschriften, Diagnosen
          oder Patientennummern. Die Praxis trägt solche Angaben auch nicht in freie Felder ein,
          etwa in den Namen des Plans oder in Hinweise. Eigene Inhalte der Praxis zeigen keine
          Patientinnen und Patienten und enthalten keine Angaben zu ihnen.
        </p>
        <p>
          11.3 Die Praxis schickt Place of Motion keine Patientendaten per E-Mail oder Messenger.
          Braucht Place of Motion für eine Hilfestellung Einblick, sieht Place of Motion die Daten
          in der Datenbank ein (5.4).
        </p>

        <h2>12. Haftung</h2>
        <p>
          12.1 Für die Haftung zwischen der Praxis und Place of Motion gelten die AGB. Das gilt auch
          für Schäden, die ein Unterauftragsverarbeiter verursacht, und für den Rückgriff nach Art
          82 Abs 5 DSGVO.
        </p>
        <p>12.2 Ansprüche betroffener Personen nach Art 82 DSGVO bleiben unberührt.</p>

        <h2>13. Schlussbestimmungen</h2>
        <p>
          13.1 Place of Motion kann diesen Vertrag ändern, wenn sich die Rechtslage, der Dienst oder
          die eingesetzten Dienstleister ändern. Place of Motion kündigt die Änderung mindestens 30
          Tage vorher per E-Mail an. Für einen Wechsel von Unterauftragsverarbeitern gilt Punkt 7.
          Ist die Praxis nicht einverstanden, kann sie bis zum Wirksamwerden kündigen und die
          Löschung nach 10.2 verlangen.
        </p>
        <p>
          13.2 Es gilt österreichisches Recht unter Ausschluss der Verweisungsnormen und des
          UN-Kaufrechts. Für den Gerichtsstand gelten die AGB.
        </p>
        <p>13.3 Ist eine Bestimmung unwirksam, bleibt der Vertrag im Übrigen wirksam.</p>
        <p>
          13.4 Zuständige Aufsichtsbehörde ist die österreichische Datenschutzbehörde, Barichgasse
          40-42, 1030 Wien.
        </p>

        <h2 className="teil">Anlage 1: Gegenstand, Daten, betroffene Personen, Dauer</h2>

        <h3>A. Gegenstand und Zweck</h3>
        <p>
          Betrieb der Schnittstelle und der Plan-Seite von Place of Motion für die Praxis, die Place
          of Motion über Wellpoint nutzt. Wellpoint legt im Auftrag der Praxis die Praxis und ihre
          Heimübungspläne an. Patientinnen und Patienten öffnen ihren Plan über einen Link oder
          QR-Code ohne Anmeldung, sehen die Übungsvideos und können den Plan ausdrucken. Auf Wunsch
          der Praxis schlägt der Planvorschlag Übungen vor.
        </p>
        <p>
          Art der Verarbeitung: Speichern, Anzeigen auf der Plan-Seite, Erzeugen einer Druckfassung
          (PDF), Zählen, Abrufen durch Wellpoint im Auftrag der Praxis, Löschen.
        </p>
        <p>
          Zweck: Bereitstellung von Heimübungsplänen für die Patientinnen und Patienten der Praxis.
          Zahlen nach 4.2 und 4.3. Keine sonstigen eigenen Zwecke von Place of Motion.
        </p>

        <h3>B. Betroffene Personen</h3>
        <ul>
          <li>Patientinnen und Patienten der Praxis (ohne Namen, über den Plan)</li>
          <li>
            Therapeutinnen und Therapeuten der Praxis (Kennung bei Wellpoint, gegebenenfalls Name
            im Praxisnamen oder Logo)
          </li>
        </ul>

        <h3>C. Arten von Daten</h3>
        <ol>
          <li>
            <strong>Pläne:</strong> Name des Plans, Abschnitte, Übungen aus dem Katalog mit
            Dosierung und Hinweisen, Infobausteine, Verweise auf eigene Inhalte der Praxis (die
            https-Adresse mit Titel und Beschreibung, bei Videos die Adresse eines Vorschaubilds),
            Kennung der erstellenden Person bei Wellpoint (kein Name), Zufallscode des Links. Jede
            Änderung wird als neue Fassung gespeichert. Pläne können Rückschlüsse auf die Gesundheit
            zulassen (Art 9 DSGVO).
          </li>
          <li>
            <strong>Öffnungen:</strong> nur Plan, Fassung und Zeitpunkt. Keine IP-Adresse, kein
            Gerät, kein Browser.
          </li>
          <li>
            <strong>Praxis:</strong> Name der Praxis, Kennung bei Wellpoint, Dokumentfarbe, Logo,
            Zahl der Zugänge, Einstellungen. Der Name kann den Namen einer Therapeutin oder eines
            Therapeuten enthalten.
          </li>
          <li>
            <strong>Zählung für die Abrechnung:</strong> Praxis, Art des Ereignisses, Zeitpunkt,
            ohne Plan und ohne Inhalt.
          </li>
          <li>
            <strong>Protokoll der Schnittstelle:</strong> Aufrufe ohne Inhalte und ohne Adressen von
            Personen.
          </li>
          <li>
            <strong>Druckfassungen (PDF)</strong> eines Plans. Für die PDF ruft der Server von Place
            of Motion die Bilder und Vorschaubilder eigener Inhalte bei Wellpoint ab und übernimmt
            sie in die Datei.
          </li>
          <li>
            <strong>Planvorschlag:</strong> wird nicht gespeichert, nur je Praxis und Tag gezählt.
          </li>
          <li>
            <strong>Protokoll des Webservers bei Hetzner:</strong> Der Webserver protokolliert jeden
            Aufruf mit Zeitpunkt, aufgerufener Adresse (bei der Plan-Seite mit dem Zufallscode),
            Browserkennung und gekürzter IP-Adresse. Hetzner ersetzt den letzten Teil der
            IP-Adresse durch einen Zufallswert. Diese Protokolle werden spätestens nach 9 Tagen
            gelöscht.
          </li>
          <li>
            <strong>Protokoll von Bunny</strong> beim Abspielen eines Videos: höchstens 3 Tage,
            IP-Adresse gekürzt.
          </li>
        </ol>

        <h3>D. Was nicht verarbeitet wird</h3>
        <p>
          Namen, Geburtsdaten, Anschriften, Diagnosen und Patientennummern von Patientinnen und
          Patienten (11.2). Eigene Videos, Bilder und PDFs der Praxis liegen bei Wellpoint. Place of
          Motion speichert ihre Adresse. Auf der Plan-Seite lädt das Gerät der Patientin oder des
          Patienten sie direkt von Wellpoint. Nur für die PDF ruft Place of Motion Bilder und
          Vorschaubilder ab (Anlage 1 C Nr. 6).
        </p>

        <h3>E. Was nicht unter diesen Vertrag fällt</h3>
        <p>
          Die Daten der Praxis als Kundin von Place of Motion verarbeitet Place of Motion als
          eigener Verantwortlicher. Das sind Name und E-Mail-Adresse der Praxis und der
          Therapeutinnen und Therapeuten, die Wellpoint bei der Buchung übermittelt, der Zeitpunkt
          der Zustimmung zu AGB und diesem Vertrag, der gebuchte Tarif, der Zahlungsverkehr mit
          Wellpoint und E-Mails an die Praxis. Hat eine Person zugestimmt, E-Mails von Place of
          Motion zu bekommen, gilt dafür ihre Einwilligung. Für all das gilt die{' '}
          <a href="/datenschutz">Datenschutzerklärung von Place of Motion</a>.
        </p>

        <h3>F. Dauer</h3>
        <ul>
          <li>
            Pläne mit Fassungen und Öffnungen: bis die Praxis sie löscht oder bis zur Löschung nach
            10.2.
          </li>
          <li>Protokoll der Schnittstelle: 30 Tage.</li>
          <li>Protokoll des Webservers bei Hetzner: höchstens 9 Tage.</li>
          <li>Abgelegte PDFs: 30 Tage nach dem letzten Abruf.</li>
          <li>Zähler des Planvorschlags: 7 Tage.</li>
          <li>Sicherungskopien: höchstens 60 Tage.</li>
        </ul>

        <h2 className="teil">Anlage 2: Technische und organisatorische Maßnahmen</h2>
        <p>
          Stand Dezember 2026. Hier steht nur, was umgesetzt ist. Place of Motion hat keine
          Zertifizierung und lässt keine Penetrationstests durchführen.
        </p>

        <h3>A. Vertraulichkeit</h3>
        <ul>
          <li>
            Keine eigenen Rechenzentren. Server und Datenbank laufen bei Hetzner in Deutschland,
            unter den Maßnahmen von Hetzner (Vertrag zur Auftragsverarbeitung mit Anlage zu den
            Maßnahmen).
          </li>
          <li>
            Das Konto von Place of Motion bei Hetzner und bei Bunny ist mit Zwei-Faktor-Anmeldung
            gesichert.
          </li>
          <li>
            Zugang von Wellpoint zur Schnittstelle nur mit Schlüssel. Place of Motion speichert die
            Schlüssel nur als Streuwert (SHA-256), nicht im Klartext.
          </li>
          <li>
            Trennung: Jede Praxis und jeder Plan ist mit der Kennung des Partners gespeichert. Die
            Schnittstelle liest, ändert und löscht nur Daten des Partners, dem der Schlüssel gehört.
            Der Schlüssel von Wellpoint erreicht alle Praxen, die Place of Motion über Wellpoint
            nutzen. Dass eine Praxis nur ihre eigenen Pläne sieht, stellt Wellpoint in seiner
            Software sicher.
          </li>
          <li>
            Zugang der Patientinnen und Patienten nur über einen Zufallscode mit 32 Zeichen im
            Link.
          </li>
          <li>
            Die Plan-Seite setzt keine Cookies, bindet keine Werkzeuge zur Reichweitenmessung ein
            und ist für Suchmaschinen gesperrt.
          </li>
          <li>
            Die Plan-Seite lädt nur Inhalte von Place of Motion, die eigenen Inhalte der Praxis von
            ihren Adressen bei Wellpoint und den Videoplayer von Bunny. Andere Quellen sperrt eine
            Sicherheitsregel der Seite im Browser. Ein Video lädt erst, wenn es angetippt wird.
          </li>
          <li>
            Videos bei Bunny: eigene Bibliothek für die Schnittstelle, getrennt von der Anwendung
            für Einzelpraxen. Abspieladressen gelten 30 Minuten. Videostücke gibt es nur mit einer
            Unterschrift, die der Player von Bunny selbst setzt.
          </li>
          <li>
            Das Programm schreibt keine Adressen von Personen in sein Protokoll. Das Protokoll
            enthält keine Inhalte und wird nach 30 Tagen gelöscht.
          </li>
          <li>
            Der Planvorschlag nimmt nur Werte aus festen Listen an, keinen freien Text (8.3). Er ist
            nur für Praxen aktiv, für die er eingeschaltet ist.
          </li>
        </ul>

        <h3>B. Integrität</h3>
        <ul>
          <li>
            Verschlüsselte Übertragung über HTTPS. Unverschlüsselte Aufrufe werden auf HTTPS
            umgeleitet.
          </li>
          <li>
            Die Verbindung zur Datenbank ist verschlüsselt (TLS), das Zertifikat der Datenbank wird
            geprüft.
          </li>
          <li>
            Pläne werden nie überschrieben. Jede Änderung ist eine neue Fassung, damit ist
            nachvollziehbar, welche Fassung eine Patientin oder ein Patient gesehen hat.
          </li>
          <li>Unbekannte Felder lehnt die Schnittstelle ab.</li>
        </ul>

        <h3>C. Verfügbarkeit</h3>
        <ul>
          <li>
            Tägliche Sicherung der Datenbank am Server. Aufbewahrt werden alle Sicherungen der
            letzten 7 Tage, je Tag eine der letzten 14 Tage und je Woche eine der letzten 8 Wochen.
          </li>
          <li>
            Eine verschlüsselte Kopie (gpg) liegt in einer Storage Box von Hetzner in Finnland, 21
            Tage plus höchstens 7 Tage Schnappschüsse.
          </li>
          <li>
            Das Zurückspielen einer Sicherung wurde am 23.11.2026 erfolgreich geprobt, das Öffnen
            der verschlüsselten Kopie mit dem Notfallschlüssel am 09.12.2026.
          </li>
          <li>
            Tägliche Zustandsprüfung, bei Fehlern eine Warnung per E-Mail an Place of Motion (ohne
            Patientendaten).
          </li>
          <li>Obergrenzen je Praxis und Partner für Pläne, Speicher und Videoabrufe.</li>
        </ul>

        <h3>D. Organisatorisch</h3>
        <ul>
          <li>Für Datenpannen liegt ein schriftlicher Ablauf vor.</li>
          <li>Test- und Echtbetrieb sind getrennt. In der Testumgebung liegen nur Testdaten.</li>
          <li>Place of Motion prüft diese Anlage und Anlage 3 mindestens einmal jährlich.</li>
        </ul>

        <h2 className="teil">Anlage 3: Unterauftragsverarbeiter und eingebundene Dienste</h2>
        <p>Stand Dezember 2026.</p>

        <h3>Teil A: Unterauftragsverarbeiter</h3>
        <div className="tabelle-rahmen">
          <table className="rechts-tabelle karten">
            <thead>
              <tr>
                <th scope="col">Unternehmen</th>
                <th scope="col">Sitz</th>
                <th scope="col">Leistung</th>
                <th scope="col">Verarbeitungsort</th>
                <th scope="col">Daten</th>
                <th scope="col">Vertrag</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Unternehmen">Hetzner Online GmbH</td>
                <td data-label="Sitz">Industriestr. 25, 91710 Gunzenhausen, Deutschland</td>
                <td data-label="Leistung">Webserver, Datenbank, Sicherungskopie</td>
                <td data-label="Verarbeitungsort">
                  Deutschland. Sicherungskopie in Finnland (über Hetzner Finland Oy).
                </td>
                <td data-label="Daten">Alle Daten nach Anlage 1</td>
                <td data-label="Vertrag">
                  Vertrag zur Auftragsverarbeitung vom 03.12.2026, mit Gesundheitsdaten
                </td>
              </tr>
              <tr>
                <td data-label="Unternehmen">Bunny (BunnyWay d.o.o.)</td>
                <td data-label="Sitz">Dunajska cesta 165, 1000 Ljubljana, Slowenien</td>
                <td data-label="Leistung">Speicherung und Auslieferung der Übungsvideos</td>
                <td data-label="Verarbeitungsort">
                  Speicher Frankfurt am Main. Auslieferung nur von Standorten in der EU.
                </td>
                <td data-label="Daten">
                  Videos des Katalogs. Beim Abspielen die IP-Adresse des Geräts, im Protokoll
                  gekürzt, höchstens 3 Tage.
                </td>
                <td data-label="Vertrag">Vertrag zur Auftragsverarbeitung vom 07.09.2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Weitere Dienstleister der Unterauftragsverarbeiter (7.7).</strong> Bunny führt
          seine Liste unter bunny.net/gdpr/sub-processors. Hetzner nennt seine Subunternehmer in
          Anlage 3 seines Vertrags zur Auftragsverarbeitung. Bei einem Serverstandort in der EU ist
          das Hetzner Finland Oy (Gebäude, technischer Support), und Hetzner verarbeitet die Daten
          nur in der EU.
        </p>
        <p>
          Meldefristen bei einer Datenpanne: Hetzner unverzüglich ohne bestimmte Stundenfrist,
          Bunny 48 Stunden. Die Frist nach 9.3 läuft ab der Meldung an Place of Motion.
        </p>

        <h3>Teil B: Dienst ohne personenbezogene Daten</h3>
        <div className="tabelle-rahmen">
          <table className="rechts-tabelle karten">
            <thead>
              <tr>
                <th scope="col">Unternehmen</th>
                <th scope="col">Sitz</th>
                <th scope="col">Leistung</th>
                <th scope="col">Was der Dienst erhält</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Unternehmen">Anthropic Ireland, Limited</td>
                <td data-label="Sitz">
                  Irland. Verarbeitung auch durch Anthropic, PBC in den USA (Data Processing
                  Addendum vom 24.02.2025, Punkt I.1).
                </td>
                <td data-label="Leistung">
                  Planvorschlag (KI), nur für Praxen, für die er eingeschaltet ist
                </td>
                <td data-label="Was der Dienst erhält">
                  Nur Werte aus festen Listen und die passenden Übungen aus dem Katalog. Nichts zu
                  Praxis, Plan oder Personen, keine Kennung, kein freier Text (8.3). Anthropic
                  verwendet die Anfragen nicht zum Training (Commercial Terms vom 17.06.2025, Punkt
                  B).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
