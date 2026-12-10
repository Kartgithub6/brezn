/* Exam training in the FORMAT of telc and Goethe exams. All texts and questions are original. */
Object.assign(TESTS, {

'x-a2-lesen1': { level: 'A2', kind: 'exam', time: 10, title: 'Lesen: Zeitungsartikel', sub: 'Lesen Sie den Text und die Aufgaben. Wählen Sie die richtige Lösung.',
  ex: [
    txt('Bänke, die Handys laden', `In einem Park im Münchner Westen stehen seit Oktober drei neue Bänke. Sie sehen normal aus, aber auf jeder Bank liegt ein kleines Solarmodul. Damit kann man sein Handy kostenlos aufladen — man braucht nur ein Kabel.

Die Idee kommt von zwei Studentinnen der Hochschule München. „Viele Leute sitzen hier in der Mittagspause und ihr Akku ist leer“, sagt Lea Brandl (24). Zusammen mit ihrer Freundin Aylin hat sie die Bänke in einem Semesterprojekt geplant. Die Stadt hat das Material bezahlt, die Studentinnen haben die Technik selbst gebaut.

Funktioniert das auch im Winter? „Weniger gut“, sagt Aylin. „Im Dezember ist die Sonne schwach. Aber die Bänke haben eine kleine Batterie. Sie speichert Strom vom Vormittag für den Nachmittag.“

Bis zum Sommer will die Stadt testen, wie oft die Leute die Bänke benutzen. Wenn der Test gut läuft, sollen zwanzig weitere Bänke in anderen Parks kommen.`),
    mc('Die neuen Bänke …', ['laden Handys mit Sonnenenergie.', 'kosten Geld pro Ladung.', 'haben ein eigenes Kabel.'], 0),
    mc('Lea und Aylin …', ['haben die Bänke in einem Studienprojekt geplant.', 'arbeiten bei der Stadt München.', 'haben das Material selbst bezahlt.'], 0),
    mc('Im Winter …', ['funktionieren die Bänke schlechter.', 'stehen die Bänke nicht im Park.', 'gibt es keinen Strom.'], 0),
    mc('Die Batterie …', ['speichert Strom für später.', 'ist sehr groß.', 'kommt aus einem anderen Projekt.'], 0),
    mc('Was plant die Stadt?', ['Sie testet bis zum Sommer und baut vielleicht mehr Bänke.', 'Sie baut sofort zwanzig neue Bänke.', 'Sie verkauft die Bänke an andere Städte.'], 0)
  ] },

'x-a2-lesen2': { level: 'A2', kind: 'exam', time: 10, title: 'Lesen: Wegweiser', sub: 'Sie sind in einem Bürogebäude. Lesen Sie die Tafel. In welches Stockwerk gehen Sie?',
  ex: [
    txt('Technologiezentrum Nord — Wegweiser', `Erdgeschoss: Empfang · Paketannahme · Kantine (Mo–Fr 11:30–14:00)
1. Stock: Personalabteilung · Seminarräume 1–4 · Erste Hilfe
2. Stock: IT-Service (Laptops, Passwörter, Drucker) · Bibliothek
3. Stock: Labor Energietechnik · Werkstatt · Lager für Ersatzteile
4. Stock: Geschäftsführung · Konferenzraum „Isar“ · Dachterrasse`),
    mc('Ihr Laptop startet nicht mehr.', ['2. Stock', 'Erdgeschoss', '3. Stock'], 0),
    mc('Sie haben morgen ein Vorstellungsgespräch mit der Personalabteilung.', ['1. Stock', '4. Stock', 'Erdgeschoss'], 0),
    mc('Sie möchten zu Mittag essen.', ['Erdgeschoss', '4. Stock', '2. Stock'], 0),
    mc('Sie brauchen ein neues Kabel für einen Versuch im Labor.', ['3. Stock', '1. Stock', '2. Stock'], 0),
    mc('Sie haben ein Meeting im Raum „Isar“.', ['4. Stock', '3. Stock', '1. Stock'], 0)
  ] },

'x-b1-lesen': { level: 'B1', kind: 'exam', time: 20, title: 'Leseverstehen: Zeitungstext', sub: 'Lesen Sie den Text und lösen Sie die Aufgaben. Nur eine Lösung ist richtig.',
  ex: [
    txt('Ein Jahr Vier-Tage-Woche: eine Münchner Firma zieht Bilanz', `Vor einem Jahr hat ein Münchner Softwareunternehmen mit 60 Mitarbeitenden die Vier-Tage-Woche eingeführt. Seitdem arbeiten alle von Montag bis Donnerstag, der Freitag ist frei — bei gleichem Gehalt. Die Arbeitszeit pro Tag ist nur leicht gestiegen: von acht auf achteinhalb Stunden.

„Am Anfang hatten wir Angst, dass Kunden uns am Freitag nicht erreichen“, erzählt Geschäftsführerin Petra Lindner. Deshalb gibt es jetzt einen Bereitschaftsdienst: Zwei Kolleginnen oder Kollegen sind freitags telefonisch erreichbar und bekommen dafür einen anderen Tag frei. Beschwerden von Kunden habe es bisher kaum gegeben.

Die Mitarbeitenden sind überwiegend zufrieden. In einer internen Umfrage sagten 85 Prozent, dass sie sich besser erholen. Weniger Menschen sind krank, und die Firma findet leichter neue Fachkräfte. „In Bewerbungsgesprächen ist das oft die erste Frage“, sagt Lindner.

Es gibt aber auch Kritik. Einige Teams berichten, dass die Meetings jetzt kürzer und strenger geplant werden müssen. „Für spontane Gespräche bleibt weniger Zeit“, sagt ein Entwickler. Auch Eltern sehen nicht nur Vorteile: Die Kitas haben am Freitag ganz normal geöffnet, sodass manche lieber an einem anderen Tag frei hätten.

Die Firma will das Modell trotzdem behalten — und flexibler machen: Ab nächstem Jahr kann jedes Team selbst entscheiden, welcher Tag frei ist.`),
    mc('Seit einem Jahr arbeiten die Mitarbeitenden …', ['an vier Tagen für das gleiche Gehalt.', 'nur noch sechs Stunden pro Tag.', 'am Freitag von zu Hause aus.'], 0),
    mc('Für die Kunden …', ['gibt es am Freitag einen Telefondienst.', 'ist die Firma am Freitag geschlossen.', 'ist das Modell zu teuer geworden.'], 0),
    mc('Laut der Umfrage …', ['erholen sich die meisten Mitarbeitenden besser.', 'möchten viele zurück zur Fünf-Tage-Woche.', 'sind mehr Menschen krank geworden.'], 0),
    mc('Was kritisieren manche Mitarbeitende?', ['Es gibt weniger Zeit für spontane Gespräche.', 'Die Meetings sind länger geworden.', 'Sie verdienen weniger Geld.'], 0),
    mc('Was ändert sich im nächsten Jahr?', ['Die Teams wählen ihren freien Tag selbst.', 'Alle haben am Montag frei.', 'Die Firma beendet das Modell.'], 0)
  ] },

'x-b1-sprach1': { level: 'B1', kind: 'exam', time: 10, title: 'Sprachbausteine, Teil 1', sub: 'Lesen Sie die E-Mail. Welches Wort passt in die Lücke?',
  ex: [
    txt('E-Mail', `Liebe Frau Schröder,

vielen Dank für Ihre Einladung (1) ___ Workshop am 14. März. Ich komme sehr gern. (2) ___ kann ich erst um 10 Uhr da sein, (3) ___ ich am Vormittag noch einen Arzttermin habe. Ist das ein Problem?

Außerdem habe ich eine Frage: Muss ich meinen eigenen Laptop (4) ___? (5) ___ das so ist, bringe ich natürlich einen mit.

Ich interessiere mich besonders (6) ___ das Thema Datenanalyse. Haben Sie vielleicht schon Unterlagen, (7) ___ ich vorher lesen kann?

Ich (8) ___ mich sehr auf den Tag und auf (9) ___ Kennenlernen.

Mit freundlichen (10) ___
Tomasz Nowak`),
    mc('(1)', ['zum', 'für den', 'beim'], 0, 'die Einladung zu + Dativ → zum Workshop'),
    mc('(2)', ['Leider', 'Gern', 'Sofort'], 0, 'leider = unfortunately: it introduces the problem that follows (only from 10 am).'),
    mc('(3)', ['weil', 'denn', 'deshalb'], 0, 'Verb at the end (habe) → weil.'),
    mc('(4)', ['mitbringen', 'mitgebracht', 'mitbringe'], 0, 'Modal verb muss + infinitive.'),
    mc('(5)', ['Wenn', 'Als', 'Ob'], 0, 'Condition → wenn.'),
    mc('(6)', ['für', 'an', 'über'], 0, 'sich interessieren für + Akk'),
    mc('(7)', ['die', 'denen', 'deren'], 0, 'Relative pronoun, Akkusativ plural: die Unterlagen, die ich lesen kann.'),
    mc('(8)', ['freue', 'freuen', 'freut'], 0),
    mc('(9)', ['das', 'dem', 'den'], 0, 'auf + Akkusativ: auf das Kennenlernen.'),
    mc('(10)', ['Grüßen', 'Gruß', 'Grüße'], 0, 'Fixed formula: Mit freundlichen Grüßen.')
  ] },

'x-b1-sprach2': { level: 'B1', kind: 'exam', time: 10, title: 'Sprachbausteine, Teil 2', sub: 'Lesen Sie den Text. Welches Wort passt in die Lücke? Jedes Wort passt nur einmal.',
  ex: [
    txt('Aus dem Newsletter der Stadtbibliothek', `Seit Januar können Sie bei uns nicht nur Bücher, (1) ___ auch Werkzeuge ausleihen: Bohrmaschinen, Leitern und sogar ein Messgerät für Strom. Die Idee ist einfach. Viele Geräte braucht man nur einmal im Jahr. (2) ___ müssen Sie sie nicht kaufen.

Zum Ausleihen brauchen Sie nur Ihren Bibliotheksausweis. Die Geräte können Sie (3) ___ zwei Wochen behalten. Bitte bringen Sie sie sauber und pünktlich (4) ___. Wer ein Gerät zu spät zurückgibt, (5) ___ zwei Euro pro Tag bezahlen.

Sie wissen nicht, (6) ___ man eine Bohrmaschine benutzt? Kein Problem: Jeden ersten Samstag im Monat erklärt ein Mitarbeiter des Repair-Cafés, (7) ___ die Geräte funktionieren. Die Teilnahme ist kostenlos, (8) ___ die Plätze sind begrenzt. Melden Sie sich deshalb bitte vorher (9) ___ der Information an.

Wir freuen uns auf Ihren Besuch — und (10) ___ Ihre Ideen für neue Geräte!`),
    mc('(1)', ['sondern', 'aber', 'oder'], 0, 'nicht nur … sondern auch'),
    mc('(2)', ['Deshalb', 'Trotzdem', 'Obwohl'], 0),
    mc('(3)', ['bis zu', 'seit', 'vor'], 0),
    mc('(4)', ['zurück', 'mit', 'weg'], 0, 'zurückbringen'),
    mc('(5)', ['muss', 'darf', 'kann'], 0),
    mc('(6)', ['wie', 'was', 'ob'], 0),
    mc('(7)', ['wie', 'dass', 'wenn'], 0),
    mc('(8)', ['aber', 'denn', 'sondern'], 0),
    mc('(9)', ['an', 'auf', 'für'], 0, 'sich an der Information / an der Kasse anmelden — a place where you register.'),
    mc('(10)', ['auf', 'mit', 'an'], 0, 'Parallel to „freuen uns auf Ihren Besuch“: and (we look forward) to your ideas.')
  ] },

'x-b2-lesen1': { level: 'B2', kind: 'exam', time: 15, title: 'Lesen: Informationen zum Arbeitsmarkt', sub: 'Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Für eine Situation gibt es keine passende Anzeige.',
  ex: [
    txt('Anzeigen', `<b>A</b> — Energieversorger in München sucht Ingenieur/in Netzplanung. Vollzeit, unbefristet. Mindestens drei Jahre Berufserfahrung, Deutsch auf C1-Niveau.

<b>B</b> — Abendkurs „Deutsch für Ingenieurinnen und Ingenieure B2“. Online, zweimal pro Woche, 18–21 Uhr. Mit Bildungsgutschein der Arbeitsagentur kostenlos.

<b>C</b> — Solar-Start-up sucht Werkstudent/in Datenanalyse, 20 Stunden pro Woche. Arbeitssprache Englisch, Python-Kenntnisse erforderlich.

<b>D</b> — Elektro-Fachbetrieb sucht Servicetechniker/in für Photovoltaikanlagen. Führerschein Klasse B erforderlich, auch in Teilzeit.

<b>E</b> — Jobmesse „Energie &amp; Klima“ am 14. März im MOC München. Über 60 Arbeitgeber, kostenloser Lebenslauf-Check, Eintritt frei.

<b>F</b> — Beratungsstelle für ausländische Berufsabschlüsse: Wir prüfen mit Ihnen, ob und wie Ihr Abschluss in Deutschland anerkannt wird. Kostenlos, Termine online.

<b>G</b> — Ingenieurbüro für Gebäudetechnik sucht Junior-Ingenieur/in Simulation (Modelica, Dymola). Berufseinsteiger willkommen, Deutsch B2. Befristet auf zwei Jahre, Übernahme möglich.

<b>H</b> — Zeitarbeitsfirma sucht ab sofort Lagerhelfer/innen im Schichtdienst. Keine Vorkenntnisse nötig.`),
    mc('1. Ein Freund hat in Indien studiert und möchte wissen, ob sein Abschluss in Deutschland gilt.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 5),
    mc('2. Eine Bekannte hat gerade ihr Studium beendet, kennt sich mit Gebäudesimulation aus und spricht gut Deutsch.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 6, 'A needs three years of experience and C1 — G welcomes beginners with B2.'),
    mc('3. Ein Kollege möchte abends seine Fachsprache verbessern, kann den Kurs aber nicht selbst bezahlen.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 1),
    mc('4. Eine Studentin sucht einen Nebenjob mit Daten, spricht aber noch kaum Deutsch.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 2),
    mc('5. Ein Freund möchte mehrere Arbeitgeber an einem Tag persönlich kennenlernen.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 4),
    mc('6. Eine Nachbarin sucht eine feste Stelle als Projektleiterin in der Automobilindustrie.', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'keine Anzeige'], 8, 'No advert is about the car industry or project management.')
  ] },

'x-b2-lesen2': { level: 'B2', kind: 'exam', time: 15, title: 'Lesen: Ein Text aus der Arbeitswelt', sub: 'Lesen Sie den Text und lösen Sie die Aufgaben. Welche Antwort passt?',
  ex: [
    txt('Ein Jahr Vier-Tage-Woche — eine Bilanz', `Vor einem Jahr hat das Münchner Ingenieurbüro Lenz &amp; Partner etwas gewagt, worüber viele Firmen nur reden: Die 28 Beschäftigten arbeiten seitdem nur noch vier Tage pro Woche — bei vollem Gehalt. Die Wochenarbeitszeit wurde allerdings nicht auf vier Tage verteilt, sondern von 40 auf 36 Stunden reduziert.

„Am Anfang hatte ich ehrlich gesagt Angst, dass wir unsere Projekte nicht mehr schaffen“, erzählt Geschäftsführerin Katrin Lenz. Diese Sorge war unbegründet. Kein einziges Projekt wurde zu spät abgeschlossen. Lenz erklärt das vor allem damit, dass das Team seine Abläufe verändert hat: Besprechungen dauern höchstens 30 Minuten, und am Vormittag gibt es zwei Stunden ohne E-Mails und Telefon.

Nicht alles lief jedoch reibungslos. Kunden beschwerten sich in den ersten Wochen, weil sie freitags niemanden erreichten. Inzwischen gibt es deshalb einen Bereitschaftsdienst: Jede Woche ist eine andere Person freitags für dringende Anfragen erreichbar und bekommt dafür einen anderen Tag frei.

Auch bei der Personalsuche hat sich etwas geändert. Früher meldeten sich auf eine Stellenanzeige im Durchschnitt fünf Personen, heute sind es mehr als zwanzig. „Wir konkurrieren mit großen Konzernen, die viel mehr zahlen können“, sagt Lenz. „Die freie Zeit ist für viele Bewerber wichtiger als ein höheres Gehalt.“

Ob das Modell für jede Firma passt, bezweifelt sie trotzdem. In der Pflege oder im Handel, wo Menschen zu festen Zeiten anwesend sein müssen, sei es deutlich schwieriger umzusetzen.`),
    mc('1. Bei Lenz & Partner arbeiten die Beschäftigten jetzt …', ['36 Stunden an vier Tagen.', '40 Stunden an vier Tagen.', '32 Stunden für weniger Geld.'], 0),
    mc('2. Frau Lenz hatte am Anfang Angst, dass …', ['Projekte nicht rechtzeitig fertig werden.', 'die Beschäftigten weniger verdienen wollen.', 'zu viele Besprechungen stattfinden.'], 0),
    mc('3. Warum schafft das Team seine Projekte?', ['Es hat seine Arbeitsweise verändert.', 'Es hat neue Mitarbeiter eingestellt.', 'Es arbeitet freitags von zu Hause.'], 0),
    mc('4. Wie hat die Firma das Problem mit den Kunden gelöst?', ['Abwechselnd ist eine Person freitags erreichbar.', 'Kunden können nur noch per E-Mail anfragen.', 'Freitags arbeitet wieder das ganze Team.'], 0),
    mc('5. Seit der Einführung …', ['bewerben sich deutlich mehr Menschen.', 'zahlt die Firma höhere Gehälter.', 'arbeitet die Firma mit großen Konzernen zusammen.'], 0),
    mc('6. Wie sieht Frau Lenz die Zukunft des Modells?', ['Es eignet sich nicht für alle Branchen.', 'Alle Firmen sollten es einführen.', 'Sie will es wieder abschaffen.'], 0)
  ] },

'x-b2-sprach2': { level: 'B2', kind: 'exam', time: 10, title: 'Sprachbausteine: Anfrage', sub: 'Lesen Sie die E-Mail. Welches Wort passt in die Lücke?',
  ex: [
    txt('Anfrage zu einer Weiterbildung', `Sehr geehrte Frau Hoffmann,

ich habe Ihre Anzeige für den Kurs „Projektmanagement in der Energiebranche“ gelesen und interessiere mich sehr (1) ___ diese Weiterbildung.

Zurzeit arbeite ich als Ingenieur in einem kleinen Planungsbüro. (2) ___ ich schon an mehreren Projekten beteiligt war, habe ich bisher noch kein eigenes Projekt geleitet. Genau das möchte ich in Zukunft tun.

Bevor ich mich anmelde, hätte ich noch einige Fragen. Zunächst möchte ich wissen, (3) ___ der Kurs auch berufsbegleitend am Abend angeboten wird. Außerdem wäre es für mich wichtig zu erfahren, (4) ___ Kosten auf mich zukommen und ob eine Förderung möglich ist.

Ich wäre Ihnen sehr dankbar, (5) ___ Sie mir weitere Informationen zuschicken (6) ___.

Mit freundlichen Grüßen
Karthik Murugesan`),
    mc('(1)', ['für', 'an', 'über'], 0),
    mc('(2)', ['Obwohl', 'Trotzdem', 'Weil'], 0),
    mc('(3)', ['ob', 'dass', 'wenn'], 0),
    mc('(4)', ['welche', 'was', 'wie viel'], 0),
    mc('(5)', ['wenn', 'dass', 'ob'], 0),
    mc('(6)', ['könnten', 'würden', 'sollten'], 0)
  ] },

'x-b2-hoeren': { level: 'B2', kind: 'exam', time: 20, title: 'Hören: Arbeitsalltag', sub: 'Sie hören Ansagen und ein Gespräch. Im Training hören Sie alles zweimal. Ton an!',
  ex: [
    aud('Ansage 1: Im Betrieb', [['Durchsage', 'Achtung, eine Durchsage für alle Mitarbeitenden in Halle drei. Wegen Wartungsarbeiten an der Lüftung bleibt die Halle morgen von sieben bis zwölf Uhr geschlossen. Die Frühschicht arbeitet in dieser Zeit in Halle fünf. Bitte nehmen Sie Ihre persönliche Schutzausrüstung mit.']]),
    mc('Was passiert morgen Vormittag?', ['Die Frühschicht arbeitet in Halle fünf.', 'Die Frühschicht fällt aus.', 'Halle fünf wird gewartet.'], 0),
    aud('Ansage 2: Mailbox', [['Herr Roth', 'Guten Tag, hier spricht Roth von der Personalabteilung. Ihr Antrag auf Bildungsurlaub ist genehmigt. Allerdings fehlt noch die Anmeldebestätigung vom Kursanbieter. Bitte reichen Sie sie bis Ende der Woche nach, sonst können wir den Urlaub nicht eintragen.']]),
    mc('Was muss der Mitarbeiter tun?', ['Die Anmeldebestätigung nachreichen.', 'Einen neuen Antrag stellen.', 'Herrn Roth zurückrufen.'], 0),
    aud('Gespräch: Neue Arbeitszeiten', [
      ['Frau Haas', 'Herr Okafor, haben Sie schon gehört? Ab Februar führen wir Gleitzeit ein.'],
      ['Herr Okafor', 'Ja, ich habe die Mail gesehen. Wie genau funktioniert das?'],
      ['Frau Haas', 'Es gibt eine Kernzeit von zehn bis fünfzehn Uhr. In dieser Zeit müssen alle da sein. Davor und danach können Sie selbst entscheiden.'],
      ['Herr Okafor', 'Das ist super. Dann kann ich morgens mein Kind in die Kita bringen und muss nicht mehr so hetzen.'],
      ['Frau Haas', 'Genau dafür ist es gedacht. Die Stunden erfassen Sie in Zukunft übrigens selbst in der neuen App.'],
      ['Herr Okafor', 'Und was ist mit Überstunden?'],
      ['Frau Haas', 'Bis zu zwanzig Stunden dürfen Sie sammeln und später mit Freizeit ausgleichen. Mehr nur nach Absprache mit Ihrer Teamleitung.']
    ]),
    mc('Wann müssen alle Mitarbeitenden anwesend sein?', ['von 10 bis 15 Uhr', 'von 8 bis 17 Uhr', 'nur am Vormittag'], 0),
    mc('Warum freut sich Herr Okafor?', ['Er kann sein Kind morgens in Ruhe in die Kita bringen.', 'Er kann früher nach Hause gehen.', 'Er bekommt mehr Geld für Überstunden.'], 0),
    mc('Wie werden die Arbeitsstunden erfasst?', ['Die Mitarbeitenden tragen sie selbst in einer App ein.', 'Die Teamleitung schreibt sie auf.', 'Mit einer Stempelkarte am Eingang.'], 0),
    mc('Was gilt für Überstunden?', ['Bis zu 20 Stunden können mit Freizeit ausgeglichen werden.', 'Überstunden werden immer bezahlt.', 'Überstunden sind nicht erlaubt.'], 0)
  ] },

'x-b2-sprach': { level: 'B2', kind: 'exam', time: 15, title: 'Sprachbausteine B2', sub: 'Lesen Sie die E-Mail. Welches Wort passt in die Lücke? Formeller Stil wie in einer B2-Prüfung für den Beruf.',
  ex: [
    txt('Beschwerde über eine Fortbildung', `Sehr geehrte Damen und Herren,

am 3. Februar habe ich an Ihrer Fortbildung „Digitale Netzplanung“ teilgenommen. Leider muss ich mich (1) ___ einige Punkte beschweren.

In Ihrem Programm stand, dass die Teilnehmenden praktisch mit der Software arbeiten. (2) ___ hat der Referent fast nur Folien gezeigt. Außerdem waren die Laptops, (3) ___ uns zur Verfügung gestellt wurden, zu langsam für die Simulation.

Ich hatte mich für diese Fortbildung entschieden, (4) ___ ich die Software in meinem neuen Projekt einsetzen soll. (5) ___ eine praktische Übung kann ich das Gelernte jedoch kaum anwenden.

Ich bitte Sie daher, mir (6) ___ die Hälfte der Teilnahmegebühr zu erstatten (7) ___ mir einen kostenlosen Platz in einem Praxiskurs anzubieten. Ich wäre Ihnen dankbar, (8) ___ Sie mir bis Ende des Monats antworten (9) ___.

Für Rückfragen stehe ich Ihnen gern (10) ___ Verfügung.

Mit freundlichen Grüßen
Ravi Kumar`),
    mc('(1)', ['über', 'auf', 'für'], 0, 'sich beschweren über + Akk'),
    mc('(2)', ['Stattdessen', 'Deshalb', 'Außerdem'], 0, 'Contrast to the promise → stattdessen.'),
    mc('(3)', ['die', 'denen', 'deren'], 0, 'Relative pronoun, Nominativ plural (passive: die … zur Verfügung gestellt wurden).'),
    mc('(4)', ['da', 'denn', 'deswegen'], 0, 'Verb at the end (soll) → subordinating „da“.'),
    mc('(5)', ['Ohne', 'Statt', 'Trotz'], 0, 'ohne + Akkusativ: ohne eine praktische Übung.'),
    mc('(6)', ['entweder', 'sowohl', 'weder'], 0, 'entweder … oder'),
    mc('(7)', ['oder', 'noch', 'als auch'], 0),
    mc('(8)', ['wenn', 'dass', 'ob'], 0, 'Ich wäre Ihnen dankbar, wenn …'),
    mc('(9)', ['könnten', 'können', 'konnten'], 0, 'Polite Konjunktiv II.'),
    mc('(10)', ['zur', 'zu', 'in'], 0, 'Fixed phrase: zur Verfügung stehen.')
  ] }
});

window.EXAMS = [
  { level: 'A2', title: 'A2 im Prüfungsformat', sub: 'Aufbau wie in den A2-Prüfungen von Goethe und telc: Lesen, Schreiben, Sprechen. Eigene Texte, keine echten Prüfungsaufgaben.',
    parts: ['x-a2-lesen1', 'x-a2-lesen2'],
    write: { id: 'xa2', title: 'Schreiben: Kurze Nachricht', min: 30, time: 20,
      situation: 'Ihre Kollegin Jana hat Sie zu ihrer Geburtstagsfeier am Samstag eingeladen. Sie können leider nicht kommen.',
      p: 'Schreiben Sie Jana eine kurze E-Mail (ca. 30–40 Wörter). Schreiben Sie zu allen drei Punkten.',
      points: ['Bedanken Sie sich für die Einladung.', 'Erklären Sie, warum Sie nicht kommen können.', 'Machen Sie einen Vorschlag für ein anderes Treffen.'] },
    speak: 'sx-a2' },
  { level: 'B1', title: 'B1 im Prüfungsformat', sub: 'Aufbau wie telc Deutsch B1 / Goethe B1: Leseverstehen, Sprachbausteine, Schreiben, Sprechen.',
    parts: ['x-b1-lesen', 'x-b1-sprach1', 'x-b1-sprach2'],
    write: { id: 'xb1', title: 'Schreiben: Persönlicher Brief', min: 80, time: 30,
      situation: 'Ein Freund aus Ihrem Heimatland möchte nach München ziehen und arbeiten. Er bittet Sie per E-Mail um Rat.',
      p: 'Antworten Sie Ihrem Freund (ca. 80 Wörter). Schreiben Sie etwas zu allen vier Punkten. Denken Sie an Anrede und Gruß.',
      points: ['Wohnungssuche in München', 'Arbeit finden: was ist wichtig?', 'Deutsch lernen: Ihre Tipps', 'Einladung: er kann zuerst bei Ihnen wohnen'] },
    speak: 'sx-b1' },
  { level: 'B2', title: 'DTB B2: Deutsch-Test für den Beruf', sub: 'Aufbau wie im Deutsch-Test für den Beruf B2, der Abschlussprüfung im Berufssprachkurs: Lesen, Sprachbausteine, Hören, Schreiben, Sprechen. Eigene Aufgaben, keine echten Prüfungsaufgaben.',
    parts: ['x-b2-lesen1', 'x-b2-lesen2', 'x-b2-sprach', 'x-b2-sprach2', 'x-b2-hoeren'],
    write: { id: 'xb2', title: 'Schreiben: Beschwerde-E-Mail', min: 150, time: 30,
      situation: 'Sie haben im Internet einen Laptop für die Arbeit bestellt. Er kam zwei Wochen zu spät und das Display hat einen Fehler. Der Kundenservice antwortet nicht.',
      p: 'Schreiben Sie eine formelle Beschwerde an den Online-Shop (ca. 150 Wörter).',
      points: ['Beschreiben Sie das Problem genau (Datum, Bestellung, Fehler).', 'Erklären Sie, welche Folgen das für Ihre Arbeit hat.', 'Formulieren Sie eine klare Forderung (Austausch, Rückerstattung, Frist).', 'Verwenden Sie formelle Wendungen: Anrede, Gruß, Konjunktiv II für Bitten.'] },
    speak: 'sx-b2' }
];

/* Probeprüfungen: all reading, language and listening parts of a level in one timed run (the Sunday mock).
   Writing and speaking stay separate, because they are not marked automatically. */
(function () {
  const mock = (id, level, title, parts) => {
    const ex = [];
    let time = 0;
    parts.forEach((pid, k) => {
      const t = TESTS[pid]; if (!t) return;
      time += t.time || 0;
      ex.push(txt(`Teil ${k + 1}: ${t.title}`, t.sub || ''));
      t.ex.forEach(q => ex.push(q));
    });
    TESTS[id] = { level: level, kind: 'mock', time: time, title: title, sub: 'Alle Lese-, Sprachbaustein- und Hörteile am Stück, mit Zeit wie in der Prüfung. Schreiben und Sprechen übst du danach separat.', ex: ex };
  };
  mock('mock-b1-1', 'B1', 'Probeprüfung B1', ['x-b1-lesen', 'x-b1-sprach1', 'x-b1-sprach2']);
  mock('mock-b2-1', 'B2', 'Probeprüfung DTB B2', ['x-b2-lesen1', 'x-b2-lesen2', 'x-b2-sprach', 'x-b2-sprach2', 'x-b2-hoeren']);
})();
