/* telc training: original practice tasks in the format of each telc exam, exam structure overviews,
   links to the official free practice tests, and the mock exams. No content is copied from telc or Goethe. */
Object.assign(TESTS, {

'x-a1-hoeren': { level: 'A1', kind: 'exam', time: 20, title: 'Hören: Alltag', sub: 'Kurze Gespräche, Nachrichten und Durchsagen. Sie hören jeden Text zweimal.',
  ex: [
    aud('Text 1', [['Anna', 'Hallo Tom, hier ist Anna. Wir treffen uns morgen nicht um zehn, sondern um elf Uhr. Am Bahnhof, wie immer. Bis morgen!']]),
    mc('Wann treffen sich Anna und Tom?', ['um 11 Uhr', 'um 10 Uhr', 'um 12 Uhr'], 0),
    aud('Text 2', [['Verkäufer', 'Guten Tag, was möchten Sie?'], ['Kundin', 'Ich hätte gern ein Kilo Tomaten und zwei Gurken.'], ['Verkäufer', 'Das macht vier Euro fünfzig.']]),
    mc('Was kauft die Frau?', ['Tomaten und Gurken', 'Äpfel und Gurken', 'Tomaten und Kartoffeln'], 0),
    mc('Wie viel kostet das?', ['4,50 Euro', '5,40 Euro', '4,15 Euro'], 0),
    aud('Text 3', [['Durchsage', 'Achtung, eine Durchsage: Der Regionalexpress nach Augsburg fährt heute nicht von Gleis vier, sondern von Gleis sieben. Ich wiederhole: heute von Gleis sieben.']]),
    mc('Von welchem Gleis fährt der Zug nach Augsburg?', ['Gleis 7', 'Gleis 4', 'Gleis 11'], 0),
    aud('Text 4', [['Praxis', 'Guten Tag, hier ist die Praxis Dr. Berg. Ihr Termin am Mittwoch fällt leider aus. Können Sie am Donnerstag um neun Uhr kommen? Bitte rufen Sie uns zurück.']]),
    mc('Was soll die Person machen?', ['zurückrufen', 'am Mittwoch kommen', 'eine E-Mail schreiben'], 0),
    mc('Der neue Termin ist am …', ['Donnerstag', 'Mittwoch', 'Dienstag'], 0)
  ] },

'x-a1-lesen': { level: 'A1', kind: 'exam', time: 15, title: 'Lesen: Aushänge und Anzeigen', sub: 'Lesen Sie die Texte. Richtig oder falsch? Oder: Welche Antwort passt?',
  ex: [
    txt('Texte', `<b>A</b> — Bäckerei Huber: Montag bis Freitag 6–18 Uhr, Samstag 6–12 Uhr, Sonntag geschlossen.

<b>B</b> — Verkaufe Fahrrad, 2 Jahre alt, 120 Euro. Telefon 0151 2233445.

<b>C</b> — Liebe Nachbarn, am Samstag feiern wir eine Party. Es wird vielleicht ein bisschen laut. Familie Kaya, 3. Stock.

<b>D</b> — Deutschkurs A1 an der Volkshochschule: dienstags und donnerstags, 18–20 Uhr. Anmeldung im Büro, Zimmer 12.

<b>E</b> — Der Aufzug ist kaputt. Bitte benutzen Sie die Treppe. Ihre Hausverwaltung`),
    mc('Die Bäckerei ist am Sonntag geöffnet.', ['richtig', 'falsch'], 1),
    mc('Am Samstag kann man bis 12 Uhr Brot kaufen.', ['richtig', 'falsch'], 0),
    mc('Das Fahrrad ist neu.', ['richtig', 'falsch'], 1),
    mc('Wer feiert am Samstag?', ['Familie Kaya', 'die Hausverwaltung', 'die Bäckerei'], 0),
    mc('Wo meldet man sich für den Deutschkurs an?', ['im Büro, Zimmer 12', 'am Telefon', 'in der Bäckerei'], 0),
    mc('Was soll man heute im Haus benutzen?', ['die Treppe', 'den Aufzug', 'das Fahrrad'], 0)
  ] },

'x-a1-formular': { level: 'A1', kind: 'exam', time: 10, title: 'Schreiben Teil 1: Ein Formular', sub: 'Helfen Sie Ihrem Freund beim Anmeldeformular. Die Informationen stehen im Text.',
  ex: [
    txt('Situation', 'Ihr Freund Daniel Moreno möchte einen Deutschkurs machen. Er kann noch nicht gut Deutsch, und Sie helfen ihm beim Formular. Daniel ist 29 Jahre alt und kommt aus Spanien. Er wohnt in der Lindenstraße 8 in 80331 München. Er möchte am Abend lernen, weil er tagsüber arbeitet. Er bezahlt bar.'),
    gap('Familienname: ___', 'Moreno'),
    gap('Alter: ___ Jahre', '29'),
    gap('Herkunftsland: ___', 'Spanien'),
    gap('Postleitzahl: ___ München', '80331'),
    mc('Kurszeit:', ['abends', 'vormittags', 'am Wochenende'], 0),
    mc('Zahlungsart:', ['bar', 'Überweisung', 'Kreditkarte'], 0)
  ] },

'x-a2-hoeren': { level: 'A2', kind: 'exam', time: 20, title: 'Hören: Ansagen und Gespräche', sub: 'Sie hören Ansagen, eine Nachricht und ein Gespräch. Sie hören jeden Text zweimal.',
  ex: [
    aud('Text 1', [['Ansage', 'Liebe Kundinnen und Kunden, unser Supermarkt schließt heute schon um achtzehn Uhr, wegen einer Betriebsversammlung. Morgen sind wir wieder wie gewohnt von acht bis einundzwanzig Uhr für Sie da.']]),
    mc('Warum schließt der Supermarkt heute früher?', ['wegen einer Versammlung', 'weil Feiertag ist', 'wegen einer Reparatur'], 0),
    mc('Bis wann ist der Supermarkt morgen geöffnet?', ['bis 21 Uhr', 'bis 18 Uhr', 'bis 20 Uhr'], 0),
    aud('Text 2', [['Markus', 'Hallo Sabine, hier ist Markus. Ich habe deine Nachricht bekommen. Kino am Freitag passt mir leider nicht, ich muss lange arbeiten. Wie wäre es mit Samstag? Der Film läuft um acht. Ruf mich einfach an!']]),
    mc('Warum kann Markus am Freitag nicht?', ['Er muss arbeiten.', 'Er ist krank.', 'Er hat kein Geld.'], 0),
    mc('Was schlägt Markus vor?', ['Samstag um 20 Uhr', 'Freitag um 20 Uhr', 'Samstag um 18 Uhr'], 0),
    aud('Gespräch', [['Frau', 'Entschuldigung, wie komme ich zum Rathaus?'], ['Mann', 'Gehen Sie hier geradeaus bis zur Ampel und dann links. Nach etwa zweihundert Metern sehen Sie das Rathaus auf der rechten Seite.'], ['Frau', 'Kann ich auch mit dem Bus fahren?'], ['Mann', 'Ja, mit der Linie zweiundfünfzig, zwei Haltestellen. Aber zu Fuß sind es nur zehn Minuten.']]),
    mc('Wo muss die Frau nach links gehen?', ['an der Ampel', 'an der Haltestelle', 'am Rathaus'], 0),
    mc('Wie lange braucht man zu Fuß?', ['zehn Minuten', 'zwei Minuten', 'zwanzig Minuten'], 0)
  ] },

'x-b1-lesen1': { level: 'B1', kind: 'exam', time: 15, title: 'Leseverstehen: Überschriften zuordnen', sub: 'Lesen Sie die Überschriften und die Texte. Welche Überschrift passt zu welchem Text? Drei Überschriften bleiben übrig.',
  ex: [
    txt('Überschriften', `<b>a</b> Neue Radwege sollen sicherer werden
<b>b</b> Weniger Plastik im Supermarkt
<b>c</b> Stadtbibliothek länger geöffnet
<b>d</b> Konzert fällt wegen Regen aus
<b>e</b> Mehr Kinder lernen schwimmen
<b>f</b> Mieten steigen weiter
<b>g</b> Betriebe suchen dringend Auszubildende
<b>h</b> Neues Café für Studierende`),
    txt('Texte', `<b>1</b> Ab Januar können Leserinnen und Leser auch abends bis 21 Uhr und samstags bis 18 Uhr Bücher und Filme ausleihen. Möglich wird das durch zwei neue Stellen.

<b>2</b> Viele Handwerksbetriebe in der Region finden keine jungen Leute mehr. Besonders Bäckereien und Elektrobetriebe haben für September noch freie Plätze.

<b>3</b> Die Kette „FrischMarkt“ verkauft Obst und Gemüse ab sofort ohne Verpackung. Kunden können eigene Netze und Dosen mitbringen.

<b>4</b> Nach einem Projekt an zwölf Grundschulen können jetzt deutlich mehr Kinder sicher schwimmen als noch vor zwei Jahren.

<b>5</b> Die Stadt baut bis zum Sommer an drei großen Straßen breite Fahrradspuren, die durch kleine Mauern von den Autos getrennt sind.`),
    mc('Text 1', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 2),
    mc('Text 2', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 6),
    mc('Text 3', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 1),
    mc('Text 4', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 4),
    mc('Text 5', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 0)
  ] },

'x-b1-hoeren': { level: 'B1', kind: 'exam', time: 20, title: 'Hörverstehen: Nachrichten und Interview', sub: 'Richtig oder falsch? Im Training hören Sie jeden Text zweimal.',
  ex: [
    aud('Teil 1: Nachricht', [['Sprecher', 'München. Ab Montag fahren die U-Bahnen am Wochenende auch nachts. Die Stadtwerke wollen damit vor allem jungen Leuten helfen, sicher nach Hause zu kommen. Der Test dauert zunächst ein Jahr.']]),
    mc('Die U-Bahnen fahren ab Montag jeden Tag die ganze Nacht.', ['richtig', 'falsch'], 1),
    mc('Das Angebot ist zuerst ein Test für ein Jahr.', ['richtig', 'falsch'], 0),
    aud('Teil 2: Interview', [
      ['Moderatorin', 'Frau Petrović, Sie haben vor drei Jahren ein Repair-Café gegründet. Was passiert da?'],
      ['Frau Petrović', 'Einmal im Monat treffen wir uns im Nachbarschaftszentrum. Die Leute bringen kaputte Sachen mit, zum Beispiel Toaster, Lampen oder Fahrräder, und wir reparieren sie zusammen.'],
      ['Moderatorin', 'Kostet das etwas?'],
      ['Frau Petrović', 'Nein, die Reparatur ist kostenlos. Ersatzteile müssen die Leute aber selbst bezahlen. Und viele geben eine kleine Spende für Kaffee und Kuchen.'],
      ['Moderatorin', 'Wer hilft bei Ihnen mit?'],
      ['Frau Petrović', 'Das sind alles Freiwillige: Rentner, Studentinnen, ein Elektriker aus der Nachbarschaft. Neue Helfer sind immer willkommen, man muss kein Profi sein.'],
      ['Moderatorin', 'Und warum machen Sie das?'],
      ['Frau Petrović', 'Ich finde es schade, wenn Dinge weggeworfen werden, die man noch retten kann. Außerdem lernen sich die Nachbarn kennen.']
    ]),
    mc('Das Repair-Café findet jede Woche statt.', ['richtig', 'falsch'], 1),
    mc('Die Reparatur selbst kostet nichts.', ['richtig', 'falsch'], 0),
    mc('Ersatzteile sind kostenlos.', ['richtig', 'falsch'], 1),
    mc('Nur Profis dürfen mithelfen.', ['richtig', 'falsch'], 1),
    mc('Für Frau Petrović ist auch der Kontakt zwischen Nachbarn wichtig.', ['richtig', 'falsch'], 0)
  ] },

'x-tb2-lesen1': { level: 'B2', kind: 'exam', time: 20, title: 'Leseverstehen 1: Globalverstehen', sub: 'Lesen Sie die Überschriften und die fünf Texte. Welche Überschrift passt? Drei Überschriften bleiben übrig.',
  ex: [
    txt('Überschriften', `<b>a</b> Vier-Tage-Woche: Unternehmen ziehen Bilanz
<b>b</b> Wenn die Software die Bewerbung liest
<b>c</b> Lärm im Großraumbüro macht krank
<b>d</b> Lange Arbeitswege kosten Lebensqualität
<b>e</b> Weiterbildung zahlt sich aus
<b>f</b> Zu wenig Fachkräfte in der Pflege
<b>g</b> Homeoffice spart Energie — aber nicht immer
<b>h</b> Beschäftigte wünschen sich mehr Rückmeldung`),
    txt('Texte', `<b>1</b> Eine Befragung unter Beschäftigten zeigt: Wer regelmäßig an Kursen teilnimmt, verdient im Durchschnitt mehr und verliert seltener unfreiwillig seinen Arbeitsplatz. Besonders gefragt sind digitale Kompetenzen.

<b>2</b> Immer mehr große Firmen lassen Lebensläufe zuerst von einem Programm sortieren. Fachleute raten, wichtige Begriffe aus der Stellenanzeige zu übernehmen — sonst landet die Bewerbung womöglich nie bei einem Menschen.

<b>3</b> Wer zu Hause arbeitet, spart den Weg ins Büro. Doch im Winter steigt der Heizbedarf in vielen Wohnungen, während die Büros trotzdem beheizt werden. Unter dem Strich fällt die Bilanz deshalb nicht immer positiv aus.

<b>4</b> In offenen Büros mit vielen Arbeitsplätzen klagen Beschäftigte häufiger über Kopfschmerzen und Konzentrationsprobleme. Empfohlen werden Rückzugsräume und klare Regeln für Telefonate.

<b>5</b> Wer täglich mehr als eine Stunde pro Strecke unterwegs ist, ist mit seinem Leben im Schnitt unzufriedener. Viele würden für einen kürzeren Weg sogar auf einen Teil ihres Gehalts verzichten.`),
    mc('Text 1', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 4),
    mc('Text 2', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 1),
    mc('Text 3', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 6),
    mc('Text 4', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 2),
    mc('Text 5', ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 3)
  ] }
});

Object.assign(SCENES, {
'sx-a1': { level: 'A1', cat: 'pruefung', title: 'Sprechen A1: Vorstellen, Fragen, Bitten', place: 'Prüfungsformat A1: Sprechen, Teil 1–3', setting: 'Gruppenprüfung: Sie stellen sich vor, fragen zu einem Thema und bitten um etwas.',
  you: 'Teilnehmer(in)', them: 'Prüferin und Partnerin',
  useful: ['Ich heiße … Ich komme aus … Ich wohne in …', 'Was isst du zum Frühstück?', 'Können Sie bitte …?', 'Haben Sie bitte …?'],
  turns: [
    { say: 'Bitte stellen Sie sich vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.', task: 'Introduce yourself with at least five pieces of information.', need: [['Name', 'heiße|heisse|name ist|ich bin'], ['Land', 'komme aus'], ['Wohnort', 'wohne']], model: 'Ich heiße Ravi. Ich bin 30 Jahre alt und komme aus Indien. Ich wohne in München. Ich spreche Tamil, Englisch und Deutsch. Ich bin Ingenieur, und mein Hobby ist Kochen.' },
    { say: 'Thema: Essen und Trinken. Ihre Karte: „Frühstück“. Fragen Sie Ihre Partnerin.', task: 'Ask a question with the word "Frühstück".', need: [['Frage', 'was |wann |wo |isst du|trinkst du|gibt es'], ['Frühstück', 'frühstück|fruehstueck']], model: 'Was isst du zum Frühstück?' },
    { say: 'Ich esse meistens Brot mit Käse. Und du? Was trinkst du morgens?', task: 'Answer: what do you drink in the morning?', need: [['trinke', 'trinke'], ['Getränk', 'kaffee|tee|saft|wasser|milch']], model: 'Ich trinke morgens Tee mit Milch.' },
    { say: 'Ihre Karte zeigt ein Fenster. Bitten Sie Ihre Partnerin um etwas.', task: 'Ask politely to open the window.', need: [['Bitte', 'bitte|können sie|koennen sie|kannst du'], ['Fenster', 'fenster'], ['öffnen/schließen', 'öffnen|oeffnen|schließen|schliessen|zumachen|aufmachen']], model: 'Können Sie bitte das Fenster öffnen?' },
    { say: 'Ja, natürlich. Und jetzt Ihre Karte: ein Kugelschreiber.', task: 'Ask to borrow a pen.', need: [['Bitte', 'bitte|kann ich|können sie|koennen sie|haben sie'], ['Kuli', 'kugelschreiber|kuli|stift']], model: 'Haben Sie bitte einen Kugelschreiber für mich?' }
  ] },
'sx-tb2-praes': { level: 'B2', cat: 'pruefung', title: 'telc B2 Sprechen 1: Präsentation', place: 'Prüfungsformat telc Deutsch B2: Mündlicher Ausdruck, Teil 1', setting: 'Sie präsentieren ein Thema: „Sollten alle Beschäftigten einen Tag pro Woche im Homeoffice arbeiten?“ Danach stellt Ihr Partner eine Frage.',
  you: 'Teilnehmer(in)', them: 'Partner / Prüferin',
  useful: ['Ich möchte heute über … sprechen.', 'Zuerst …, dann …, zum Schluss …', 'In meinem Heimatland …, während …', 'Vielen Dank für Ihre Aufmerksamkeit.'],
  turns: [
    { say: 'Bitte beginnen Sie mit Ihrer Präsentation.', task: 'Introduce your topic and the structure of your talk.', need: [['Thema', 'möchte|moechte|thema|spreche über|spreche ueber'], ['Struktur', 'zuerst|erstens|dann|danach|zum schluss']], model: 'Ich möchte heute über das Homeoffice sprechen. Zuerst beschreibe ich die Situation, dann nenne ich Vor- und Nachteile, und zum Schluss sage ich meine Meinung.' },
    { say: 'Wie ist die Situation in Ihrem Heimatland?', task: 'Compare your home country with Germany.', need: [['Heimat', 'heimatland|in indien|bei uns|in meinem land'], ['Vergleich', 'während|waehrend|im gegensatz|anders|dagegen']], model: 'In meinem Heimatland arbeiten viele noch im Büro, während Homeoffice in Deutschland sehr verbreitet ist.' },
    { say: 'Welche Vor- und Nachteile sehen Sie?', task: 'Give one advantage and one disadvantage.', need: [['Vorteil', 'vorteil|spart|positiv'], ['Nachteil', 'nachteil|allerdings|negativ|aber']], model: 'Ein Vorteil ist, dass man Zeit spart. Ein Nachteil ist allerdings, dass man die Kollegen seltener sieht.' },
    { say: 'Und Ihre Meinung?', task: 'Give your opinion with a reason, then close your talk.', need: [['Meinung', 'meiner meinung|ich finde|ich bin der meinung|meines erachtens'], ['Schluss', 'zum schluss|abschließend|abschliessend|vielen dank']], model: 'Meiner Meinung nach ist ein Tag pro Woche ideal, weil man flexibel bleibt. Vielen Dank für Ihre Aufmerksamkeit.' },
    { say: 'Danke. Eine Frage noch: Funktioniert das in jedem Beruf?', task: 'Answer the follow-up question with an example.', need: [['nicht', 'nicht|kaum|nein'], ['Beispiel', 'zum beispiel|beispielsweise|etwa']], model: 'Nein, nicht in jedem Beruf. Zum Beispiel muss eine Pflegekraft im Krankenhaus vor Ort sein.', tip: 'In the exam you speak for about three to four minutes. Practise with a timer: introduction, home country, pros and cons, opinion.' }
  ] },
'sx-tb2-disk': { level: 'B2', cat: 'pruefung', title: 'telc B2 Sprechen 2: Diskussion', place: 'Prüfungsformat telc Deutsch B2: Mündlicher Ausdruck, Teil 2', setting: 'Sie diskutieren über einen kurzen Zeitungstext: „Sollen Kinder schon in der Grundschule programmieren lernen?“',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Ich finde die Idee …, weil …', 'Da haben Sie recht, aber …', 'Man könnte …', 'Einerseits …, andererseits …'],
  turns: [
    { say: 'Ich habe gelesen, dass Kinder schon in der Grundschule programmieren lernen sollen. Was halten Sie davon?', task: 'Give your opinion with a reason.', need: [['Meinung', 'finde|halte|meiner meinung|ich bin'], ['Grund', 'weil|denn|da ']], model: 'Ich finde die Idee gut, weil Kinder früh logisch denken lernen.' },
    { say: 'Aber die Kinder sitzen doch sowieso schon zu viel vor Bildschirmen.', task: 'Acknowledge the point, then disagree.', need: [['Zugeständnis', 'recht|stimmt|zwar|verstehe'], ['Gegenargument', 'aber|trotzdem|allerdings|jedoch']], model: 'Da haben Sie recht, aber man kann Programmieren auch ohne Bildschirm üben, zum Beispiel mit Spielen.' },
    { say: 'Und wer soll das unterrichten? Viele Lehrkräfte können das selbst nicht.', task: 'Suggest a solution.', need: [['Vorschlag', 'könnte|koennte|sollte|schlage'], ['Lösung', 'fortbildung|weiterbildung|schulung|experten|firmen|kurs']], model: 'Man könnte die Lehrkräfte durch kurze Fortbildungen vorbereiten.' },
    { say: 'Hm, das kostet aber Geld.', task: 'Weigh it up with einerseits … andererseits.', need: [['einerseits', 'einerseits'], ['andererseits', 'andererseits']], model: 'Einerseits kostet das Geld, andererseits brauchen wir in Zukunft mehr IT-Fachkräfte.' },
    { say: 'Fassen wir zusammen?', task: 'Sum up where you agree.', need: [['Zusammenfassung', 'zusammenfassend|also|wir sind uns einig|wir haben'], ['Einigung', 'einig|beide|sinnvoll']], model: 'Also: Wir sind uns einig, dass es sinnvoll ist, aber nur mit guten Fortbildungen für die Lehrkräfte.' }
  ] }
});

/* The five exam sections of the telc training area. id stays stable (scores and milestones use it). */
(function () {
  const byLevel = lv => EXAMS.find(e => e.level === lv && !e.id);
  const A2 = byLevel('A2'), B1 = byLevel('B1'), DTB = byLevel('B2');
  const TELC = 'https://www.telc.net/lehrmaterialien/downloadbereich/';
  const A1 = { level: 'A1', title: 'telc Deutsch A1 · Start Deutsch 1', sub: 'Die A1-Prüfung von telc und Goethe-Institut (Start Deutsch 1).',
    parts: ['x-a1-hoeren', 'x-a1-lesen', 'x-a1-formular'],
    write: { id: 'xa1', title: 'Schreiben Teil 2: Eine kurze Nachricht', min: 30, time: 15,
      situation: 'Sie können morgen nicht zum Deutschkurs kommen.',
      p: 'Schreiben Sie Ihrer Kursleiterin, Frau Weber, eine kurze E-Mail (ca. 30 Wörter).',
      points: ['Warum kommen Sie nicht?', 'Wann kommen Sie wieder?', 'Bitten Sie um die Hausaufgaben.', 'Anrede (Liebe Frau Weber,) und Gruß'] },
    speak: 'sx-a1' };
  const TB2 = { level: 'B2', title: 'telc Deutsch B2', sub: 'Die allgemeine B2-Prüfung von telc: Leseverstehen, Sprachbausteine, Hörverstehen, Schriftlicher Ausdruck, Mündlicher Ausdruck.',
    parts: ['x-tb2-lesen1', 'x-b2-lesen2', 'x-b2-lesen1', 'x-b2-sprach', 'x-b2-sprach2', 'x-b2-hoeren'],
    write: { id: 'xtb2', title: 'Schriftlicher Ausdruck: Formeller Brief', min: 150, time: 30,
      situation: 'Sie haben in einer Zeitung eine Anzeige für einen Wochenendkurs „Präsentieren auf Deutsch“ gelesen. Sie interessieren sich dafür, haben aber noch Fragen.',
      p: 'Schreiben Sie einen formellen Brief an die Sprachschule (ca. 150 Wörter). Gehen Sie auf mindestens drei der Punkte ein. Achten Sie auf Anrede, Gruß und eine logische Reihenfolge.',
      points: ['Grund für Ihr Interesse', 'Ihre Deutschkenntnisse und Ihr Beruf', 'Kursinhalte und Gruppengröße', 'Kosten und Ermäßigungen', 'Zertifikat am Ende des Kurses'] },
    speak: 'sx-tb2-praes' };

  Object.assign(A1, { id: 'A1', tab: 'A1', mock: 'mock-a1-1', speaks: ['sx-a1'],
    format: [['Hören', 'kurze Gespräche, Telefonnachrichten, Durchsagen', 'ca. 20 Min.'], ['Lesen', 'kurze Texte, Anzeigen, Schilder und Aushänge', 'zusammen mit Schreiben'], ['Schreiben', 'ein Formular ausfüllen, eine kurze Nachricht schreiben', 'Lesen + Schreiben: ca. 45 Min. (telc)'], ['Sprechen', 'Gruppenprüfung: sich vorstellen, Informationen erfragen und geben, Bitten formulieren', 'ca. 15 Min.']],
    pass: 'Bestanden ab 60 % der Punkte.',
    official: [{ t: 'Goethe-Institut: Start Deutsch 1, Übungssatz 01 (PDF)', u: 'https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf' }, { t: 'telc Downloadbereich: Übungstests mit Audio', u: TELC }],
    sheet: [['Hören', 15], ['Lesen', 15], ['Schreiben Teil 1: Formular', 5]] });
  Object.assign(A2, { id: 'A2', tab: 'A2', title: 'telc Deutsch A2 · Start Deutsch 2', mock: 'mock-a2-1', speaks: ['sx-a2'],
    format: [['Lesen und Schreiben', 'Zeitungstexte, Wegweiser, Anzeigen; eine kurze Mitteilung schreiben', 'ca. 50 Min.'], ['Hören', 'Ansagen, Telefonnachrichten, Gespräche', 'ca. 20 Min.'], ['Sprechen', 'Paarprüfung: über sich sprechen, gemeinsam etwas planen', 'ca. 15 Min.']],
    pass: 'Bestanden ab 60 % der Punkte.',
    official: [{ t: 'telc Downloadbereich: Übungstests mit Audio', u: TELC }],
    sheet: [['Lesen', 10], ['Hören', 10], ['Schreiben (geschätzt, 0–10)', 10]] });
  A2.parts = A2.parts.concat(['x-a2-hoeren']);
  Object.assign(B1, { id: 'B1', tab: 'B1', title: 'telc Deutsch B1 · Zertifikat Deutsch', mock: 'mock-b1-1', speaks: ['sx-b1', 'sc42'],
    format: [['Leseverstehen', '3 Teile: Globalverstehen, Detailverstehen, Selektives Verstehen', 'mit Sprachbausteinen 90 Min.'], ['Sprachbausteine', '2 Teile: Grammatik und Wortschatz in Briefen', ''], ['Hörverstehen', '3 Teile: global, detailliert, selektiv', 'ca. 30 Min.'], ['Schriftlicher Ausdruck', 'ein Brief oder eine E-Mail', '30 Min.'], ['Mündlicher Ausdruck', 'Paarprüfung: Kontaktaufnahme, Gespräch über ein Thema, gemeinsam etwas planen', 'ca. 15 Min.']],
    pass: 'Bestanden mit mindestens 135 von 225 Punkten in der schriftlichen und 45 von 75 Punkten in der mündlichen Prüfung (je 60 %).',
    official: [{ t: 'telc Downloadbereich: Übungstest Zertifikat Deutsch', u: TELC }, { t: 'Goethe-Institut: Übungsmaterialien B1', u: 'https://www.goethe.de/de/spr/prf/ueb/pb1.html' }],
    sheet: [['Leseverstehen 1', 5, 25], ['Leseverstehen 2', 5, 25], ['Leseverstehen 3', 10, 25], ['Sprachbausteine 1', 10, 15], ['Sprachbausteine 2', 10, 15], ['Hörverstehen 1', 5, 25], ['Hörverstehen 2', 10, 25], ['Hörverstehen 3', 5, 25], ['Schriftlicher Ausdruck (geschätzt)', 45, 45]] });
  B1.parts = ['x-b1-lesen1'].concat(B1.parts, ['x-b1-hoeren']);
  Object.assign(TB2, { id: 'TB2', tab: 'B2', mock: 'mock-tb2-1', speaks: ['sx-tb2-praes', 'sx-tb2-disk', 'sx-b2'],
    format: [['Leseverstehen', '3 Teile: Globalverstehen (5 Zuordnungen), Detailverstehen (5 Multiple Choice), Selektives Verstehen (10 Zuordnungen)', 'mit Sprachbausteinen 90 Min.'], ['Sprachbausteine', '2 Teile: 10 Multiple Choice (Grammatik), 10 Zuordnungen (Wortschatz)', ''], ['Hörverstehen', '3 Teile: global, detailliert, selektiv', 'ca. 20 Min.'], ['Schriftlicher Ausdruck', 'ein formeller Brief', '30 Min.'], ['Mündlicher Ausdruck', 'Paarprüfung: Präsentation, Diskussion, Problemlösung', 'ca. 15 Min.']],
    pass: 'Bestanden ab 60 %. Die genaue Punkteverteilung steht im offiziellen Übungstest (Kapitel Punkte und Gewichtung).',
    official: [{ t: 'telc Deutsch B2: Übungstest 1 (PDF)', u: 'https://shop.telc.net/media/catalog/product/file/201904225023B00010201BiB.pdf' }, { t: 'telc Deutsch B2: Tipps zur Prüfungsvorbereitung (PDF)', u: 'https://shop.telc.net/media/catalog/product/file//5/0/5023t00010301bib.pdf' }, { t: 'telc Downloadbereich: Audio zu den Übungstests', u: TELC }],
    sheet: [['Leseverstehen 1', 5, 25], ['Leseverstehen 2', 5, 25], ['Leseverstehen 3', 10, 25], ['Sprachbausteine 1', 10, 15], ['Sprachbausteine 2', 10, 15], ['Hörverstehen 1', 5, 25], ['Hörverstehen 2', 10, 25], ['Hörverstehen 3', 5, 25], ['Schriftlicher Ausdruck (geschätzt)', 45, 45]] });
  Object.assign(DTB, { id: 'B2', tab: 'DTB B2', mock: 'mock-b2-1', speaks: ['sx-b2', 'sc13', 'sc14', 'sc16'],
    format: [['Lesen', 'Texte aus der Arbeitswelt', 'ca. 45 Min.'], ['Lesen und Schreiben', 'auf eine berufliche Nachricht reagieren', 'ca. 20 Min.'], ['Hören', 'Gespräche und Ansagen am Arbeitsplatz', 'ca. 20 Min.'], ['Hören und Schreiben', 'eine Notiz nach einer Nachricht', 'ca. 5 Min.'], ['Sprachbausteine und Schreiben', 'Lückentext und eine formelle E-Mail', 'ca. 35 Min.'], ['Sprechen', 'Paarprüfung ohne Vorbereitungszeit; die genauen Teile stehen im offiziellen Übungstest', 'ca. 16 Min.']],
    pass: 'Die genauen Bestehensregeln stehen im offiziellen Übungstest (Kapitel Punkte und Gewichtung).',
    official: [{ t: 'Deutsch-Test für den Beruf B2: Übungstest 1 (PDF)', u: 'https://shop.telc.net/media/catalog/product/file//1/0/1011431_20220708_5015-b00-010102_web.pdf' }, { t: 'telc Downloadbereich: Audio zu den Übungstests', u: TELC }],
    sheet: [['Lesen', 20], ['Hören', 20], ['Sprachbausteine', 10]] });
  EXAMS.length = 0;
  EXAMS.push(A1, A2, B1, TB2, DTB);
})();

/* Probeprüfungen: all reading, language and listening parts of a level in one timed run. */
(function () {
  const mock = (id, level, title, parts) => {
    const ex = []; let time = 0;
    parts.forEach((pid, k) => { const t = TESTS[pid]; if (!t) return; time += t.time || 0; ex.push(txt(`Teil ${k + 1}: ${t.title}`, t.sub || '')); t.ex.forEach(q => ex.push(q)); });
    TESTS[id] = { level: level, kind: 'mock', time: time, title: title, sub: 'Alle Hör-, Lese- und Sprachbausteinteile am Stück, mit Zeit wie in der Prüfung. Schreiben und Sprechen übst du danach separat.', ex: ex };
  };
  mock('mock-a1-1', 'A1', 'Probeprüfung A1', ['x-a1-hoeren', 'x-a1-lesen', 'x-a1-formular']);
  mock('mock-a2-1', 'A2', 'Probeprüfung A2', ['x-a2-lesen1', 'x-a2-lesen2', 'x-a2-hoeren']);
  mock('mock-b1-1', 'B1', 'Probeprüfung B1', ['x-b1-lesen1', 'x-b1-lesen', 'x-b1-sprach1', 'x-b1-sprach2', 'x-b1-hoeren']);
  mock('mock-tb2-1', 'B2', 'Probeprüfung telc Deutsch B2', ['x-tb2-lesen1', 'x-b2-lesen2', 'x-b2-lesen1', 'x-b2-sprach', 'x-b2-sprach2', 'x-b2-hoeren']);
  mock('mock-b2-1', 'B2', 'Probeprüfung DTB B2', ['x-b2-lesen1', 'x-b2-lesen2', 'x-b2-sprach', 'x-b2-sprach2', 'x-b2-hoeren']);
})();
