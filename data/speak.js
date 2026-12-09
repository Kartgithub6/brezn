/* Speaking scenes — original role-plays. Each turn: what your partner says, your task (English),
   the phrases the app listens for ([label, "alt|alt|…"]) and a model answer. */
window.SCENES = {
sc01: { level: 'A1', title: 'Im Café bestellen', place: 'Café am Viktualienmarkt', setting: 'Es ist Samstagmorgen. Du willst frühstücken.',
  you: 'Gast', them: 'Kellnerin',
  useful: ['Ich hätte gern … / Ich nehme …', 'mit Milch, ohne Zucker', 'Kann ich mit Karte zahlen?', '[[zum Mitnehmen|to take away]]'],
  turns: [
    { say: 'Grüß Gott! Was darf ich Ihnen bringen?', task: 'Order a coffee and a pretzel, politely.', need: [['Kaffee', 'kaffee|cappuccino|espresso|latte|tee'], ['Brezn', 'brez'], ['höflich', 'bitte|haette gern|hätte gern|moechte|möchte|nehme']], model: 'Ich hätte gern einen Kaffee und eine Brezn, bitte.' },
    { say: 'Gern. Mit Milch und Zucker?', task: 'Say: with milk, but without sugar.', need: [['mit Milch', 'mit milch'], ['ohne Zucker', 'ohne zucker|kein zucker|keinen zucker']], model: 'Mit Milch, aber ohne Zucker, bitte.' },
    { say: 'Möchten Sie hier trinken oder zum Mitnehmen?', task: 'Say you want to drink it here.', need: [['hier', 'hier']], model: 'Hier, bitte.', tip: '„Zum Mitnehmen“ = to take away.' },
    { say: 'Sonst noch etwas?', task: 'Say no, that is all, thank you.', need: [['nein / das ist alles', 'nein|nichts|alles|das wars'], ['danke', 'dank']], model: 'Nein, danke. Das ist alles.' },
    { say: 'Das macht dann fünf Euro vierzig.', task: 'Ask if you can pay by card.', need: [['Karte', 'karte'], ['zahlen', 'zahlen|bezahlen']], model: 'Kann ich mit Karte zahlen?' },
    { say: 'Ja, natürlich. Bitte schön!', task: 'Thank her and say goodbye.', need: [['danke', 'dank'], ['Abschied', 'tschuess|tschüss|servus|wiedersehen|schoenen tag|schönen tag|ciao|pfiat']], model: 'Danke schön! Auf Wiedersehen!' }
  ] },
sc02: { level: 'A1', title: 'Neu im Team', place: 'Erster Arbeitstag', setting: 'Eine Kollegin spricht dich in der Küche an.',
  you: 'Neuer Kollege / neue Kollegin', them: 'Lena',
  useful: ['Ich heiße … / Ich komme aus …', 'Ich bin Ingenieur(in) und arbeite an …', 'Ich wohne seit … in München.'],
  turns: [
    { say: 'Hallo! Du bist neu hier, oder? Wie heißt du?', task: 'Say hello and your name.', need: [['Name', 'ich heisse|ich heiße|mein name|ich bin']], model: 'Hallo! Ich heiße Ravi. Ja, ich bin neu.' },
    { say: 'Woher kommst du?', task: 'Say where you come from.', need: [['komme aus', 'komme aus|bin aus']], model: 'Ich komme aus Indien, aus Chennai.' },
    { say: 'Und was machst du hier im Team?', task: 'Say you are an engineer and what you work on.', need: [['Ingenieur(in)', 'ingenieur'], ['arbeite', 'arbeite']], model: 'Ich bin Ingenieur und arbeite an der Simulation von Energiesystemen.' },
    { say: 'Wie lange wohnst du schon in München?', task: 'Say you have lived in Munich for two years. Use „seit“.', need: [['seit', 'seit'], ['Jahre', 'jahr']], model: 'Ich wohne seit zwei Jahren in München.', tip: '„seit“ + Dativ, and the verb stays in the present: ich wohne seit …' },
    { say: 'Cool! Kommst du mit in die Kantine? Wir essen um zwölf.', task: 'Say yes, gladly, and ask where the canteen is.', need: [['ja / gern', 'gern|gerne|klar|ja'], ['wo?', 'wo']], model: 'Ja, gern! Wo ist die Kantine?' }
  ] },
sc03: { level: 'A1', title: 'Im Supermarkt fragen', place: 'Supermarkt in Schwabing', setting: 'Du findest nicht alles und fragst einen Verkäufer.',
  you: 'Kunde / Kundin', them: 'Verkäufer',
  useful: ['Ich suche … / Ich brauche … (+ Akkusativ)', 'Haben Sie auch …?', 'Wo finde ich …?'],
  turns: [
    { say: 'Guten Tag! Kann ich Ihnen helfen?', task: 'Say you are looking for milk.', need: [['suche / brauche', 'suche|brauche'], ['Milch', 'milch']], model: 'Ja, ich suche Milch.' },
    { say: 'Die Milch ist hinten links, im Kühlregal.', task: 'Ask if they also have oat milk (Hafermilch).', need: [['Haben Sie / gibt es', 'haben sie|gibt es'], ['Hafermilch', 'hafermilch']], model: 'Haben Sie auch Hafermilch?' },
    { say: 'Ja, direkt daneben. Brauchen Sie noch etwas?', task: 'Say you also need a loaf of bread and two apples.', need: [['Brot', 'brot'], ['zwei Äpfel', 'zwei aepfel|zwei äpfel|2 aepfel|2 äpfel']], model: 'Ja, ich brauche noch ein Brot und zwei Äpfel.', tip: 'der Apfel → die Äpfel (plural with umlaut).' },
    { say: 'Das Brot gibt es beim Bäcker, vorne am Eingang.', task: 'Thank him and say you are going there now.', need: [['danke', 'dank'], ['gehe', 'gehe']], model: 'Danke! Dann gehe ich jetzt zum Bäcker.' }
  ] },
sc04: { level: 'A1', title: 'Termin beim Arzt', place: 'Am Telefon', setting: 'Du bist krank und rufst in der Arztpraxis an.',
  you: 'Patient(in)', them: 'Praxis Dr. Huber',
  useful: ['Ich brauche einen Termin.', 'Ich habe Halsschmerzen / Fieber / Kopfschmerzen.', 'Um … kann ich leider nicht. Geht es auch um …?', '[[Auf Wiederhören|goodbye (on the phone)]]'],
  turns: [
    { say: 'Praxis Doktor Huber, guten Morgen. Was kann ich für Sie tun?', task: 'Say your name and that you need an appointment.', need: [['Name', 'mein name|hier ist|ich bin|heisse|heiße'], ['Termin', 'termin']], model: 'Guten Morgen, hier ist Ravi Kumar. Ich brauche bitte einen Termin.' },
    { say: 'Was fehlt Ihnen denn?', task: 'Say you have a sore throat and a fever.', need: [['Halsschmerzen', 'halsschmerzen|hals tut weh'], ['Fieber', 'fieber']], model: 'Ich habe Halsschmerzen und Fieber.' },
    { say: 'Können Sie heute um fünfzehn Uhr kommen?', task: 'Say 3 pm does not work because you work until 4. Ask about 5 pm.', need: [['geht nicht', 'geht nicht|kann nicht|passt nicht|leider nicht'], ['17 Uhr', '17|fuenf|fünf|siebzehn']], model: 'Um 15 Uhr kann ich leider nicht, ich arbeite bis 16 Uhr. Geht es auch um 17 Uhr?' },
    { say: 'Ja, siebzehn Uhr geht. Bringen Sie bitte Ihre Versichertenkarte mit.', task: 'Confirm, say thank you and goodbye.', need: [['okay', 'gut|okay|ok|in ordnung|alles klar|mache ich'], ['danke', 'dank'], ['Abschied', 'wiederhoeren|wiederhören|tschuess|tschüss|wiedersehen']], model: 'Gut, mache ich. Vielen Dank und auf Wiederhören!', tip: 'On the phone you say „Auf Wiederhören“ (hören = hear), not „Auf Wiedersehen“.' }
  ] },
sc05: { level: 'A2', title: 'Am Fahrkartenschalter', place: 'München Hauptbahnhof', setting: 'Du willst morgen nach Nürnberg fahren.',
  you: 'Reisende(r)', them: 'Mitarbeiterin',
  useful: ['einfach / hin und zurück', 'Wie lange dauert die Fahrt?', 'Muss ich umsteigen?', 'Das ist mir zu teuer.'],
  turns: [
    { say: 'Hallo, wohin möchten Sie fahren?', task: 'Say you want to go to Nuremberg tomorrow morning.', need: [['Nürnberg', 'nuernberg|nürnberg'], ['morgen', 'morgen']], model: 'Ich möchte morgen früh nach Nürnberg fahren.' },
    { say: 'Einfach oder hin und zurück?', task: 'Say return, because you come back in the evening.', need: [['hin und zurück', 'hin und zurueck|hin und zurück|zurueck|zurück'], ['Abend', 'abend']], model: 'Hin und zurück, bitte. Ich komme am Abend zurück.' },
    { say: 'Es gibt einen ICE um sieben Uhr achtundzwanzig. Er fährt direkt.', task: 'Ask how long the trip takes.', need: [['wie lange / dauert', 'wie lange|dauert']], model: 'Wie lange dauert die Fahrt?' },
    { say: 'Etwa eine Stunde und zehn Minuten. Haben Sie eine BahnCard?', task: 'Say no, but you have the Deutschlandticket. Ask if it is valid on the ICE.', need: [['nein', 'nein'], ['gilt', 'gilt|gueltig|gültig']], model: 'Nein, aber ich habe das Deutschlandticket. Gilt das auch im ICE?' },
    { say: 'Nein, leider nicht. Das Ticket für den ICE kostet vierundsiebzig Euro.', task: 'Say that is too expensive and ask about a cheaper regional train.', need: [['zu teuer', 'zu teuer'], ['Regionalzug / günstiger', 'regional|billiger|guenstiger|günstiger']], model: 'Das ist mir zu teuer. Gibt es auch einen günstigeren Regionalzug?', tip: 'Correct: the Deutschlandticket is valid only on regional trains, buses and the U-/S-Bahn — not on ICE or IC.' }
  ] },
sc06: { level: 'A2', title: 'Wie war dein Wochenende?', place: 'Montagmorgen im Büro', setting: 'Ein Kollege fragt nach deinem Wochenende. Erzähl im Perfekt.',
  you: 'Du', them: 'Tobias',
  useful: ['Ich bin … gefahren / gegangen / gewandert.', 'Ich habe … gemacht / geschlafen.', 'Ich habe mich gut erholt.'],
  turns: [
    { say: 'Morgen! Wie war dein Wochenende?', task: 'Say it was great.', need: [['war', 'war'], ['gut / super', 'gut|super|schoen|schön|toll|klasse']], model: 'Super, danke! Es war richtig schön.' },
    { say: 'Was hast du gemacht?', task: 'Say you went to the mountains on Saturday. (fahren → sein!)', need: [['Samstag', 'samstag'], ['bin / sind', 'bin|sind'], ['Berge', 'berg']], model: 'Am Samstag bin ich in die Berge gefahren.' },
    { say: 'Echt? Wohin genau?', task: 'Say where (e.g. Garmisch) and that you hiked for four hours.', need: [['Ort', 'garmisch|tegernsee|zugspitze|alpen|nach|in die'], ['gewandert', 'gewandert']], model: 'Nach Garmisch. Wir sind vier Stunden gewandert.' },
    { say: 'Und am Sonntag?', task: 'Say you stayed at home and slept a lot.', need: [['geblieben', 'geblieben'], ['geschlafen', 'geschlafen']], model: 'Am Sonntag bin ich zu Hause geblieben und habe viel geschlafen.', tip: 'bleiben → ist geblieben; schlafen → hat geschlafen.' },
    { say: 'Hast du dich gut erholt?', task: 'Say yes, you recovered well. (sich erholen)', need: [['habe mich', 'habe mich|hab mich'], ['erholt', 'erholt']], model: 'Ja, ich habe mich gut erholt.' }
  ] },
sc07: { level: 'A2', title: 'Das neue Büro einrichten', place: 'Dein neuer Arbeitsplatz', setting: 'Die Teamleiterin zeigt dir dein Büro. Wo ist was, und wohin kommt was?',
  you: 'Du', them: 'Teamleiterin',
  useful: ['Wo ist …? (Dativ)', 'Ich stelle / lege / hänge … auf den / unter den / an den … (Akkusativ)'],
  turns: [
    { say: 'Willkommen! Dein Schreibtisch steht am Fenster.', task: 'Ask where the printer is.', need: [['wo', 'wo'], ['Drucker', 'drucker']], model: 'Danke! Wo ist der Drucker?' },
    { say: 'Der Drucker steht im Flur, neben der Küche. Wohin stellst du deinen Monitor?', task: 'Say you put the monitor on the desk.', need: [['stelle', 'stelle|stell'], ['auf den Schreibtisch', 'auf den schreibtisch|auf den tisch']], model: 'Ich stelle den Monitor auf den Schreibtisch.', tip: 'Wohin? → Akkusativ: auf den Schreibtisch.' },
    { say: 'Gut. Und die Kabel?', task: 'Say you lay the cables under the desk.', need: [['unter den', 'unter den'], ['Tisch', 'tisch']], model: 'Die Kabel lege ich unter den Tisch.' },
    { say: 'Wohin hängst du deine Jacke?', task: 'Say you hang it on the hook behind the door.', need: [['hänge', 'haenge|hänge|haeng|häng'], ['Haken', 'haken'], ['Tür', 'tuer|tür']], model: 'Ich hänge sie an den Haken hinter der Tür.' },
    { say: 'Perfekt. Brauchst du noch etwas?', task: 'Say you still need a key for the office.', need: [['brauche', 'brauche'], ['Schlüssel', 'schluessel|schlüssel']], model: 'Ja, ich brauche noch einen Schlüssel für das Büro.' }
  ] },
sc08: { level: 'A2', title: 'Zwei Wohnungen vergleichen', place: 'Telefonat mit einer Freundin', setting: 'Du hast zwei Wohnungen besichtigt und kannst dich nicht entscheiden.',
  you: 'Du', them: 'Mia',
  useful: ['größer / kleiner / günstiger / näher als …', 'eine moderne Küche, ein helles Zimmer', 'Ich nehme …, weil …'],
  turns: [
    { say: 'Du hast zwei Wohnungen gesehen, oder? Wie sind sie?', task: 'Say the first one is bigger, but the second one is cheaper.', need: [['größer', 'groesser|größer'], ['günstiger / billiger', 'billiger|guenstiger|günstiger'], ['aber', 'aber']], model: 'Die erste Wohnung ist größer, aber die zweite ist günstiger.' },
    { say: 'Und wo liegen sie?', task: 'Say the second one is closer to your work.', need: [['näher', 'naeher|näher'], ['Arbeit', 'arbeit|buero|büro|firma']], model: 'Die zweite liegt näher an meiner Arbeit.' },
    { say: 'Wie sind die Küchen?', task: 'Say the first has a modern kitchen, the second an old, small kitchen.', need: [['moderne Küche', 'moderne kueche|moderne küche'], ['alte / kleine Küche', 'alte|kleine']], model: 'Die erste hat eine moderne Küche, die zweite eine alte, kleine Küche.', tip: 'After eine: eine modern<b>e</b> Küche (Akkusativ feminin, -e).' },
    { say: 'Hmm. Und welche nimmst du?', task: 'Say you take the second one because it is cheaper. Use „weil“.', need: [['zweite', 'zweite'], ['weil', 'weil']], model: 'Ich nehme die zweite, weil sie günstiger ist und ich mit dem Rad zur Arbeit fahren kann.' }
  ] },
sc09: { level: 'A2', title: 'Kurzes Vorstellungsgespräch', place: 'Personalabteilung', setting: 'Ein erstes Gespräch für eine Stelle als Ingenieur(in).',
  you: 'Bewerber(in)', them: 'Frau Berger',
  useful: ['Ich habe … studiert.', 'Ich möchte bei Ihnen arbeiten, weil …', 'Ich habe … Jahre Erfahrung mit …', 'Wann könnte ich anfangen?'],
  turns: [
    { say: 'Guten Tag und herzlich willkommen. Erzählen Sie kurz etwas über sich.', task: 'Say who you are and what you studied.', need: [['Name', 'heisse|heiße|bin|mein name'], ['studiert', 'studiert|studium']], model: 'Mein Name ist Ravi Kumar. Ich habe an der TU München Energietechnik studiert.' },
    { say: 'Warum möchten Sie bei uns arbeiten?', task: 'Give a reason with „weil“.', need: [['weil', 'weil'], ['Grund', 'energie|firma|projekt|unternehmen|team|technik|produkt']], model: 'Ich möchte bei Ihnen arbeiten, weil Ihre Firma an erneuerbaren Energien arbeitet.', tip: 'weil → verb at the end: …, weil Ihre Firma … arbeitet.' },
    { say: 'Welche Erfahrung haben Sie?', task: 'Say you have two years of experience with simulation.', need: [['Erfahrung', 'erfahrung'], ['mit', 'mit'], ['Jahre', 'jahr']], model: 'Ich habe zwei Jahre Erfahrung mit Simulation und Datenanalyse.' },
    { say: 'Wie gut ist Ihr Deutsch?', task: 'Say you learn every day and take the B2 exam in February.', need: [['lerne', 'lerne'], ['Prüfung', 'pruefung|prüfung|b2'], ['Februar', 'februar']], model: 'Ich lerne jeden Tag Deutsch und mache im Februar die B2-Prüfung.' },
    { say: 'Haben Sie noch Fragen an uns?', task: 'Ask when you could start.', need: [['wann', 'wann'], ['anfangen', 'anfangen|beginnen|starten']], model: 'Ja: Wann könnte ich anfangen?' }
  ] },
sc10: { level: 'A2', title: 'Die Heizung ist kaputt', place: 'Anruf beim Hausmeister', setting: 'Es ist Dezember und in deiner Wohnung ist es kalt.',
  you: 'Mieter(in)', them: 'Herr Maier',
  useful: ['… ist kaputt / funktioniert nicht.', 'seit gestern / seit zwei Tagen', 'Können Sie nach 17 Uhr kommen?'],
  turns: [
    { say: 'Maier, Hausverwaltung, grüß Gott.', task: 'Say who you are and that the heating in your flat is broken.', need: [['Heizung', 'heizung'], ['kaputt', 'kaputt|funktioniert nicht|geht nicht']], model: 'Grüß Gott, hier ist Kumar aus Wohnung zwölf. Meine Heizung ist kaputt.' },
    { say: 'Seit wann ist das so?', task: 'Say: since yesterday evening.', need: [['seit', 'seit'], ['gestern', 'gestern']], model: 'Seit gestern Abend.' },
    { say: 'Ist es in allen Zimmern kalt?', task: 'Say only in the living room; the bathroom is warm.', need: [['Wohnzimmer', 'wohnzimmer'], ['Bad', 'bad']], model: 'Nein, nur im Wohnzimmer. Im Bad ist es warm.' },
    { say: 'Ich kann morgen um neun kommen. Sind Sie da?', task: 'Say you work in the morning; ask if he can come after 5 pm.', need: [['arbeite', 'arbeite'], ['nach 17 Uhr', 'nach 17|nach fuenf|nach fünf|siebzehn|17 uhr|abend']], model: 'Morgens arbeite ich leider. Können Sie nach 17 Uhr kommen?' },
    { say: 'Gut, dann morgen um halb sechs.', task: 'Confirm and thank him.', need: [['passt', 'passt|gut|okay|ok|in ordnung|alles klar'], ['danke', 'dank']], model: 'Das passt. Vielen Dank!' }
  ] },
sc11: { level: 'B1', title: 'Störung im Projekt-Meeting', place: 'Wöchentliches Team-Meeting', setting: 'Gestern ist eine Anlage ausgefallen. Du berichtest — im Präteritum.',
  you: 'Ingenieur(in)', them: 'Projektleiterin',
  useful: ['Um … Uhr fiel … aus.', 'Wir prüften … und fanden …', 'Eine Sicherung war rausgeflogen.', 'Nachdem wir … ausgetauscht hatten, …'],
  turns: [
    { say: 'Gestern ist die Anlage ausgefallen. Was ist passiert?', task: 'Say the inverter failed at 2 pm. Use the Präteritum (fiel … aus).', need: [['Wechselrichter', 'wechselrichter'], ['14 Uhr', '14|vierzehn|zwei uhr'], ['Präteritum', 'fiel|stoppte|hoerte|hörte|ging|lief|war']], model: 'Um 14 Uhr fiel der Wechselrichter aus.' },
    { say: 'Und wie habt ihr reagiert?', task: 'Say you checked the data and found the cause.', need: [['prüften', 'pruef|prüf'], ['fanden', 'fanden|gefunden'], ['Ursache', 'ursache|fehler']], model: 'Wir prüften die Daten und fanden die Ursache.' },
    { say: 'Was war die Ursache?', task: 'Say a fuse had blown before the inverter failed. (Plusquamperfekt)', need: [['Sicherung', 'sicherung'], ['war / hatte', 'war|hatte']], model: 'Eine Sicherung war rausgeflogen, bevor der Wechselrichter ausfiel.' },
    { say: 'Und jetzt?', task: 'Say: after you had replaced the fuse, everything worked again. Use „nachdem“.', need: [['nachdem', 'nachdem'], ['ausgetauscht', 'ausgetauscht|gewechselt|ersetzt'], ['funktionierte', 'funktionierte|lief']], model: 'Nachdem wir die Sicherung ausgetauscht hatten, funktionierte alles wieder.', tip: 'nachdem + Plusquamperfekt (hatten … ausgetauscht), main clause in Präteritum.' }
  ] },
sc12: { level: 'B1', title: 'Small Talk vor den Feiertagen', place: 'Kaffeeküche', setting: 'Letzter Arbeitstag vor Weihnachten.',
  you: 'Du', them: 'Sarah',
  useful: ['sich freuen auf (Zukunft) / über (jetzt)', 'sich ärgern über + Akk', 'denken an + Akk', 'Danke, gleichfalls!'],
  turns: [
    { say: 'Na, freust du dich schon auf die Feiertage?', task: 'Say yes, you are really looking forward to them.', need: [['freue mich', 'freue mich|freu mich'], ['darauf', 'darauf|auf']], model: 'Ja, ich freue mich sehr darauf!' },
    { say: 'Was machst du denn?', task: 'Say you fly to Sweden and visit friends.', need: [['fliege / fahre', 'fliege|fahre|reise'], ['Schweden', 'schweden'], ['Freunde', 'freund']], model: 'Ich fliege nach Schweden und besuche Freunde.' },
    { say: 'Schön! Und worüber ärgerst du dich gerade am meisten?', task: 'Say you are annoyed about the S-Bahn delays.', need: [['ärgere mich', 'aerger|ärger'], ['über', 'ueber|über'], ['S-Bahn', 's bahn|sbahn|bahn|verspaetung|verspätung']], model: 'Ich ärgere mich über die Verspätungen der S-Bahn.' },
    { say: 'Wer nicht! Und woran denkst du, wenn du an nächstes Jahr denkst?', task: 'Say you think about your exam and a new job.', need: [['denke an', 'denke an|denk an'], ['Prüfung / Job', 'job|pruefung|prüfung|arbeit|stelle']], model: 'Ich denke an meine Prüfung und an einen neuen Job.' },
    { say: 'Dann viel Erfolg! Schöne Feiertage und guten Rutsch!', task: 'Wish her the same.', need: [['gleichfalls', 'gleichfalls|dir auch|ebenfalls|auch'], ['Wünsche', 'feiertage|rutsch|weihnachten']], model: 'Danke, gleichfalls! Schöne Feiertage und guten Rutsch!' }
  ] },
'sx-a2': { level: 'A2', title: 'Gemeinsam etwas planen (A2)', place: 'Prüfungsformat: Sprechen, Teil 3', setting: 'Ihr kauft zusammen ein Abschiedsgeschenk für eine Kollegin. Macht Vorschläge, reagiert und einigt euch.',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Hast du am … Zeit?', 'Wie wäre es um …?', 'Wir könnten …, weil …', 'Einverstanden.'],
  turns: [
    { say: 'Wir müssen für Anna ein Abschiedsgeschenk kaufen. Wann hast du Zeit?', task: 'Suggest Thursday after work.', need: [['Donnerstag', 'donnerstag'], ['nach der Arbeit', 'nach der arbeit|abend|nachmittag']], model: 'Hast du am Donnerstag nach der Arbeit Zeit?' },
    { say: 'Donnerstag geht leider nicht, da habe ich einen Kurs. Und Freitag?', task: 'Say Friday works and suggest 1 pm in the lunch break.', need: [['Freitag', 'freitag'], ['geht / passt', 'geht|passt|gut|okay'], ['Uhrzeit', 'mittag|13|eins|dreizehn']], model: 'Freitag passt. Wie wäre es um 13 Uhr in der Mittagspause?' },
    { say: 'Gut. Was schenken wir ihr?', task: 'Suggest a gift and give a reason.', need: [['Vorschlag', 'buch|gutschein|blumen|pflanze|tasse|karte'], ['Grund', 'weil|denn']], model: 'Wir könnten ihr einen Gutschein schenken, weil sie gern liest.' },
    { say: 'Gute Idee. Wie viel zahlt jeder?', task: 'Suggest ten euros per person.', need: [['10 Euro', '10|zehn'], ['pro Person', 'pro person|jeder|jede']], model: 'Jeder zahlt zehn Euro, oder?' }
  ] },
'sx-b1': { level: 'B1', title: 'Gemeinsam etwas planen (B1)', place: 'Prüfungsformat: Sprechen, Teil 3', setting: 'Ihr organisiert ein Teamessen. Macht Vorschläge, begründet sie, reagiert auf den Partner und einigt euch.',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Ich schlage vor, dass … / Wie wäre es mit …?', 'Da hast du recht. / Ich sehe das anders, weil …', 'Ich kümmere mich um …', 'Also, wir machen Folgendes: …'],
  turns: [
    { say: 'Wir sollen ein Teamessen organisieren. Was meinst du, wohin sollen wir gehen?', task: 'Suggest a Bavarian restaurant and give a reason.', need: [['Vorschlag', 'schlage|vorschlag|wie waere|wie wäre|wir koennten|wir könnten|lass uns'], ['Lokal', 'restaurant|wirtshaus|biergarten|gasthaus|lokal'], ['Grund', 'weil|denn|da ']], model: 'Ich schlage ein bayerisches Wirtshaus vor, weil die neuen Kollegen das noch nicht kennen.' },
    { say: 'Hmm, nicht alle essen Fleisch. Gibt es da auch vegetarisches Essen?', task: 'Agree it matters and suggest checking the menu online.', need: [['Zustimmung', 'stimmt|recht|wichtig|genau|einverstanden'], ['Speisekarte', 'speisekarte|karte|online|internet|nachschauen|nachsehen']], model: 'Da hast du recht. Ich schaue mir die Speisekarte online an.' },
    { say: 'Und wann passt es am besten?', task: 'Suggest a day and say why.', need: [['Tag', 'montag|dienstag|mittwoch|donnerstag|freitag'], ['Grund', 'weil|denn|da ']], model: 'Am besten am Freitag, weil dann niemand Termine hat.' },
    { say: 'Gut. Wer kümmert sich um die Reservierung?', task: 'Offer to do it yourself.', need: [['ich', 'ich'], ['übernehmen', 'kuemmere|kümmere|uebernehme|übernehme|reserviere|mache das|rufe']], model: 'Ich kümmere mich darum und reserviere einen Tisch.' },
    { say: 'Super. Dann schreibe ich allen eine Einladung.', task: 'Agree and sum up the plan in one sentence.', need: [['Tag', 'freitag|montag|dienstag|mittwoch|donnerstag'], ['Zusammenfassung', 'also|dann|okay|gut']], model: 'Gut, also: Freitag ins Wirtshaus, ich reserviere und du schreibst die Einladung.' }
  ] }
};
