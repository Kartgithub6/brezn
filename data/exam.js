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
  { level: 'B2', title: 'B2 für den Beruf', sub: 'Formeller Stil wie in B2-Prüfungen für den Beruf. Weitere B2-Teile folgen mit den B2-Tagen.',
    parts: ['x-b2-sprach'],
    write: { id: 'xb2', title: 'Schreiben: Beschwerde-E-Mail', min: 150, time: 30,
      situation: 'Sie haben im Internet einen Laptop für die Arbeit bestellt. Er kam zwei Wochen zu spät und das Display hat einen Fehler. Der Kundenservice antwortet nicht.',
      p: 'Schreiben Sie eine formelle Beschwerde an den Online-Shop (ca. 150 Wörter).',
      points: ['Beschreiben Sie das Problem genau (Datum, Bestellung, Fehler).', 'Erklären Sie, welche Folgen das für Ihre Arbeit hat.', 'Formulieren Sie eine klare Forderung (Austausch, Rückerstattung, Frist).', 'Verwenden Sie formelle Wendungen: Sehr geehrte …, Ich wäre Ihnen dankbar, wenn …, Mit freundlichen Grüßen.'] } }
];
