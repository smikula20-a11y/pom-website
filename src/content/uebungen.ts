/** Alle Übungen der App für die Startseite, Stand 22.12.2026 (Bibliothek in constants.tsx der App).
 *
 *  Bilder: public/medien/bogen-1.webp bis bogen-12.webp. Auf jedem Bogen liegen 24 Übungen
 *  (4 nebeneinander, 6 untereinander, je 360 x 203 px mit Start und Ende). Die Reihenfolge der
 *  Liste IST die Reihenfolge auf den Bögen. Neue Übungen deshalb nur hinten anhängen und den
 *  letzten Bogen neu bauen, nie dazwischen einfügen.
 *  Die ersten 24 haben ein Kurzvideo (public/medien/<id>.mp4) und stehen im Baukasten. */

export const REGIONEN = ['Rücken', 'Nacken', 'Schulter', 'Ellbogen', 'Hand', 'Rumpf', 'Hüfte', 'Knie', 'Fuß'] as const

/** Zahlen für die Texte. 276 = selbst gefilmt + mit KI erstellt. */
export const UEBUNGEN_KI = 40
export const UEBUNGEN_GEFILMT = 236
export const UEBUNGEN_GESAMT = UEBUNGEN_GEFILMT + UEBUNGEN_KI

const PRO_BOGEN = 24
const SPALTEN = 4
const REIHEN = 6

/** Kennung, Name, Regionen (Ziffer = Stelle in REGIONEN, g = Gleichgewicht), KI-Video (1 = ja), Suchwörter. */
type Eintrag = [id: string, name: string, regionen: string, ki: 0 | 1, suchwoerter: string]

// prettier-ignore
const LISTE: Eintrag[] = [
  ['a218', 'Bird Dog im Vierfüßlerstand', '0256', 0, 'gegengleich vierfüßler rückenstrecker gesäß kreuzkoordination arm und bein heben vierfüßlerstand kräftigung stabilität koordination'],
  ['a86', 'Schultermobilisation im Stand mit Stab breit', '2', 0, 'armheben überkopf gymnastikstab besenstiel stock schulterbeugung stab stand mobilisation dehnung'],
  ['a112', 'Schulterdrücken im Stand mit Kurzhanteln', '12', 0, 'überkopfdrücken trizeps arme hochdrücken drücken über kopf kurzhantel stand kräftigung'],
  ['a232', 'Kniestreckung im Sitz', '7', 0, 'quadrizeps oberschenkel oberschenkelvorderseite bein strecken hocker stuhl sitz kräftigung'],
  ['a165', 'Breite Kniebeuge', '05678', 0, 'sumo grätsche adduktoren gesäß po oberschenkelinnenseite hocke squat stand kräftigung'],
  ['a114', 'Daumen-zu-Finger-Opposition', '4', 0, 'fingerkuppen daumenkreis ok-zeichen fingerspitzen geschicklichkeit sitz feinmotorik mobilisation koordination'],
  ['a209', 'Einbeinige Brücke', '0567', 0, 'beckenheben gesäß po beinbeuger oberschenkelrückseite einbeinig beckenstabilität rückenlage kräftigung stabilität'],
  ['a102', 'Tandemgang vorwärts und rückwärts', '68g', 0, 'seiltänzergang fuß vor fuß strichgang balance rückwärtsgehen stand gleichgewicht koordination'],
  ['ki8', 'Zehenspitzenstand am Rollator', '78g', 1, 'zehenstand wadenheben fersenheben wade gehhilfe balance rollator stand gleichgewicht kräftigung'],
  ['a175', 'Rudern mit Theraband im Stand', '0125', 0, 'gummiband thera-band widerstandsband schulterblatt schulterblätter zusammen ziehen theraband stand kräftigung'],
  ['a236', 'Schulteraußenrotation mit Stab im Sitz, Ellbogen am Körper', '2', 0, 'außendrehung gymnastikstab besenstiel stock rotatorenmanschette ellbogen am körper stab sitz mobilisation'],
  ['a142', 'Dead Bug mit gegengleichem Arm und Bein', '0256', 0, 'toter käfer käfer bauchmuskeln diagonal rückenlage kräftigung stabilität koordination'],
  ['a162', 'Ausfallschritt rückwärts mit Kniehub', '678g', 0, 'gesäß po oberschenkel knieheben standbein schritt nach hinten stand kräftigung gleichgewicht koordination'],
  ['a119', 'Faustschluss und Fingerstreckung', '4', 0, 'hand öffnen hand schließen finger spreizen fingergelenke greifen sitz mobilisation kräftigung koordination'],
  ['a148', 'Open Book in Seitenlage', '02', 0, 'bws brustwirbelsäule drehung rotation buch öffnen brustkorb seitenlage mobilisation'],
  ['a144', 'Brücke mit Loop um die Knie', '0567', 0, 'gesäß po beckenheben miniband gummiband hüftstreckung loopband rückenlage kräftigung stabilität'],
  ['a224', 'Arme an der Wand hochschieben (Wall Slides)', '12', 0, 'wandrutschen arme heben überkopf schulterblatt schulterbeweglichkeit u-haltung w-haltung stand mobilisation kräftigung'],
  ['ki37', 'Kreuzheben mit Kettlebell', '05678', 1, 'kugelhantel gesäß po beinbeuger rückenstrecker heben oberschenkelrückseite kettlebell stand kräftigung'],
  ['a166', 'Hüftbeugerdehnung im Halbkniestand', '06', 0, 'iliopsoas psoas hüftvorderseite ausfallschritt leiste kniestand dehnung'],
  ['a154', 'Knie seitlich pendeln auf Pezziball', '06', 0, 'lws drehung rotation knie kippen gymnastikball scheibenwischer pezziball rückenlage mobilisation'],
  ['a161', 'Seitliches Auf- und Absteigen über die Stufe', '678g', 0, 'step-up treppe treppensteigen oberschenkel gesäß po stufe stand kräftigung gleichgewicht stabilität'],
  ['a135', 'Unterarmdrehung (Pronation und Supination)', '34', 0, 'handfläche nach oben handrücken ellbogen schlüssel drehen umwenden sitz mobilisation unterarm koordination'],
  ['a202', 'Waage mit Kurzhantel', '05678g', 0, 'standwaage einbeinstand einbeinig gesäß po beinbeuger einbeiniges kreuzheben kurzhantel stand kräftigung gleichgewicht'],
  ['ki15', 'Kettlebell Swing', '05678', 1, 'kugelhantel schwingen hüftstreckung gesäß po oberschenkelrückseite rückenstrecker kettlebell stand kräftigung'],
  ['a235', 'Nervengleiten im Sitz (Slider über das Knie)', '06', 0, 'nervenmobilisation neurodynamik ischiasnerv ischias beinnerv slump nervenschmerz kribbeln taubheit ausstrahlung sitz mobilisation'],
  ['a234', 'Nervengleiten im Sitz (Slider über den Fuß)', '06', 0, 'nervenmobilisation neurodynamik ischiasnerv ischias beinnerv slump nervenschmerz kribbeln taubheit ausstrahlung sitz mobilisation'],
  ['a233', 'Wadenheben im Sitz', '8', 0, 'wadenheben fersenheben wade soleus hocker stuhl sitz kräftigung'],
  ['a231', 'Dehnung der hinteren Schulter im Stand', '2', 0, 'schulterdehnung hintere schulter arm vor der brust querdehnung kapsel stand dehnung'],
  ['ki1', 'Schulterdrücken mit Langhantel', '125', 1, 'überkopfdrücken stange trizeps deltamuskel arme hochdrücken langhantel stand kräftigung'],
  ['a230', 'Arnold Press mit Kurzhanteln', '12', 0, 'schulterdrücken überkopfdrücken deltamuskel hanteln drehen kurzhantel stand kräftigung'],
  ['a229', 'Goblet-Kniebeuge mit Kurzhantel', '678', 0, 'kniebeuge squat hantel oberschenkel quadrizeps gesäß po kurzhantel stand kräftigung'],
  ['a228', 'Bulgarian Split Squat', '678', 0, 'ausfallschritt einbeinige kniebeuge oberschenkel quadrizeps gesäß po split squat bank sessel stuhl stand kräftigung'],
  ['a227', 'Exzentrisches Wadenheben einbeinig auf der Stufe', '78', 0, 'wadenheben zehenstand wade achillessehne exzentrisch alfredson treppe fersen absenken stufe stand kräftigung'],
  ['ki2', 'Bankdrücken mit Kurzhanteln', '2', 1, 'brust brustmuskel trizeps pektoralis hanteln flachbank kurzhantel rückenlage kräftigung'],
  ['a226', 'Trizepsstrecken über Kopf mit Theraband', '23', 0, 'french press oberarmrückseite armstrecker ellbogenstreckung überkopf gummiband thera-band widerstandsband theraband stand kräftigung'],
  ['a225', 'Schulterpresse mit Theraband', '12', 0, 'schulterdrücken überkopfdrücken deltamuskel überkopf gummiband thera-band widerstandsband theraband stand kräftigung'],
  ['a223', 'Wadendehnung im Stand', '8', 0, 'wade wadenmuskel achillessehne schrittstellung gastrocnemius stand dehnung'],
  ['a222', 'Reverse Nordic im Kniestand', '567', 0, 'oberschenkel quadrizeps oberschenkelvorderseite zurücklehnen hüftbeuger kniestand kräftigung'],
  ['ki3', 'Zehen heben', '8', 1, 'zehen zehenheber fußspitzen vorfuß fußmuskeln sitz mobilisation'],
  ['a221', 'Kopf heben im Vierfüßlerstand', '1', 0, 'halswirbelsäule hws nackenstrecker kopf heben tiefe nackenmuskeln vierfüßler doppelkinn kopf zurückziehen retraktion vierfüßlerstand kräftigung mobilisation'],
  ['a220', '90-90-Sitz mit Hüftinnenrotation, frei sitzend', '56', 0, 'innendrehung hüftrotation hüftbeweglichkeit knie zur seite scheibenwischer 90/90 ohne abstützen sitz mobilisation'],
  ['a219', '90-90-Sitz mit Hüftinnenrotation, Hände abgestützt', '6', 0, 'innendrehung hüftrotation hüftbeweglichkeit knie zur seite scheibenwischer 90/90 sitz mobilisation'],
  ['a217', 'Bird Dog im Vierfüßlerstand mit Theraband', '0256', 0, 'gegengleich vierfüßler rückenstrecker gesäß kreuzkoordination gummiband thera-band widerstandsband theraband vierfüßlerstand kräftigung stabilität koordination'],
  ['ki4', 'Fußkreisen', '8', 1, 'fußgelenk knöchel sprunggelenk kreisen fuß kreisen sitz mobilisation'],
  ['a216', 'Adductor Rock Back im Vierfüßlerstand', '6', 0, 'adduktoren oberschenkelinnenseite leiste adduktorendehnung schaukeln vierfüßler vierfüßlerstand dehnung mobilisation'],
  ['a215', 'Hochdrücken in Bauchlage (Kobra)', '0', 0, 'mckenzie rückstrecken hohlkreuz lws lendenwirbelsäule bandscheibe kobra seehund yoga bauchlage dehnung'],
  ['a214', 'Hüftstreckung in Bauchlage', '06', 0, 'beinheben gesäß po rückenstrecker beinbeuger oberschenkelrückseite einbeinig bauchlage kräftigung'],
  ['a213', 'Außenrotation der Schulter in Seitenlage mit Kurzhantel', '2', 0, 'außendrehung rotatorenmanschette infraspinatus schulterrotation seitlage hantel gewicht kurzhantel seitenlage kräftigung'],
  ['ki5', 'Großzehe heben', '8', 1, 'großer zeh große zehe zehen zehenheber fußmuskeln hallux sitz mobilisation'],
  ['a212', 'Außenrotation der Schulter in Seitenlage', '2', 0, 'außendrehung rotatorenmanschette infraspinatus schulterrotation seitlage seitenlage kräftigung'],
  ['a211', 'Serratus Punch in Rückenlage mit Kurzhantel', '2', 0, 'sägemuskel serratus schulterblatt schulterblatt vorschieben hantel gewicht kurzhantel rückenlage kräftigung'],
  ['a210', 'Serratus Punch in Rückenlage', '2', 0, 'sägemuskel serratus schulterblatt schulterblatt vorschieben boxen stoßen rückenlage kräftigung'],
  ['a208', 'Cat/Cow im Sitz', '01', 0, 'katze kuh katzenbuckel rundrücken aufrichten wirbelsäule beugen und strecken wirbelsäulenbeweglichkeit kniekehlen sitz mobilisation'],
  ['ki6', 'Knete mit der Faust drücken', '4', 1, 'therapieknete faustschluss griffkraft greifen finger handkraft sitz kräftigung'],
  ['a207', 'Passive Kniestreckung mit erhöhter Ferse', '7', 0, 'streckdefizit knie strecken fersenauflage rolle handtuchrolle knie-op kreuzband rückenlage dehnung'],
  ['a206', 'Knie beugen und strecken mit Rolle in Rückenlage', '7', 0, 'streckdefizit knie strecken rolle handtuchrolle knie-op kreuzband faszienrolle schaumstoffrolle knie beugen rückenlage mobilisation'],
  ['a205', 'Nervengleiten fürs Bein in Rückenlage (Tensioner)', '06', 0, 'nervenmobilisation neurodynamik ischiasnerv ischias beinnerv nervenschmerz kribbeln taubheit ausstrahlung rückenlage mobilisation'],
  ['a204', 'Nervengleiten fürs Bein in Rückenlage (Slider)', '06', 0, 'nervenmobilisation neurodynamik ischiasnerv ischias beinnerv nervenschmerz kribbeln taubheit ausstrahlung rückenlage mobilisation'],
  ['ki7', 'Latzug am Gerät', '012', 1, 'latziehen latissimus latzugmaschine rückenmuskel bizeps stange ziehen kraftgerät sitz kräftigung'],
  ['a203', 'Zwerchfellatmung in Rückenlage', '05', 0, 'bauchatmung atemübung atmung zwerchfell atemtechnik entspannung atmen atemtherapie atemphysiotherapie brustkorb rückenlage mobilisation'],
  ['a201', 'Einarmiges Rudern mit Kurzhantel', '012', 0, 'bank bankrudern schulterblatt latissimus kurzhantel stand kräftigung'],
  ['a200', 'Trizeps-Kickback mit Kurzhantel in Vorbeuge', '23', 0, 'armstrecker oberarmrückseite ellbogenstreckung kurzhantel stand kräftigung'],
  ['a199', 'Vorgebeugtes Rudern mit Kurzhanteln', '012', 0, 'schulterblatt latissimus kurzhantel stand kräftigung'],
  ['ki9', 'Beinpresse 45 Grad', '678', 1, 'beindrücken schrägpresse oberschenkel quadrizeps gesäß po beinkraft maschine kraftgerät sitz kräftigung'],
  ['a198', 'Rudern in Vorbeuge mit Stab', '012', 0, 'stock stange vorgebeugt schulterblatt latissimus stab stand kräftigung'],
  ['a197', 'Trizepsstrecken über Kopf mit Stab', '23', 0, 'stock stange french press überkopf armstrecker oberarmrückseite ellbogen stab stand kräftigung'],
  ['a196', 'Bizepscurl mit Stab im Stand', '23', 0, 'stock stange armbeuger oberarm ellbogenbeugung stab stand kräftigung'],
  ['a195', 'Armheben in der Schulterblattebene mit Kurzhanteln', '12', 0, 'skaption schräges seitheben deltamuskel kurzhantel stand kräftigung'],
  ['ki10', 'Beinpresse horizontal', '678', 1, 'beindrücken oberschenkel quadrizeps gesäß po beinkraft maschine kraftgerät sitz kräftigung'],
  ['a194', 'Armheben in der Schulterblattebene ohne Gewicht', '12', 0, 'skaption schräges seitheben deltamuskel ohne hantel stand kräftigung mobilisation'],
  ['a193', 'Trizepsstrecken über Kopf mit Kurzhantel', '23', 0, 'french press überkopf oberarmrückseite armstrecker ellbogen kurzhantel stand kräftigung'],
  ['a192', 'Hammercurl mit Kurzhanteln im Stand', '23', 0, 'neutralgriff oberarm armbeuger unterarmmuskeln ellbogen kurzhantel stand kräftigung unterarm'],
  ['a191', 'Bizepscurl mit Kurzhanteln im Stand', '23', 0, 'armbeuger oberarm ellbogenbeugung armcurl kurzhantel stand kräftigung'],
  ['ki11', 'Rudern sitzend am Kabelzug', '012', 1, 'kabelrudern ruderzug seilzug schulterblätter zusammen latissimus bizeps ziehen kraftgerät sitz kräftigung'],
  ['a190', 'Nervengleiten Radialis im Stand', '124', 0, 'nervenmobilisation neurodynamik kopfneigung armnerv arm innendrehen nervenschmerz kribbeln taubheit ameisenlaufen stand mobilisation unterarm'],
  ['a189', 'Nervengleiten Ulnaris im Stand', '1234', 0, 'nervenmobilisation neurodynamik kopfneigung armnerv nervenschmerz kribbeln taubheit ameisenlaufen stand mobilisation unterarm'],
  ['a188', 'Nervengleiten Medianus im Stand', '124', 0, 'nervenmobilisation neurodynamik kopfneigung armnerv nervenschmerz kribbeln taubheit ameisenlaufen stand mobilisation unterarm'],
  ['a187', 'Handgelenk zur Daumenseite bewegen (Radialduktion)', '4', 0, 'radialabduktion seitbewegung seitneigung tisch gleiten sitz mobilisation unterarm'],
  ['ki12', 'Schulterdrücken am Gerät', '12', 1, 'schulterpresse überkopfdrücken deltamuskel trizeps arme hochdrücken maschine kraftgerät sitz kräftigung'],
  ['a186', 'Handgelenk zur Kleinfingerseite bewegen (Ulnarduktion)', '4', 0, 'ulnarabduktion seitbewegung seitneigung tisch gleiten sitz mobilisation unterarm'],
  ['a185', 'Krokodil', '4', 0, 'handflächen aneinander gebetshaltung handgelenk seitlich seitbewegung handgelenkbeweglichkeit sitz mobilisation unterarm'],
  ['a184', 'Krallenstellung (Hakengriff)', '4', 0, 'hakenfaust fingergelenke sehnengleiten finger beugen fingerbeuger sitz mobilisation unterarm'],
  ['a183', 'Hackbewegung im Sitz nach vorne', '025', 0, 'arme vorne waagrecht schultergelenk rumpfspannung hocker sitz mobilisation koordination'],
  ['ki13', 'Rückenstrecker an der Schrägbank', '06', 1, 'hyperextension rückenstrecken rumpfbeuge lws gesäß po oberschenkelrückseite römische bank kraftgerät stand kräftigung'],
  ['a182', 'Hackbewegung im Sitz, volle Amplitude', '025', 0, 'arme über kopf überkopf schultergelenk rumpfspannung armbewegung hocker arme senken sitz mobilisation koordination'],
  ['a181', 'Hackbewegung im Sitz, oberer Bereich', '025', 0, 'arme über kopf überkopf schultergelenk rumpfspannung armbewegung hocker sitz mobilisation koordination'],
  ['a180', 'Hackbewegung in der Hocke, volle Amplitude', '025678', 0, 'arme über kopf überkopf schultergelenk rumpfspannung armbewegung kniebeuge arme senken stand mobilisation koordination'],
  ['a179', 'Hackbewegung in der Hocke, oberer Bereich', '025678', 0, 'arme über kopf überkopf schultergelenk rumpfspannung armbewegung kniebeuge stand mobilisation koordination'],
  ['ki14', 'Hip Thrust mit Langhantel', '0567', 1, 'hüftheben beckenheben brücke gesäß po oberschenkelrückseite stange bank langhantel rückenlage kräftigung'],
  ['a178', 'Frontheben mit Theraband', '125', 0, 'gummiband thera-band widerstandsband arme heben vordere schulter theraband stand kräftigung'],
  ['a177', 'Einarmiges Rudern mit Theraband in Vorbeuge', '0125', 0, 'gummiband thera-band widerstandsband schulterblatt vorgebeugt theraband stand kräftigung stabilität'],
  ['a176', 'Faustschlag mit Theraband', '25', 0, 'boxen gummiband thera-band schulterblatt sägemuskel serratus theraband stand kräftigung'],
  ['a174', 'Pallof Press mit Theraband', '025', 0, 'gummiband thera-band widerstandsband anti-rotation bauch theraband stand kräftigung stabilität'],
  ['ki16', "Farmer's Carry mit Kurzhanteln", '245', 1, 'gehen tragen koffer tragen griffkraft hanteln unterarm kurzhantel stand kräftigung'],
  ['a173', 'Rumpfrotation gegen Theraband im Stand', '025', 0, 'gummiband thera-band widerstandsband drehung schräge bauchmuskeln oberkörper drehen theraband stand kräftigung'],
  ['a172', 'Guten-Morgen mit Langhantel', '0568', 0, 'stange rückenstrecker beinbeuger gesäß po vorbeugen langhantel stand kräftigung'],
  ['a171', 'Kreuzheben mit Langhantel', '05678', 0, 'stange gesäß po beinbeuger rückenstrecker hüftbeugung langhantel stand kräftigung'],
  ['a170', 'Hände abwechselnd abheben im Vierfüßlerstand', '025', 0, 'hand heben bankstellung schulterblatt rumpfspannung stütz vierfüßlerstand kräftigung stabilität koordination'],
  ['ki17', 'Rudern aufrecht mit Kurzhanteln', '12', 1, 'aufrechtes rudern hanteln deltamuskel trapez trapezius ziehen kurzhantel stand kräftigung'],
  ['a169', 'Beckenkippen im Sitz auf dem Pezziball', '06', 0, 'lws lendenwirbelsäule hohlkreuz rundrücken gymnastikball sitzball sitzhaltung pezziball sitz mobilisation'],
  ['a168', 'Seitneigung LWS im Sitz auf dem Pezziball', '06', 0, 'lendenwirbelsäule gymnastikball sitzball beckenschaukel becken heben pezziball sitz mobilisation'],
  ['a167', 'Dynamische Dehnung der Oberschenkelrückseite', '678', 0, 'beinbeuger ischios kniekehle vorbeugen stand dehnung mobilisation'],
  ['a164', 'Sprunggelenksmobilisation an der Wand', '78', 0, 'knie zur wand dorsalextension wade osg fußgelenk stand mobilisation'],
  ['ki18', 'Marschieren am Rollator', '678g', 1, 'gehen am platz knie heben hüftbeuger gangschule gehhilfe balance rollator stand gleichgewicht'],
  ['a163', 'Kniebeuge mit Loop um die Knie', '05678', 0, 'squat miniband gummiband gesäß po oberschenkel beinachse hocke loopband stand kräftigung stabilität'],
  ['a160', 'Beinpendel seitlich im Stand', '678g', 0, 'beinschwung abspreizen heranführen abduktion adduktion aufwärmen stand mobilisation gleichgewicht'],
  ['a159', 'Beinpendel vor und zurück im Stand', '678g', 0, 'beinschwung hüftgelenk einbeinstand standbein aufwärmen stab stand mobilisation gleichgewicht'],
  ['a158', 'Armschwingen diagonal im Stand', '2', 0, 'gegengleich schultergelenk arme pendeln gegenläufig aufwärmen stand mobilisation koordination'],
  ['ki19', 'Gewicht verlagern am Rollator', '678g', 1, 'gewichtsverlagerung verlagern belastung standbein seitwärts gehhilfe balance rollator stand gleichgewicht'],
  ['a157', 'Armschwingen parallel im Stand', '2', 0, 'schultergelenk aufwärmen arme pendeln lockern stand mobilisation koordination'],
  ['a156', 'Bear Hold im Vierfüßlerstand', '025', 0, 'bärenstand bär knie abheben rumpfspannung bauch vierfüßlerstand kräftigung stabilität'],
  ['a155', 'Bauchmuskelkräftigung am Pezziball', '05', 0, 'crunch aufrollen sit-up gymnastikball gerade bauchmuskeln pezziball rückenlage kräftigung'],
  ['a153', 'Knie zur Brust ziehen mit Wiegen', '06', 0, 'lws lendenwirbelsäule päckchen schaukeln beckenkreisen kreuz rückenlage mobilisation dehnung'],
  ['ki20', 'Einbeinstand am Rollator', '678g', 1, 'einbeinig standbein gehhilfe balance rollator stand gleichgewicht'],
  ['a152', 'Knie zur Brust ziehen', '06', 0, 'lws päckchen knie umarmen beine anziehen kreuz rückenlage dehnung'],
  ['a151', 'Fersendruck auf den Pezziball, nur Fersen aufliegend', '0567', 0, 'gymnastikball sitzball beinbeuger oberschenkelrückseite rumpfspannung pezziball rückenlage kräftigung stabilität'],
  ['a150', 'Fersendruck auf den Pezziball, Unterschenkel aufliegend', '067', 0, 'gymnastikball sitzball beinbeuger oberschenkelrückseite gesäß po pezziball rückenlage kräftigung'],
  ['a149', 'Ball zwischen den Knien zusammendrücken', '67', 0, 'adduktoren oberschenkelinnenseite innenschenkel softball beine zusammendrücken pilatesball rückenlage kräftigung isometrisch'],
  ['ki21', 'Brustpresse am Gerät', '2', 1, 'brust brustmuskel brustdrücken pektoralis trizeps maschine kraftgerät sitz kräftigung'],
  ['a147', 'Russian Twist mit Gewicht, Füße angehoben', '056', 0, 'rumpfdrehung drehen schräge bauchmuskeln bauch gewichtsscheibe hantelscheibe sitz kräftigung stabilität'],
  ['a146', 'Russian Twist mit Gewicht, Füße am Boden', '05', 0, 'rumpfdrehung drehen schräge bauchmuskeln bauch gewichtsscheibe hantelscheibe sitz kräftigung'],
  ['a145', 'Brücke mit Loop und aktivem Öffnen der Knie', '0567', 0, 'gesäß po beckenheben miniband knie öffnen beinachse loopband rückenlage kräftigung stabilität'],
  ['a143', 'Hand gegen Knie spannen, diagonal', '056', 0, 'schräge bauchmuskeln bauchspannung gegendruck bauch rückenlage kräftigung isometrisch'],
  ['ki22', 'Butterfly am Gerät', '2', 1, 'brust brustmuskel fliegende pektoralis arme zusammenführen maschine kraftgerät sitz kräftigung'],
  ['a141', '90-90 Beinsenken in Rückenlage', '056', 0, 'bauchmuskeln tiefe bauchmuskulatur bein absenken becken beine senken rückenlage kräftigung stabilität'],
  ['a140', 'Seitstütz mit aufgesetzten Knien', '0256', 0, 'seitliche planke seitbrett schräge bauchmuskeln becken seitenlage kräftigung stabilität isometrisch'],
  ['a139', 'Seitstütz mit gestreckten Beinen', '0256', 0, 'seitliche planke seitbrett schräge bauchmuskeln becken seitenstütz seitenlage kräftigung stabilität isometrisch'],
  ['a138', 'Unterarmstütz mit Absenken der Knie', '025', 0, 'planke knie senken bauch bauchmuskeln brett stütz kräftigung stabilität'],
  ['ki23', 'Reverse Butterfly am Gerät', '012', 1, 'umgekehrter butterfly hintere schulter schulterblätter zusammen rhomboideus bws maschine kraftgerät sitz kräftigung'],
  ['a137', 'Unterarmstütz', '025', 0, 'planke plank brett bauch bauchmuskeln zehenspitzen stütz kräftigung stabilität isometrisch'],
  ['a136', 'Unterarmstütz mit aufgesetzten Knien', '025', 0, 'planke knieplank brett bauch bauchmuskeln stütz kräftigung stabilität isometrisch'],
  ['a134', 'Liegende Acht mit dem Handgelenk', '4', 0, 'achter kreisen faust unendlichkeitszeichen handgelenkskreisen sitz mobilisation koordination unterarm'],
  ['a133', 'Isometrischer Pinzettengriff gegen Widerstand', '4', 0, 'papierstreifen fingerkraft haltekraft daumen fingerkuppen sitz kräftigung feinmotorik isometrisch'],
  ['ki24', 'Beinstrecker am Gerät', '7', 1, 'beinstrecken kniestreckung quadrizeps oberschenkel oberschenkelvorderseite maschine kraftgerät sitz kräftigung'],
  ['a132', 'Isometrischer Zangengriff gegen Widerstand', '4', 0, 'spitzgriff papierstreifen fingerspitzen haltekraft daumen sitz kräftigung feinmotorik isometrisch'],
  ['a131', 'Zangengriff mit Schwamm', '4', 0, 'spitzgriff daumen zeigefinger fingerspitzen drücken schwamm sitz kräftigung feinmotorik'],
  ['a130', 'Pinzettengriff mit Schwamm', '4', 0, 'fingerkuppen daumen zeigefinger fingerkraft drücken schwamm sitz feinmotorik koordination kräftigung'],
  ['a129', 'Wechsel zwischen Dachstellung und Krallenhand', '4', 0, 'fingergelenke grundgelenke sehnengleiten hakenfaust finger beugen sitz mobilisation koordination feinmotorik'],
  ['ki25', 'Adduktoren am Gerät', '6', 1, 'oberschenkelinnenseite innenschenkel beine zusammendrücken adduktion maschine kraftgerät sitz kräftigung'],
  ['a128', 'Handgelenkbeugen mit Kurzhantel', '34', 0, 'handgelenksbeuger unterarmbeuger handfläche kurzhantel sitz unterarm kräftigung'],
  ['a127', 'Handgelenkstrecken mit Kurzhantel', '34', 0, 'handgelenksstrecker unterarmstrecker handrücken kurzhantel sitz unterarm kräftigung'],
  ['a126', 'Handgelenkstrecken mit einseitigem Stabhebel (nach außen)', '4', 0, 'stock stange unterarmmuskeln kleinfingerseite handgelenkskontrolle stab sitz unterarm kräftigung mobilisation'],
  ['a125', 'Handgelenkstrecken mit einseitigem Stabhebel (nach innen)', '4', 0, 'stock stange unterarmmuskeln daumenseite handgelenkskontrolle stab sitz unterarm kräftigung mobilisation'],
  ['ki26', 'Abduktoren am Gerät', '6', 1, 'gesäß po oberschenkelaußenseite beine öffnen gluteus medius abduktion maschine kraftgerät sitz kräftigung'],
  ['a124', 'Aktives Handgelenkbeugen und -strecken', '4', 0, 'handgelenksbeuger handgelenksstrecker handbeweglichkeit hand heben sitz unterarm mobilisation koordination kräftigung'],
  ['a123', 'Aktives Handgelenkstrecken und -beugen', '4', 0, 'faust handgelenksstrecker handgelenksbeuger handbeweglichkeit sitz unterarm mobilisation koordination kräftigung'],
  ['a122', 'Handgelenkstrecken mit Stab', '4', 0, 'handgelenksstrecker unterarmstrecker stock stange stab sitz unterarm kräftigung mobilisation'],
  ['a121', 'Finger spreizen und schließen auf Unterlage', '4', 0, 'handmuskeln tisch finger auseinander zwischenfingermuskeln flache hand sitz mobilisation kräftigung koordination'],
  ['ki27', 'Bauchmaschine', '5', 1, 'bauchmuskeln bauchpresse crunch einrollen gerader bauchmuskel kraftgerät sitz kräftigung'],
  ['a120', 'Faustschluss gegen Widerstand mit Schwamm', '4', 0, 'greifkraft handkraft zusammendrücken quetschen greifen schwamm sitz kräftigung mobilisation'],
  ['a118', 'In-Hand-Manipulation mit einer Münze', '4', 0, 'geldstück fingerfertigkeit geschicklichkeit finger drehen sitz feinmotorik koordination mobilisation'],
  ['a117', 'Exzentrisches Handgelenkbeugen mit Kurzhantel', '34', 0, 'handgelenksbeuger unterarmbeuger bremsen nachgeben kurzhantel sitz unterarm kräftigung'],
  ['a116', 'Exzentrisches Handgelenkstrecken mit Kurzhantel', '34', 0, 'handgelenksstrecker unterarmstrecker bremsen nachgeben kurzhantel sitz unterarm kräftigung'],
  ['ki28', 'Wadenheben stehend am Gerät', '78', 1, 'wadenmaschine wadenheber zehenstand fersenheben wade achillessehne kraftgerät stand kräftigung'],
  ['a115', 'Daumen-zu-Fingerbasis-Opposition', '4', 0, 'fingergrundgelenk daumenbeweglichkeit geschicklichkeit fingerwurzel sitz feinmotorik mobilisation koordination'],
  ['a113', 'Daumen-Finger-Gleiten', '4', 0, 'fingerkuppe fingerbeweglichkeit geschicklichkeit daumen gleiten lassen sitz feinmotorik mobilisation koordination'],
  ['a111', 'Seitheben im Stand mit Kurzhanteln', '12', 0, 'seitliche schulter deltamuskel arme seitlich heben kurzhantel stand kräftigung'],
  ['a110', 'Frontheben im Stand mit Kurzhanteln', '12', 0, 'vordere schulter arme heben deltamuskel kurzhantel stand kräftigung'],
  ['ki29', 'Bizepscurl am Gerät', '23', 1, 'bizepsmaschine oberarm armbeugen curl ellbogenbeugung scottcurl kraftgerät sitz kräftigung'],
  ['a109', 'Vorgebeugtes Y-Heben mit Kurzhanteln', '012', 0, 'schulterblatt trapez hintere schulter kurzhantel stand kräftigung'],
  ['a108', 'Vorgebeugtes Seitheben mit Kurzhanteln', '012', 0, 'reverse flys hintere schulter schulterblatt butterfly reverse kurzhantel stand kräftigung'],
  ['a107', 'Vorgebeugtes Langhantelrudern', '012', 0, 'stange schulterblatt vorbeuge lat ziehen langhantel stand kräftigung'],
  ['a106', 'Vorgebeugtes Frontheben mit Kurzhanteln', '012', 0, 'arme nach vorne heben oberer rücken schulterblatt vorgeneigt kurzhantel stand kräftigung'],
  ['ki30', 'Trizepsdrücken am Kabelzug', '23', 1, 'trizepsstrecken seilzug oberarm armstrecken ellbogenstreckung armrückseite kraftgerät stand kräftigung kabelzug'],
  ['a105', 'Vorgebeugtes A-Heben mit Kurzhanteln', '012', 0, 'hintere schulter trizeps schulterblatt arme nach hinten kurzhantel stand kräftigung'],
  ['a104', 'Einarmige Schulteradduktion im Stand mit Theraband', '012', 0, 'latzug gummiband thera-band widerstandsband arm runterziehen breiter rückenmuskel theraband stand kräftigung stabilität'],
  ['a103', 'Tandemstand', '68g', 0, 'fuß vor fuß schmaler stand strichstand balance standbalance stand gleichgewicht koordination stabilität'],
  ['a101', 'Tandemgang mit Blickwendungen', '168g', 0, 'seiltänzergang strichgang kopfdrehung gehen balance fuß vor fuß stand gleichgewicht koordination'],
  ['ki31', 'Face Pull am Kabelzug', '012', 1, 'seilzug hintere schulter seil schulterblätter zusammen rotatorenmanschette ziehen kraftgerät stand kräftigung kabelzug'],
  ['a100', 'Serratusstütz im Vierfüßlerstand', '02', 0, 'schulterblatt sägemuskel liegestütz plus brustkorb protraktion vierfüßlerstand kräftigung stabilität'],
  ['a99', 'Seitliche Schritte in Kniebeugestellung mit Loop', '678', 0, 'miniband gummiband band um die knie seitwärtsgehen monster walk gesäß hocke loopband stand kräftigung stabilität'],
  ['a98', 'Hüftabduktion im Vierfüßlerstand', '056', 0, 'abspreizen gesäß po hydrant glutaeus medius vierfüßlerstand kräftigung stabilität'],
  ['a97', 'Mountainclimbers im Liegestütz', '0256', 0, 'bergsteiger planke knie zur brust hüftbeuger bauch kletterer stütz kräftigung stabilität'],
  ['ki32', 'Kniebeuge mit Langhantel', '05678', 1, 'stange kniebeugen squat oberschenkel quadrizeps gesäß po langhantel stand kräftigung'],
  ['a96', 'Einarmiger Latzug mit Theraband in Vorbeuge im Wechsel', '012', 0, 'gummiband thera-band latissimus rückenmuskel armzug sprossenwand theraband stand kräftigung stabilität'],
  ['a95', 'Latzug mit Theraband in Vorbeuge', '012', 0, 'gummiband thera-band latissimus rückenmuskel armzug sprossenwand theraband stand kräftigung'],
  ['a94', 'Kniehebegang vorwärts', '678g', 0, 'marschieren storchengang hüftbeuger gehen gangschule oberschenkel stand kräftigung koordination gleichgewicht'],
  ['a93', 'Beinkreisen nach hinten im Vierfüßlerstand', '056', 0, 'gesäß po halbkreis bein strecken oberschenkelrückseite vierfüßlerstand kräftigung stabilität'],
  ['ki33', 'Frontkniebeuge mit Langhantel', '05678', 1, 'stange kniebeuge vorne front squat oberschenkel quadrizeps gesäß po langhantel stand kräftigung'],
  ['a92', 'Hüftextension im Stand mit Theraband', '0568', 0, 'gesäß po bein nach hinten gummiband thera-band oberschenkelrückseite theraband stand kräftigung stabilität'],
  ['a91', 'Hüftextension im Vierfüßlerstand', '056', 0, 'gesäß po bein nach hinten eselstritt glutaeus vierfüßlerstand kräftigung stabilität'],
  ['a90', 'Hüftbeugung im Stand mit Theraband', '5678', 0, 'hüftbeuger knie heben gummiband thera-band iliopsoas sprossenwand theraband stand kräftigung stabilität'],
  ['a89', 'Beckenheben mit Auflage des oberen Rückens auf dem Pezziball', '0567', 0, 'hüftheben gesäß po gymnastikball brücke oberschenkelrückseite pezziball rückenlage kräftigung stabilität'],
  ['ki34', 'Ausfallschritt mit Langhantel', '678', 1, 'stange schrittstellung split squat oberschenkel quadrizeps gesäß po langhantel stand kräftigung'],
  ['a88', 'Gesäßdehnung im Langsitz', '6', 0, 'po piriformis drehsitz oberkörperdrehung bein überschlagen glutaeus sitz dehnung'],
  ['a87', 'Schultermobilisation im Stand mit Stab normal', '2', 0, 'armheben überkopf gymnastikstab besenstiel stock schulterbeugung stab stand mobilisation dehnung'],
  ['a85', 'Diagonales Arm- und Beinheben im Vierfüßlerstand', '0256', 0, 'gegengleich rückenstrecker gesäß kreuzkoordination vierfüßlerstand kräftigung stabilität'],
  ['a84', 'Hüftadduktion im Stand mit Theraband', '568', 0, 'adduktoren oberschenkelinnenseite heranziehen gummiband thera-band sprossenwand theraband stand kräftigung stabilität'],
  ['ki35', 'Bankdrücken mit Langhantel', '2', 1, 'stange brust brustmuskel brustdrücken pektoralis trizeps bank langhantel rückenlage kräftigung'],
  ['a83', 'Hüftabduktion im Stand mit Theraband', '568g', 0, 'abspreizen gummiband thera-band widerstandsband gesäß seitlich sprossenwand theraband stand kräftigung gleichgewicht stabilität'],
  ['a82', 'Beinheben in Seitenlage', '56', 0, 'abspreizen gesäß po hüftabduktoren glutaeus medius seitlich seitenlage kräftigung stabilität'],
  ['a81', 'Gestrecktes Beinheben in Rückenlage', '567', 0, 'quadrizeps hüftbeuger oberschenkelvorderseite slr gerades bein rückenlage kräftigung stabilität'],
  ['a80', 'Seitheben mit Theraband', '12', 0, 'deltamuskel arme seitlich abduktion gummiband thera-band widerstandsband theraband stand kräftigung'],
  ['ki38', 'Überkopfdrücken einarmig mit Kettlebell', '125', 1, 'kugelhantel schulterdrücken über kopf deltamuskel trizeps einseitig kettlebell stand kräftigung'],
  ['a79', 'Bizepskräftigung mit Theraband', '23', 0, 'oberarm armbeugen curl gummiband thera-band ellbogenbeugung theraband stand kräftigung'],
  ['a78', 'Innenrotation der Schulter mit Theraband', '2', 0, 'innendrehung gummiband thera-band widerstandsband rotatorenmanschette subscapularis theraband stand kräftigung'],
  ['a77', 'Außenrotation der Schulter mit Theraband', '2', 0, 'außendrehung gummiband thera-band widerstandsband rotatorenmanschette infraspinatus theraband stand kräftigung'],
  ['a76', 'BWS Seitneigung im Sitz', '0', 0, 'brustwirbelsäule seitbeugung flanke oberkörper neigen hände hinter kopf sitz mobilisation sitzen'],
  ['ki39', 'Suitcase Carry mit Kettlebell', '245', 1, 'kugelhantel gehen tragen koffer tragen einseitig tragen griffkraft seitliche bauchmuskeln kettlebell stand kräftigung'],
  ['a75', 'BWS Rotation im Sitz', '0', 0, 'brustwirbelsäule drehung oberkörperdrehung hände hinter kopf twist sitz mobilisation sitzen'],
  ['a74', 'BWS Beugung & Streckung im Sitz', '0', 0, 'brustwirbelsäule rundrücken aufrichten buckel hände hinter kopf sitz mobilisation sitzen'],
  ['a73', 'Klötzli im Sitz (schwer)', '05', 0, 'vorneigen zurücklehnen bauchmuskeln rückenstrecker arme über kopf stuhl sitz stabilität sitzen kräftigung'],
  ['a72', 'Klötzli im Sitz (leicht)', '05', 0, 'vorneigen zurücklehnen bauchmuskeln rückenstrecker stuhl block sitz kräftigung stabilität sitzen'],
  ['ki40', 'Handtuch auswringen', '34', 1, 'tuch wringen auswinden handtuch drehen griffkraft handgelenk unterarm sitz unterarm kräftigung koordination'],
  ['a71', '90-90 Übung in Rückenlage (leicht)', '056', 0, 'bauch bauchmuskeln tischposition beinheben beckenkontrolle marschieren rückenlage basis kräftigung'],
  ['a70', 'Transversusspannung in Rückenlage', '05', 0, 'bauch unterbauch bauchmuskeln bauchnabel einziehen anspannen core rückenlage kräftigung stabilität basis'],
  ['a69', 'Dehnung Glutaeus im Sitz', '6', 0, 'gesäß po gesäßdehnung piriformis figur-4 bein überschlagen sitz dehnung'],
  ['a68', 'LWS Seitneigung im Sitz', '0', 0, 'lendenwirbelsäule becken heben gesäßhälfte seitbeugung hüfthochziehen sitz mobilisation sitzen'],
  ['ki41', 'Schraubdeckel öffnen und schließen', '4', 1, 'glas deckel schraubverschluss marmeladeglas aufdrehen zudrehen alltag finger greifen sitz feinmotorik koordination kräftigung'],
  ['a67', 'LWS Rotation im Sitz', '0', 0, 'lendenwirbelsäule beckendrehung drehung knie vorschieben becken sitz mobilisation sitzen'],
  ['a66', 'Latzug mit Theraband im Stand', '012', 0, 'gummiband thera-band widerstandsband latissimus rückenmuskel arme runterziehen theraband stand kräftigung'],
  ['a65', 'Seitneigung HWS in Rückenlage', '1', 0, 'kopf neigen halswirbelsäule seitbeugung kopf heben halsbeuger rückenlage mobilisation kräftigung'],
  ['a64', 'Rotation HWS in Rückenlage', '1', 0, 'kopfdrehung halswirbelsäule kopf drehen kopf heben halsbeuger rückenlage mobilisation kräftigung'],
  ['a63', 'Widerstände gegen Kopf in Sitz', '1', 0, 'hand gegen kopf stirn anspannen halsmuskulatur hws gegendrücken sitz kräftigung isometrisch'],
  ['a62', 'Hochzervikale Flexion in Rückenlage leicht', '1', 0, 'kinn nicken kinn einziehen halsbeuger hws doppelkinn rückenlage kräftigung basis'],
  ['a61', 'Schildkröte im Sitz', '1', 0, 'kinn einziehen doppelkinn kopf vorschieben hws halswirbelsäule retraktion sitz haltung kräftigung mobilisation'],
  ['a60', 'Hochzervikale Flexion in Rückenlage schwer', '1', 0, 'kinn doppelkinn kinn einziehen halsbeuger hws nicken rückenlage kräftigung'],
  ['a59', 'Schulterkreisen im Sitz', '12', 0, 'schulterrollen schulterblatt hochziehen lockern trapezius sitz mobilisation'],
  ['a58', 'Nackendehnung im Sitz', '1', 0, 'hals halsdehnung seitneigung trapezius hws kopf neigen sitz dehnung'],
  ['a57', 'Augen-Kopf-Koordination II im Sitz', '1g', 0, 'blickfolge augenbewegung daumen vestibulär blicktraining hws sitz koordination schwindel gleichgewicht'],
  ['a56', 'Augen-Kopf-Koordination I im Sitz', '1g', 0, 'blickstabilisation kopfdrehung daumen vestibulär blicktraining hws sitz koordination schwindel gleichgewicht'],
  ['a55', 'Beckenkippen in Rückenlage', '06', 0, 'hohlkreuz rundrücken lws lendenwirbelsäule rückenlage mobilisation basis'],
  ['a54', 'Cat/Cow im Vierfüßlerstand', '01', 0, 'katze kuh katzenbuckel hohlkreuz rundrücken wirbelsäule vierfüßlerstand mobilisation'],
  ['a53', 'Rotation LWS in Rückenlage', '06', 0, 'lendenwirbelsäule drehung knie kippen scheibenwischer wirbelsäule rückenlage mobilisation'],
  ['a52', 'Dehnung Glutaeus in Rückenlage 2', '6', 0, 'gesäß po gesäßdehnung piriformis knie zur brust knie zur schulter rückenlage dehnung'],
  ['a51', 'Schiflieger in Bauchlage leicht', '012', 0, 'skiflieger rückenstrecker schulterblätter oberkörperheben außenrotation bws bauchlage kräftigung'],
  ['a50', 'Brücke mit alternierender Kniestreckung', '0567', 0, 'beckenheben gesäß po einbeinig beinstrecken oberschenkelrückseite rückenlage kräftigung'],
  ['a49', 'Seitneigung LWS in Rückenlage', '06', 0, 'lendenwirbelsäule beckenschieben bein verlängern seitbeugung becken rückenlage mobilisation'],
  ['a48', '90-90 in Rückenlage schwer', '056', 0, 'bauch bauchmuskeln tischposition fußtippen beckenkontrolle transversus rückenlage kräftigung'],
  ['a47', 'Brücke in Rückenlage', '0567', 0, 'beckenheben gesäß po oberschenkelrückseite bridging glutaeus rückenlage kräftigung'],
  ['a46', 'Kniemobilisation in Rückenlage', '67', 0, 'fersengleiten kniebeugung kniestreckung ferse beugen rückenlage mobilisation'],
  ['a45', 'Isometrische Kniestreckung in Rückenlage', '7', 0, 'quadrizeps oberschenkel kniekehle anspannen quadsetting oberschenkelvorderseite rückenlage kräftigung isometrisch'],
  ['a44', 'Gewichtsverlagerung im Stand', '678g', 0, 'balance seitwärts verlagern standbein belastung schaukeln stand gleichgewicht'],
  ['a43', 'Fußrutsche im Sitz', '78', 0, 'fersengleiten kniebeugung kniestreckung gleiten fußgleiten sitz mobilisation'],
  ['a42', 'Pinguinübung im Stand', '678g', 0, 'wadenheben zehenstand wade zehenspitzen fersen zusammen v-stellung stand kräftigung gleichgewicht stabilität'],
  ['a41', 'Calf Raises', '78', 0, 'wadenheben zehenstand wade zehenspitzen fersenheben stepper stufe stand kräftigung'],
  ['a40', 'Muschelübung in Seitenlage', '6', 0, 'gesäß po hüftabduktoren außenrotation gluteus abspreizen seitenlage kräftigung'],
  ['a39', 'Aufstehübung', '0678', 0, 'aufstehen hinsetzen stuhl beinkraft gesäß oberschenkel sitz kräftigung'],
  ['a38', 'Kniebeuge', '05678', 0, 'hocke oberschenkel gesäß po beinbeuge quadrizeps stand kräftigung'],
  ['a37', 'Step Ups', '678', 0, 'treppe treppensteigen aufsteigen oberschenkel gesäß po stufe stand kräftigung'],
  ['a36', 'Einbeinstand mit Vor- und Zurücktippen des Spielbeins', '678g', 0, 'balance standbein beinachse einbeinig fußtippen stand gleichgewicht'],
  ['a35', 'Aufstehübung Seitendominant', '0678', 0, 'aufstehen hinsetzen stuhl schrittstellung einbeinig beinkraft sitz kräftigung'],
  ['a34', 'Step Downs', '678g', 0, 'treppe treppab absteigen oberschenkel quadrizeps beinachse stufe stand kräftigung gleichgewicht'],
  ['a33', 'Einbeinige Calf Raises', '78', 0, 'wadenheben zehenstand wade zehenspitzen fersenheben treppe stufe stand kräftigung'],
  ['a32', 'Reverse Butterfly mit Theraband im Sitz', '012', 0, 'gummiband thera-band widerstandsband schulterblätter rhomboideus bws theraband sitz kräftigung'],
  ['a31', 'Sprunggelenksmobilisation in Rückenlage', '8', 0, 'fußwippe fußspitzen knöchel fußgelenk fußpumpe venenpumpe rückenlage mobilisation'],
  ['a30', 'Ausfallschritt', '678', 0, 'lunge schrittstellung oberschenkel gesäß po quadrizeps stand kräftigung'],
  ['a29', 'Yoga Kindposition', '0267', 0, 'kindhaltung päckchen fersensitz rückendehnung lws vierfüßlerstand dehnung'],
  ['a28', 'Hüftinnenrotation im Sitz', '6', 0, 'innendrehung hüftrotation hüftgelenk unterschenkel liege sitz mobilisation'],
  ['a27', 'Schulteraußenrotation mit Stab im Sitz', '2', 0, 'außendrehung gymnastikstab besenstiel stock rotatorenmanschette stab sitz mobilisation'],
  ['a26', 'Brustmuskeldehnung im Stand', '2', 0, 'türrahmen türdehnung pektoralis vorderschulter brustmuskulatur stand dehnung'],
  ['a25', 'Schulterinnenrotation mit Stab im Stand', '2', 0, 'gymnastikstab besenstiel stock innendrehung schürzengriff hinter dem rücken stab stand mobilisation'],
  ['a24', 'Schulterextension mit Stab im Stand', '2', 0, 'gymnastikstab besenstiel stock brustöffnung brustdehnung schulterstreckung stab stand mobilisation'],
  ['a23', 'Schultermobilisation Butterfly mit Zusatzgewicht in Rückenlage', '2', 0, 'brust brustmuskel fliegende pektoralis gewichte kurzhantel rückenlage mobilisation dehnung'],
  ['a22', 'Schultermobilisation mit Zusatzgewicht in Rückenlage', '2', 0, 'schneeengel armbogen überkopf abduktion schulterbeweglichkeit gewichte kurzhantel rückenlage mobilisation dehnung'],
  ['a21', 'Schultermobilisation Butterfly in Rückenlage', '2', 0, 'brust brustmuskel fliegende pektoralis arme öffnen rückenlage mobilisation dehnung'],
  ['a20', 'Schultermobilisation in Rückenlage', '2', 0, 'schneeengel armbogen schulterbeweglichkeit abduktion überkopf rückenlage mobilisation'],
  ['a19', 'Schulterflexion mit Stab in Rückenlage (eng)', '2', 0, 'armheben überkopf gymnastikstab besenstiel stock schulterbeugung stab rückenlage mobilisation'],
  ['a18', 'Schulterflexion mit Stab in Rückenlage (breit)', '2', 0, 'armheben überkopf gymnastikstab besenstiel stock schulterbeugung stab rückenlage mobilisation'],
  ['a17', 'Schulterflexion mit Stab in Rückenlage (schulterbreit)', '2', 0, 'armheben überkopf gymnastikstab besenstiel stock schulterbeugung stab rückenlage mobilisation'],
  ['a16', 'Schiflieger in Bauchlage mittel', '012', 0, 'skiflieger rückenstrecker schulterblätter oberkörperheben bws rhomboideus bauchlage kräftigung'],
  ['a15', 'Dehnung Glutaeus in Rückenlage', '6', 0, 'gesäß po gesäßdehnung piriformis figur-4 taube rückenlage dehnung'],
  ['a14', 'Schiflieger in Bauchlage schwer', '012', 0, 'skiflieger rückenstrecker schulterblätter oberkörperheben bws rhomboideus bauchlage kräftigung'],
  ['a13', 'Wirbelsäulen-Rotation im Vierfüßlerstand', '02', 0, 'bws brustwirbelsäule drehung oberkörperdrehung einfädeln vierfüßlerstand mobilisation'],
  ['a12', 'Beckenkippen im Sitz', '06', 0, 'lws lendenwirbelsäule hohlkreuz rundrücken beckenaufrichtung sitz mobilisation sitzen'],
  ['a11', 'Sprunggelenks-Schaukel im Sitz', '8', 0, 'fußwippe zehenstand fersenstand fußgelenk wippen knöchel sitz mobilisation'],
  ['a10', 'Knie heben im Sitz', '056', 0, 'hüftbeuger beinheben marschieren stuhl sitzmarsch iliopsoas sitz kräftigung stabilität'],
  ['a9', 'Brücke in Rückenlage mit alternierendem Fersenheben', '05678', 0, 'beckenheben gesäß po wade zehenstand beckenstabilität rückenlage stabilität kräftigung'],
  ['a8', 'Brücke auf Pezziball schwer', '0567', 0, 'beckenheben gesäß po oberschenkelrückseite gymnastikball bridging pezziball rückenlage kräftigung'],
  ['a7', 'Brücke auf Pezziball leicht', '0567', 0, 'beckenheben gesäß po oberschenkelrückseite gymnastikball bridging pezziball rückenlage kräftigung'],
  ['a6', 'Hüft- und Kniemobilisation mit Pezziball in Rückenlage', '67', 0, 'gymnastikball sitzball ballrollen fersen beinbeugen hüftbeugung pezziball rückenlage mobilisation'],
  ['a5', 'Einarmiges Stützen auf Pezziball gegen Wand seitlich', '25', 0, 'gymnastikball sitzball ballkreisen schulterblatt flanke pezziball stand stabilität kräftigung'],
  ['a4', 'Einarmiges Stützen auf Pezziball gegen Wand vorne', '2', 0, 'gymnastikball sitzball ballkreisen schulterblatt rotatorenmanschette pezziball stand stabilität kräftigung'],
  ['a3', 'Wandliegestütz', '0235', 0, 'brust brustmuskel trizeps oberarm armbeugen stand kräftigung'],
  ['a2', 'Einbeinstand auf Airex mit Vor- und Zurücktippen des Spielbeins', '678g', 0, 'balancekissen wackelkissen einbeinig standbein beinachse balance stand gleichgewicht'],
  ['a1', 'Trizepskräftigung mit Theraband', '23', 0, 'oberarm ellbogenstreckung gummiband thera-band widerstandsband armrückseite theraband stand kräftigung'],
]

export interface Uebung {
  id: string
  name: string
  regionen: string
  ki: boolean
  /** Stelle in der Liste und damit auf den Bilderbögen. */
  nr: number
  /** Kurzvideo, nur bei den ersten 24. */
  film?: string
  /** Name, Suchwörter und Regionen ohne Umlaute, für die Suche. */
  suchtext: string
}

/** Kleinschreibung ohne Umlaute und Sonderzeichen, damit „Fuss“ auch „Fuß“ findet. */
export function vereinfacht(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, ' ')
}

function regionsWoerter(regionen: string): string {
  return [...regionen].map((z) => (z === 'g' ? 'Gleichgewicht' : REGIONEN[Number(z)])).join(' ')
}

export const uebungen: Uebung[] = LISTE.map(([id, name, regionen, ki, suchwoerter], nr) => ({
  id,
  name,
  regionen,
  ki: ki === 1,
  nr,
  film: nr < PRO_BOGEN ? `/medien/${id}.mp4` : undefined,
  suchtext: vereinfacht(`${name} ${suchwoerter} ${regionsWoerter(regionen)}`),
}))

/** Die 24 Übungen mit Kurzvideo, daraus zeigt der Baukasten je Region die ersten zwölf. */
export const auswahl = uebungen.slice(0, PRO_BOGEN)

export const BOEGEN = Array.from({ length: Math.ceil(LISTE.length / PRO_BOGEN) }, (_, i) => `/medien/bogen-${i + 1}.webp`)

export function uebung(id: string): Uebung {
  const gefunden = uebungen.find((u) => u.id === id)
  if (!gefunden) throw new Error(`Übung ${id} fehlt in der Liste`)
  return gefunden
}

export function findeUebungen(wort: string, region: string): Uebung[] {
  const woerter = vereinfacht(wort).split(' ').filter(Boolean)
  return uebungen.filter(
    (u) => (!region || u.regionen.includes(region)) && woerter.every((w) => u.suchtext.includes(w)),
  )
}

/** Ausschnitt aus dem Bilderbogen als Hintergrundbild: Start und Ende nebeneinander oder nur das Ende. */
export function ausschnitt(u: Uebung, teil: 'beide' | 'ende') {
  const stelle = u.nr % PRO_BOGEN
  const spalte = stelle % SPALTEN
  const reihe = Math.floor(stelle / SPALTEN)
  const bogen = `url(${BOEGEN[Math.floor(u.nr / PRO_BOGEN)]})`
  const y = `${(reihe * 100) / (REIHEN - 1)}%`
  if (teil === 'beide') {
    return {
      backgroundImage: bogen,
      backgroundSize: '400% 600%',
      backgroundPosition: `${((spalte * 100) / (SPALTEN - 1)).toFixed(3)}% ${y}`,
    }
  }
  // Das Ende steht rechts im Feld und ist nur 47 % so breit wie das ganze Feld.
  return {
    backgroundImage: bogen,
    backgroundSize: '851.06% 600%',
    backgroundPosition: `${(((spalte + 0.53) * 100) / 3.53).toFixed(3)}% ${y}`,
  }
}
