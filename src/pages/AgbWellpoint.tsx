import { impressum } from '../content/site'
import { DruckKnopf } from '../components/DruckKnopf'

/** Zusatzbedingungen für Praxen, die Place of Motion über Wellpoint nutzen.
 *  Wortlaut aus agb-zusatz-wellpoint-entwurf-2.md mit Stefans Entscheidungen vom 10.12.2026.
 *  Die Adresse /agb-wellpoint ist Wellpoint zugesagt und darf sich nicht ändern.
 *  Änderungen nur nach Freigabe durch Stefan (Punkt 11: 30 Tage Vorlauf per E-Mail). */
export default function AgbWellpoint() {
  return (
    <main style={{ background: '#fff' }}>
      <div className="section prose">
        <h1>Zusatzbedingungen für Praxen, die Place of Motion über Wellpoint nutzen</h1>
        <p className="lead">Stand: {impressum.agbWellpointStand}</p>
        <p>
          Diese Zusatzbedingungen ergänzen die{' '}
          <a href="/agb">Allgemeinen Geschäftsbedingungen (AGB) von Place of Motion</a>.
        </p>
        <DruckKnopf />

        <h2>1. Geltung</h2>
        <p>
          1.1 Diese Zusatzbedingungen gelten für Praxen, die Place of Motion über die
          Praxissoftware Wellpoint der PCM Solution GmbH („Wellpoint“) buchen oder freischalten.
        </p>
        <p>
          1.2 Daneben gelten die <a href="/agb">AGB von Place of Motion</a>. Wo diese
          Zusatzbedingungen etwas anderes regeln, gehen sie den AGB vor.
        </p>
        <p>
          1.3 Den Vertrag über Place of Motion schließt die Praxis mit Place of Motion (Stefan
          Mikula, Place of Motion, Feistritz 34, 9560 Feldkirchen,{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>,{' '}
          <a href="tel:+4368120157016">+43 681 20157016</a>, weitere Angaben unter{' '}
          <a href="/impressum">placeofmotion.com/impressum</a>). Den Vertrag über die Software
          Wellpoint schließt sie mit Wellpoint. Jede Seite ist für ihr eigenes Produkt
          verantwortlich.
        </p>

        <h2>2. Leistung</h2>
        <p>
          2.1 Place of Motion stellt der Praxis in Wellpoint den Übungskatalog mit Videos, die
          Plan-Seite für Patientinnen und Patienten, die Druckfassung der Pläne und, wenn
          eingeschaltet, den Planvorschlag zur Verfügung. Die Bedienung in Wellpoint gestaltet
          Wellpoint.
        </p>
        <p>
          2.2 Nicht Teil dieser Leistung sind die Anwendung unter app.placeofmotion.com und der
          Verkauf von Plänen an Patientinnen und Patienten mit Honorarnote (Punkt 8 der AGB, erster
          Absatz, zweiter und dritter Satz).
        </p>
        <p>
          2.3 Eigene Videos, Bilder und Unterlagen der Praxis liegen bei Wellpoint. Place of Motion
          zeigt sie über ihre Adresse an. Für die Druckfassung (PDF) übernimmt Place of Motion
          Bilder und Vorschaubilder in die Datei. Für diese Inhalte gelten Punkt 7 zweiter Absatz
          und Punkt 8 zweiter und dritter Absatz der AGB. Statt einen gemeldeten Inhalt zu sperren
          oder zu löschen, zeigt Place of Motion ihn nicht mehr an. Die Datei selbst liegt bei
          Wellpoint.
        </p>

        <h2>3. Abschluss</h2>
        <p>
          3.1 Der Vertrag kommt zustande, wenn die Praxis Place of Motion in Wellpoint bucht oder
          freischaltet und diesen Zusatzbedingungen, den AGB und dem Vertrag zur
          Auftragsverarbeitung zustimmt. Diese Zusatzbedingungen und der Vertrag zur
          Auftragsverarbeitung sind bei der Zustimmung verlinkt, die AGB auch gleich am Anfang
          dieser Zusatzbedingungen. Alle drei Texte lassen sich ausdrucken und als PDF speichern.
        </p>
        <p>
          3.2 Von Punkt 3 der AGB gilt nur der letzte Satz: Der Dienst richtet sich ausschließlich
          an Unternehmerinnen und Unternehmer. Eine Registrierung unter app.placeofmotion.com gibt
          es nicht. Die Praxis schützt ihren Zugang zu Wellpoint vor fremdem Zugriff.
        </p>
        <p>3.3 Wer zustimmt, schließt den Vertrag für die Praxis und sichert zu, das zu dürfen.</p>

        <h2>4. Gratis und PRO</h2>
        <p>
          4.1 <strong>Tarife.</strong> Über Wellpoint gibt es die Tarife Gratis und PRO. Gratis
          tritt an die Stelle von BASIC. Wo die AGB BASIC oder den kostenlosen Tarif nennen, gilt
          das für Gratis.
        </p>
        <p>
          4.2 <strong>Start.</strong> Eine neue Praxis nutzt Place of Motion zuerst 30 Tage im
          vollen Umfang, außer Wellpoint zeigt bei der Buchung einen längeren Zeitraum an. Danach
          gilt von selbst der Tarif Gratis, außer die Praxis hat PRO gebucht. Für den Start fällt
          keine Gebühr an.
        </p>
        <p>
          4.3 <strong>Gratis.</strong> Die Praxis legt Pläne aus eigenen Inhalten an, ohne feste
          Zahl je Praxis. Technische Obergrenzen zum Schutz des Dienstes bleiben. Dazu kann sie die
          Übungen der Kostprobe verwenden. Die übrigen Übungen des Katalogs sind sichtbar, lassen
          sich aber nicht neu in Pläne aufnehmen. Pläne aus der vollen Zeit bleiben. Der
          Planvorschlag nimmt nur Übungen der Kostprobe. Plan-Seite und Druckfassung zeigen kein
          Praxislogo und keine eigene Farbe, dafür den Hinweis „Erstellt mit Place of Motion“.
        </p>
        <p>
          4.4 <strong>PRO.</strong> Die Praxis kann alle Übungen des Katalogs verwenden. PRO wird
          je Zugang gebucht. Ein Zugang ist eine Therapeutin oder ein Therapeut, die oder der Place
          of Motion in der Praxis nutzt. Wie viele Zugänge die Praxis bucht, stellt sie in Wellpoint
          ein.
        </p>
        <p>
          4.5 Was die Tarife umfassen, regeln 4.3 und 4.4. Wellpoint zeigt das bei der Buchung an.
          Weicht die Anzeige ab, gelten diese Zusatzbedingungen. Punkt 2 der AGB
          (Weiterentwicklung des Dienstes) gilt.
        </p>

        <h2>5. Preis und Zahlung</h2>
        <p>
          5.1 Den Preis für PRO zeigt Wellpoint bei der Buchung. Wellpoint stellt ihn zusammen mit
          der eigenen Gebühr im eigenen Namen in Rechnung, mit Umsatzsteuer. Mit der Zahlung an
          Wellpoint hat die Praxis auch gegenüber Place of Motion bezahlt.
        </p>
        <p>
          5.2 Rechnung, Fälligkeit und Mahnung richten sich nach den Bedingungen von Wellpoint.
          Punkt 4 der AGB gilt nicht.
        </p>
        <p>
          5.3 Bezahlt die Praxis PRO auch 30 Tage nach Fälligkeit nicht, kann der Zugang auf Gratis
          zurückgestuft werden. Die Pläne bleiben und die Links funktionieren weiter. Offene
          Beträge bleiben zu zahlen.
        </p>
        <p>
          5.4 Ändert sich der Preis für PRO, erfährt die Praxis das mindestens zwei Monate vorher
          per E-Mail. Der neue Preis gilt ab der nächsten Verlängerung. Bis dahin kann die Praxis
          kündigen.
        </p>

        <h2>6. Laufzeit und Kündigung</h2>
        <p>
          6.1 Monatlich gebuchtes PRO kann jederzeit zum Ende des Kalendermonats gekündigt werden.
          Jährlich gebuchtes PRO läuft zwölf Monate und verlängert sich um weitere zwölf Monate,
          wenn die Praxis nicht spätestens am letzten Tag der Laufzeit kündigt.
        </p>
        <p>
          6.2 Die Praxis kündigt PRO in Wellpoint oder per E-Mail an Wellpoint oder an{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>.
        </p>
        <p>
          6.3 Mit dem Ende von PRO gilt der Tarif Gratis. Die Pläne bleiben. Die Kündigung von PRO
          allein löscht nichts.
        </p>
        <p>
          6.4 Will die Praxis Place of Motion gar nicht mehr nutzen, auch nicht Gratis, beendet sie
          Place of Motion in Wellpoint ausdrücklich oder schreibt an{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>. Dann löscht Place
          of Motion ihre Daten nach Punkt 10.2 des{' '}
          <a href="/avv-wellpoint">Vertrags zur Auftragsverarbeitung</a>. Ausgegebene Links und
          QR-Codes funktionieren danach nicht mehr.
        </p>
        <p>
          6.5 Endet der Vertrag der Praxis mit Wellpoint, endet zum selben Tag auch dieser Vertrag.
          Bis 30 Tage danach kann die Praxis per E-Mail an{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a> einen Auszug ihrer
          Pläne verlangen (Punkt 10.3 des Vertrags zur Auftragsverarbeitung). Danach gilt 6.4. Will
          die Praxis Place of Motion ohne Wellpoint weiter nutzen, gilt 8.2 sinngemäß: gleicher
          Preis, eine E-Mail an office@placeofmotion.com genügt.
        </p>
        <p>
          6.6 Das Recht zur Kündigung aus wichtigem Grund und die Kündigungsrechte nach Punkt 7.3
          und 13.1 des Vertrags zur Auftragsverarbeitung bleiben unberührt.
        </p>

        <h2>7. Geld-zurück-Garantie</h2>
        <p>
          7.1 Wer PRO zum ersten Mal bucht, kann innerhalb von 90 Tagen ab dem Tag, an dem PRO
          beginnt, ohne Angabe von Gründen zurücktreten. Eine E-Mail an{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a> genügt.
        </p>
        <p>
          7.2 Die Praxis bekommt dann alles zurück, was sie bis dahin für PRO bezahlt hat, und zwar
          binnen 14 Tagen nach ihrer E-Mail über Wellpoint. PRO endet mit dem Rücktritt, es gilt der
          Tarif Gratis. Ab dem Rücktritt verrechnet Wellpoint für Place of Motion nichts mehr.
        </p>
        <p>
          7.3 Die Garantie gilt einmal je Praxis, für alle ihre Zugänge zusammen. Die Gebühr von
          Wellpoint ist davon nicht erfasst.
        </p>

        <h2>8. Wenn Wellpoint und Place of Motion nicht mehr zusammenarbeiten</h2>
        <p>
          8.1 Endet die Zusammenarbeit von Wellpoint und Place of Motion, teilt Place of Motion der
          Praxis mindestens zwei Monate vorher per E-Mail mit:
        </p>
        <ul>
          <li>ab welchem Tag Place of Motion in Wellpoint nicht mehr zur Verfügung steht,</li>
          <li>wie die Praxis Place of Motion direkt unter app.placeofmotion.com weiter nutzen kann.</li>
        </ul>
        <p>
          8.2 Nutzt die Praxis Place of Motion direkt weiter, zahlt sie für PRO denselben Preis wie
          bisher über Wellpoint, je Zugang, monatlich oder jährlich wie gebucht. Dafür genügt eine
          E-Mail an <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a> bis zu
          diesem Tag. Die Bezahlung läuft dann direkt über Place of Motion. Ohne diese E-Mail endet
          der Vertrag mit diesem Tag.
        </p>
        <p>
          8.3 Im Voraus bezahlte Beträge für die Zeit danach bekommt die Praxis anteilig zurück.
          Vereinbarte Gratis-Zeiträume enden mit diesem Tag.
        </p>
        <p>8.4 Für die Daten gelten Punkt 10.2 und 10.3 des Vertrags zur Auftragsverarbeitung.</p>

        <h2>9. E-Mails</h2>
        <p>
          9.1 Mitteilungen zum Vertrag, zu Änderungen und zum Datenschutz schickt Place of Motion an
          die E-Mail-Adresse, die Wellpoint bei der Buchung übermittelt.
        </p>
        <p>
          9.2 Werbung, Neuigkeiten und Umfragen schickt Place of Motion nur an Personen, die dem
          selbst und eigens zugestimmt haben, zum Beispiel mit einem eigenen Kästchen in Wellpoint.
          Die Zustimmung ist freiwillig und kein Teil dieses Vertrags. Sie lässt sich jederzeit
          widerrufen, mit dem Link am Ende jeder solchen E-Mail oder per E-Mail an{' '}
          <a href="mailto:office@placeofmotion.com">office@placeofmotion.com</a>.
        </p>

        <h2>10. Datenschutz</h2>
        <p>
          Für die Daten von Patientinnen und Patienten gilt der{' '}
          <a href="/avv-wellpoint">
            Vertrag zur Auftragsverarbeitung für Praxen, die Place of Motion über Wellpoint nutzen
          </a>
          . In Punkt 11 der AGB tritt dieser Vertrag an die Stelle des dort genannten. Für die Daten
          der Praxis als Kundin gilt die{' '}
          <a href="/datenschutz">Datenschutzerklärung von Place of Motion</a>.
        </p>

        <h2>11. Änderungen</h2>
        <p>
          Für Änderungen dieser Zusatzbedingungen gilt Punkt 12 der AGB. Place of Motion informiert
          per E-Mail nach 9.1, mindestens 30 Tage vorher. Ist die Praxis mit einer Änderung nicht
          einverstanden, kann sie den Vertrag bis zum Wirksamwerden der Änderung per E-Mail
          kündigen.
        </p>
      </div>
    </main>
  )
}
