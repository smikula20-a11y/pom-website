import { footer, impressum } from '../content/site'

export default function AGB() {
  const a = footer.address
  return (
    <main style={{ background: '#fff' }}>
      <div className="section prose">
        <h1>Allgemeine Geschäftsbedingungen (AGB)</h1>
        <p className="lead">Stand: {impressum.agbStand}</p>

        <h2>1. Geltungsbereich &amp; Anbieter</h2>
        <p>
          Diese AGB gelten für die Nutzung der Plattform „Place of Motion" (nachfolgend „Dienst"),
          bereitgestellt von {a.name}, {a.owner}, {a.street}, {a.city}, Österreich (nachfolgend
          „Anbieter"). Sie gelten in der zum Zeitpunkt des Vertragsabschlusses gültigen Fassung.
          Abweichenden Bedingungen des Nutzers wird widersprochen.
        </p>

        <h2>2. Vertragsgegenstand &amp; Leistungen</h2>
        <p>
          Der Dienst ermöglicht es Physiotherapeut:innen und Praxen, digitale Trainingspläne zu
          erstellen, per QR-Code an Patient:innen weiterzugeben und optional als Selbstzahler-Leistung
          anzubieten. Der konkrete Funktionsumfang richtet sich nach dem gewählten Tarif (BASIC, PRO
          bzw. Founding Member). Der Anbieter kann den Dienst weiterentwickeln und einzelne Funktionen
          anpassen, soweit dies für den Nutzer zumutbar ist.
        </p>

        <h2>3. Registrierung &amp; Vertragsabschluss</h2>
        <p>
          Die Nutzung setzt eine Registrierung unter app.placeofmotion.com voraus. Der Vertrag kommt
          mit Freischaltung des Zugangs bzw. mit Buchung eines kostenpflichtigen Tarifs zustande. Der
          Nutzer sichert zu, richtige Angaben zu machen und die Zugangsdaten vertraulich zu behandeln.
          Der Dienst richtet sich ausschließlich an Unternehmer:innen; eine Nutzung durch
          Verbraucher:innen ist nicht vorgesehen.
        </p>

        <h2>4. Preise &amp; Zahlung</h2>
        <p>
          BASIC wird kostenlos bereitgestellt. Kostenpflichtige Tarife (PRO, Founding Member) werden je
          nach gewähltem Abrechnungszeitraum monatlich oder jährlich im Voraus zu den bei der Buchung
          angezeigten Preisen abgerechnet. Die Zahlung ist zu Beginn des jeweiligen
          Abrechnungszeitraums fällig; bei Zahlungsverzug kann der Zugang nach angemessener Frist
          eingeschränkt oder gesperrt werden. Der Anbieter ist Kleinunternehmer gemäß § 6 Abs. 1 Z 27
          UStG; es wird keine Umsatzsteuer ausgewiesen.
        </p>

        <h2>5. Laufzeit, Kündigung &amp; Geld-zurück-Garantie</h2>
        <p>
          Der kostenlose Tarif kann jederzeit beendet werden. Monatlich abgerechnete Tarife -
          einschließlich Founding Member - können jederzeit zum Ende des laufenden Kalendermonats
          gekündigt werden. Der jährlich abgerechnete Tarif läuft für die gewählte Laufzeit von zwölf
          Monaten und kann zu deren Ende gekündigt werden. Das Recht zur außerordentlichen Kündigung
          aus wichtigem Grund bleibt für beide Seiten unberührt.
        </p>
        <p>
          Wer PRO zum ersten Mal bucht, kann innerhalb von 90 Tagen ab der ersten Zahlung ohne Angabe
          von Gründen zurücktreten. Eine E-Mail an {a.email} genügt. Der Anbieter zahlt dann alle bis
          dahin für PRO geleisteten Zahlungen binnen 14 Tagen auf dem ursprünglichen Zahlungsweg
          zurück. Der PRO-Tarif endet mit dem Rücktritt, das Konto bleibt als BASIC bestehen. Die
          Garantie gilt einmal je Nutzer und nicht für den Tarif Founding Member.
        </p>

        <h2>6. Widerrufsrecht</h2>
        <p>
          Der Dienst richtet sich ausschließlich an Unternehmer:innen. Ein gesetzliches Widerrufsrecht,
          wie es Verbraucher:innen nach dem Fern- und Auswärtsgeschäfte-Gesetz (FAGG) zusteht, besteht
          daher nicht.
        </p>

        <h2>7. Pflichten des Nutzers</h2>
        <p>
          Der Nutzer verpflichtet sich, den Dienst nur im Rahmen der geltenden Gesetze und seiner
          fachlichen Verantwortung zu nutzen. Er ist für die von ihm erstellten Inhalte sowie für die
          fachliche Richtigkeit der Trainingspläne selbst verantwortlich. Eine missbräuchliche Nutzung,
          insbesondere die Gefährdung der Sicherheit oder Verfügbarkeit des Dienstes, ist untersagt.
        </p>
        <p>
          Lädt der Nutzer eigene Inhalte hoch, etwa Videos, Bilder oder Unterlagen als PDF, sichert er
          zu, dass er die nötigen Rechte daran hat, zum Beispiel vom Verlag eines Arbeitsblatts oder
          von den Personen, die in einem Video zu sehen sind. Wird der Anbieter wegen solcher Inhalte
          von Dritten in Anspruch genommen, hält der Nutzer ihn schad- und klaglos. Für hochgeladene
          Inhalte gelten außerdem die Regeln im Vertrag zur Auftragsverarbeitung, etwa dass
          Unterlagen keine Daten von Patient:innen enthalten.
        </p>

        <h2>8. Inhalte, Daten &amp; Honorarnote</h2>
        <p>
          Vom Nutzer erstellte Pläne und eingegebene Daten bleiben seine Inhalte; der Anbieter nutzt
          sie ausschließlich zur Erbringung des Dienstes. Bei kostenpflichtigen Plänen erstellt der
          Dienst lediglich die Honorarnote im Namen des Nutzers - der Umsatz steht vollständig dem
          Nutzer zu, der Anbieter tritt nicht als Verkäufer der Leistung auf. Die steuerliche und
          rechtliche Verantwortung für den Verkauf liegt beim Nutzer.
        </p>
        <p>
          Für hochgeladene Inhalte erhält der Anbieter nur die Rechte, die er braucht, um sie zu
          speichern und in den Plänen des Nutzers anzuzeigen.
        </p>
        <p>
          <strong>Meldung rechtswidriger Inhalte.</strong> Wer meint, dass ein hochgeladener Inhalt
          rechtswidrig ist oder seine Rechte verletzt, meldet das per E-Mail an{' '}
          <a href={`mailto:${a.email}`}>{a.email}</a>. Die Meldung enthält eine Begründung, eine
          möglichst genaue Angabe, wo der Inhalt zu finden ist (zum Beispiel den Link zum Plan und den
          Titel der Unterlage), Name und E-Mail-Adresse sowie die Erklärung, dass die Angaben nach
          bestem Wissen richtig und vollständig sind. Der Anbieter bestätigt den Eingang und prüft die
          Meldung selbst, ohne automatische Entscheidung. Ist sie berechtigt, sperrt oder löscht er den
          Inhalt und teilt das dem Nutzer mit Begründung mit. Der Inhalt fehlt dann auch in schon
          ausgegebenen Plänen. Der Nutzer kann per E-Mail widersprechen, dann prüft der Anbieter
          erneut. Der meldenden Person teilt der Anbieter seine Entscheidung ebenfalls mit. Der Weg zu
          den Gerichten bleibt beiden offen.
        </p>

        <h2>9. Verfügbarkeit &amp; Gewährleistung</h2>
        <p>
          Der Anbieter bemüht sich um eine hohe Verfügbarkeit des Dienstes, schuldet jedoch keine
          bestimmte Verfügbarkeit, soweit nicht ausdrücklich vereinbart. Wartungsarbeiten und
          Störungen können zu vorübergehenden Einschränkungen führen. Es gelten die gesetzlichen
          Gewährleistungsbestimmungen.
        </p>

        <h2>10. Haftung</h2>
        <p>
          Der Anbieter haftet für Vorsatz und grobe Fahrlässigkeit sowie für Schäden an Leben, Körper
          und Gesundheit. Für leichte Fahrlässigkeit haftet der Anbieter nicht.
        </p>
        <p>Für die fachliche Anwendung der Trainingspläne bei Patient:innen haftet der Nutzer.</p>
        <p>
          Daten, die der Nutzer aufbewahren muss, sichert er selbst, zum Beispiel als PDF oder
          CSV-Datei.
        </p>

        <h2>11. Datenschutz</h2>
        <p>
          Informationen zur Verarbeitung personenbezogener Daten finden sich in der{' '}
          <a href="/datenschutz">Datenschutzerklärung</a>. Für die Verarbeitung von Patientendaten im
          Dienst gilt zusätzlich der Vertrag zur Auftragsverarbeitung (
          <a href="/auftragsverarbeitung">placeofmotion.com/auftragsverarbeitung</a>).
        </p>

        <h2>12. Änderungen der AGB</h2>
        <p>
          Der Anbieter kann diese AGB mit Wirkung für die Zukunft ändern, soweit dies aus sachlichem
          Grund erforderlich und für den Nutzer zumutbar ist. Über Änderungen wird rechtzeitig
          informiert.
        </p>

        <h2>13. Schlussbestimmungen</h2>
        <p>
          Es gilt österreichisches Recht unter Ausschluss der Verweisungsnormen. Gerichtsstand ist -
          soweit gesetzlich zulässig - der Sitz des Anbieters. Sollte eine Bestimmung unwirksam sein,
          bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
        </p>
      </div>
    </main>
  )
}
