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
  ] },
sc13: { level: 'B2', title: 'Über den Beruf sprechen', place: 'Prüfungsformat DTB, Sprechen Teil 1', setting: 'Die Prüferin bittet dich, etwas über deine Ausbildung, Erfahrung und Ziele zu erzählen.',
  you: 'Teilnehmer(in)', them: 'Prüferin',
  useful: ['Ich habe an der … studiert / eine Ausbildung als … gemacht.', 'Ich habe … Jahre bei … gearbeitet.', 'Besonders gefällt mir, dass …', 'Mein Ziel ist …'],
  turns: [
    { say: 'Erzählen Sie bitte etwas über sich: Was haben Sie gelernt oder studiert?', task: 'Say what you studied and where.', need: [['studiert / Ausbildung', 'studiert|ausbildung|abschluss|master|bachelor'], ['Fach', 'energietechnik|elektrotechnik|informatik|maschinenbau|ingenieur|wirtschaft']], model: 'Ich habe an der TU München Energietechnik studiert und meinen Master gemacht.' },
    { say: 'Welche Berufserfahrung haben Sie bisher?', task: 'Name your work experience with a time span.', need: [['Erfahrung', 'gearbeitet|erfahrung|war ich|tätig|taetig'], ['Zeit', 'jahr|monat|seit']], model: 'Ich habe drei Jahre bei einer IT-Firma in Indien gearbeitet.' },
    { say: 'Was gefällt Ihnen an Ihrem Beruf besonders?', task: 'Say what you like and give a reason.', need: [['gefällt / mag', 'gefaellt|gefällt|mag|spannend|interessant|spass|spaß'], ['Grund', 'weil|denn|da ']], model: 'Mir gefällt besonders, dass ich komplexe Probleme löse, weil das sehr spannend ist.' },
    { say: 'Gab es auch etwas Schwieriges in Ihrem Berufsleben?', task: 'Name a difficulty and say how you solved it (indem / trotzdem).', need: [['Schwierigkeit', 'schwierig|problem|herausforderung'], ['Lösung', 'indem|geloest|gelöst|trotzdem|obwohl']], model: 'Ja, am Anfang war die Sprache ein Problem. Ich habe es gelöst, indem ich jeden Tag Deutsch gelernt habe.' },
    { say: 'Und was sind Ihre beruflichen Ziele für die nächsten Jahre?', task: 'Say your goal and why German matters for it.', need: [['Ziel', 'ziel|moechte|möchte|will|plane'], ['Deutsch', 'deutsch']], model: 'Mein Ziel ist eine feste Stelle in der Energiebranche. Dafür möchte ich mein Deutsch auf B2 verbessern.', tip: 'In the exam: speak for about a minute per question. Give an example every time.' }
  ] },
sc14: { level: 'B2', title: 'Smalltalk in der Kaffeeküche', place: 'Prüfungsformat DTB, Sprechen Teil 2', setting: 'Montagmorgen. Deine Kollegin Mia holt sich auch einen Kaffee.',
  you: 'Kollege / Kollegin', them: 'Mia',
  useful: ['Und du? / Und bei dir?', 'Ich finde …, weil …', 'Ich fliege über Weihnachten nach …', 'Dir auch! / Danke, gleichfalls!'],
  turns: [
    { say: 'Na, wie war dein Wochenende?', task: 'Say what you did (Perfekt) and ask back.', need: [['Perfekt', 'habe|bin'], ['Gegenfrage', 'und du|und dir|und bei dir|und deins|und deines']], model: 'Gut, danke! Ich bin mit Freunden am Starnberger See gewandert. Und du?' },
    { say: 'Ich war im Kino. Sag mal, wie gefällt dir eigentlich die neue Kantine?', task: 'Give your opinion with a reason.', need: [['Meinung', 'finde|gefaellt|gefällt|meiner meinung|ich denke'], ['Grund', 'weil|denn|da |aber']], model: 'Ich finde sie ganz gut, weil es mehr vegetarische Gerichte gibt.' },
    { say: 'Ja, aber es ist immer so voll. Gehst du eigentlich am Freitag mit zur Weihnachtsfeier?', task: 'Say yes or no and give a reason.', need: [['Antwort', 'ja|nein|leider|klar|gern'], ['Grund', 'weil|denn|da ']], model: 'Ja, klar! Ich komme gern, weil ich die Kollegen aus dem Vertrieb noch nicht kenne.' },
    { say: 'Schön! Weißt du schon, was du über die Feiertage machst?', task: 'Say your plans for the holidays.', need: [['Plan', 'fliege|fahre|werde|besuche|reise|bleibe'], ['Zeit', 'weihnachten|feiertage|dezember|januar|woche']], model: 'Ich fliege über Weihnachten nach Schweden und besuche Freunde.' },
    { say: 'Oh, wie toll! Dann wünsche ich dir schon mal schöne Feiertage.', task: 'Thank her and wish her the same and a good New Year.', need: [['Dank', 'dank'], ['Wunsch', 'ebenfalls|gleichfalls|dir auch|rutsch']], model: 'Danke, dir auch! Und einen guten Rutsch!' }
  ] },
sc15: { level: 'B2', title: 'Reklamation am Telefon', place: 'Einkauf, Telefon', setting: 'Du arbeitest im Einkauf. Eine Lieferung Sensoren ist teilweise beschädigt angekommen. Du rufst den Lieferanten an.',
  you: 'Einkäufer(in)', them: 'Herr Sommer, Kundenservice',
  useful: ['Ich rufe wegen … an.', 'Von den … sind … beschädigt.', 'Könnten Sie … ?', 'Bitte bestätigen Sie mir das schriftlich.'],
  turns: [
    { say: 'Firma Techno-Parts, Sommer am Apparat. Was kann ich für Sie tun?', task: 'Introduce yourself and say you are calling about a delivery.', need: [['Name', 'mein name|hier ist|ich bin|hier spricht'], ['Lieferung', 'lieferung|bestellung']], model: 'Guten Tag, hier ist Murugesan von der Firma Solaris. Ich rufe wegen unserer Lieferung an.' },
    { say: 'Ja, worum geht es genau?', task: 'Explain: five of the twenty sensors arrived damaged.', need: [['beschädigt', 'beschaedigt|beschädigt|kaputt|defekt'], ['Menge', 'fuenf|fünf|5']], model: 'Von den zwanzig Sensoren sind fünf beschädigt angekommen.' },
    { say: 'Das tut mir leid. Haben Sie Fotos von den Schäden gemacht?', task: 'Say yes, you can send the photos by email today.', need: [['Fotos', 'foto'], ['schicken', 'schicke|sende|schicken']], model: 'Ja, ich kann Ihnen die Fotos heute per E-Mail schicken.' },
    { say: 'Gut. Wir können Ihnen Ersatz schicken, aber das dauert etwa zwei Wochen.', task: 'Say that is too long and ask politely for faster delivery.', need: [['zu lang', 'zu lang|zu spaet|zu spät'], ['höfliche Bitte', 'koennten|könnten|waere|wäre|wuerden|würden']], model: 'Das ist leider zu lang. Könnten Sie die Sensoren nicht schneller liefern?' },
    { say: 'Ich frage im Lager nach. Eventuell geht es bis Freitag.', task: 'Thank him and ask for a written confirmation.', need: [['Dank', 'dank'], ['Bestätigung', 'bestaetig|bestätig|schriftlich']], model: 'Vielen Dank. Bitte bestätigen Sie mir den Termin schriftlich.' }
  ] },
sc16: { level: 'B2', title: 'Lösungswege diskutieren', place: 'Prüfungsformat DTB, Sprechen Teil 3', setting: 'Ein Angebot für einen wichtigen Kunden muss bis Freitag fertig sein, aber zwei Kollegen sind krank. Ihr sucht gemeinsam eine Lösung.',
  you: 'Kollege / Kollegin', them: 'Max',
  useful: ['Ich schlage vor, dass … / Wir könnten …', 'Da hast du recht, aber …', 'Das sehe ich anders, weil …', 'Also: … übernimmt …, und …'],
  turns: [
    { say: 'Wir haben ein Problem: Das Angebot für Firma Keller muss bis Freitag raus, aber Anna und Paul sind krank. Was machen wir?', task: 'Make a suggestion.', need: [['Vorschlag', 'schlage|vorschlag|koennten|könnten|wie waere|wie wäre']], model: 'Ich schlage vor, dass wir die Aufgaben neu verteilen.' },
    { say: 'Hm, aber wir haben selbst schon genug zu tun.', task: 'Acknowledge his point and offer a second idea: ask for more time.', need: [['Verständnis', 'stimmt|verstehe|recht|zwar'], ['Idee', 'frist|verlaengern|verlängern|verschieben|spaeter|später']], model: 'Da hast du recht. Wir könnten den Kunden auch fragen, ob er die Frist verlängern kann.' },
    { say: 'Das finde ich riskant. Dann denkt der Kunde vielleicht, wir sind nicht zuverlässig.', task: 'Disagree politely and give a reason.', need: [['Widerspruch', 'sehe ich anders|sehe das anders|glaube nicht|nicht unbedingt|aber|allerdings'], ['Grund', 'weil|denn|da ']], model: 'Das sehe ich anders, weil eine ehrliche Information besser ist als ein schlechtes Angebot.' },
    { say: 'Okay. Und was wäre mit einer Kollegin aus dem anderen Team? Lisa kennt den Kunden.', task: 'Agree and add a condition with wenn.', need: [['Zustimmung', 'gute idee|einverstanden|gern|genau|ja'], ['Bedingung', 'wenn|falls']], model: 'Gute Idee! Wenn Lisa Zeit hat, kann sie die Kalkulation übernehmen.' },
    { say: 'Gut. Wer spricht mit ihr und wer informiert die Chefin?', task: 'Agree who does what, then sum up.', need: [['ich', 'ich '], ['du', 'du ']], model: 'Ich spreche mit Lisa, und du informierst die Chefin. Also: Lisa macht die Kalkulation, und wir schicken das Angebot am Freitag.', tip: 'In the exam, always end with a short summary. It shows you reached a result together.' }
  ] },
sc17: { level: 'B2', title: 'Einen Konflikt ansprechen', place: 'Büro, unter vier Augen', setting: 'Dein Kollege Daniel unterbricht dich in Meetings oft. Du sprichst es freundlich an.',
  you: 'Kollege / Kollegin', them: 'Daniel',
  useful: ['Hättest du kurz Zeit?', 'Ich habe das Gefühl, dass …', 'Es wirkt so, als ob …', 'Wir könnten …'],
  turns: [
    { say: 'Hey, du wolltest mit mir sprechen?', task: 'Say yes politely and that you want to talk about the meetings.', need: [['höflich', 'haettest|hättest|kurz|moechte|möchte|wuerde|würde'], ['Meeting', 'meeting|besprechung']], model: 'Ja, hättest du kurz Zeit? Ich möchte über unsere Meetings sprechen.' },
    { say: 'Klar. Was ist los?', task: 'Say he often interrupts you. Start with „Ich habe das Gefühl …“.', need: [['unterbrechen', 'unterbrichst|unterbrochen|unterbrechen'], ['Ich-Botschaft', 'ich habe das gefuehl|ich habe das gefühl|mich stoert|mich stört|ich finde']], model: 'Ich habe das Gefühl, dass du mich in Meetings oft unterbrichst.' },
    { say: 'Wirklich? Das war nicht meine Absicht.', task: 'Say it sometimes seems as if your ideas were not important (als ob).', need: [['als ob', 'als ob|als waere|als wäre|als waeren|als wären'], ['Idee', 'idee|meinung|vorschlag']], model: 'Manchmal wirkt es so, als ob meine Ideen nicht wichtig wären.' },
    { say: 'Das tut mir leid. Was können wir machen?', task: 'Suggest that you let each other finish speaking.', need: [['Vorschlag', 'koennten|könnten|schlage|wie waere|wie wäre|vielleicht'], ['ausreden', 'ausreden|zu ende']], model: 'Wir könnten uns gegenseitig ausreden lassen.' },
    { say: 'Okay, ich achte darauf. Danke, dass du es angesprochen hast.', task: 'Thank him and say something positive about working together.', need: [['Dank', 'dank'], ['positiv', 'zusammenarbeit|gern|gut|team']], model: 'Danke für dein Verständnis. Ich arbeite gern mit dir zusammen.' }
  ] },
sc18: { level: 'B2', title: 'Der Chefin berichten', place: 'Büro der Chefin', setting: 'Du hast mit dem Kunden Herrn Lang telefoniert (siehe Hören, Tag 38). Jetzt berichtest du Frau Albrecht.',
  you: 'Mitarbeiter(in)', them: 'Frau Albrecht',
  useful: ['Er sagt, die App zeige …', 'Er habe schon …', 'Er sei am … zu Hause.', 'Er bittet darum, dass …'],
  turns: [
    { say: 'Und, was hat Herr Lang gesagt?', task: 'Report: the app shows no more data (Konjunktiv I).', need: [['Konjunktiv I', 'zeige|sei|habe|funktioniere'], ['App / Daten', 'app|daten']], model: 'Er sagt, die App zeige keine Daten mehr an.' },
    { say: 'Hat er schon etwas selbst versucht?', task: 'Report that he has restarted the router twice.', need: [['habe', 'habe'], ['Router', 'router']], model: 'Er sagt, er habe den Router schon zweimal neu gestartet.' },
    { say: 'Wann können wir einen Techniker schicken?', task: 'Report: he is at home on Friday afternoon.', need: [['Freitag', 'freitag'], ['Konjunktiv I', 'sei|koenne|könne|habe']], model: 'Er sagt, er sei am Freitagnachmittag zu Hause.' },
    { say: 'Gut. Was ist mit den Kosten?', task: 'Say the visit is free because the system is still under warranty.', need: [['kostenlos', 'kostenlos|kostet nichts|gratis'], ['Garantie', 'garantie']], model: 'Der Besuch ist kostenlos, weil die Anlage noch Garantie hat.' },
    { say: 'Gibt es sonst noch etwas?', task: 'Report his request: we should call him beforehand.', need: [['sollen', 'solle|sollten'], ['anrufen', 'anrufen|anruf']], model: 'Ja, er sagt, wir sollten ihn vorher anrufen.' }
  ] },
'sx-b2': { level: 'B2', title: 'Lösungswege diskutieren (DTB B2)', place: 'Prüfungsformat: Sprechen, Teil 3', setting: 'Ihre Firma will zehn Prozent Energie sparen. Machen Sie Vorschläge, wägen Sie ab und einigen Sie sich auf zwei Maßnahmen.',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Wir könnten …, weil …', 'Ein Vorteil ist …, ein Nachteil ist allerdings …', 'Ich würde einen Kompromiss vorschlagen: …', 'Also: Wir …'],
  turns: [
    { say: 'Die Geschäftsleitung möchte, dass wir zehn Prozent Energie sparen. Hast du eine Idee?', task: 'Make a first suggestion with a reason.', need: [['Vorschlag', 'schlage|vorschlag|koennten|könnten|wie waere|wie wäre'], ['Grund', 'weil|denn|da |dadurch|indem']], model: 'Wir könnten die Heizung in den Büros nachts herunterdrehen, weil dann niemand da ist.' },
    { say: 'Das ist gut, aber im Labor laufen Versuche auch nachts.', task: 'Accept this and limit your idea to the offices.', need: [['Einschränkung', 'zwar|ausser|außer|nur|ausnahme'], ['Büro', 'buero|büro']], model: 'Stimmt. Dann machen wir das nur in den Büros, außer im Labor.' },
    { say: 'Okay. Mein Vorschlag wäre, dass alle zwei Tage pro Woche im Homeoffice arbeiten.', task: 'Name one advantage and one disadvantage.', need: [['Vorteil', 'vorteil|spart|gut ist'], ['Nachteil', 'nachteil|allerdings|aber|problem']], model: 'Ein Vorteil ist, dass wir weniger Strom im Büro brauchen. Ein Nachteil ist allerdings, dass sich das Team seltener sieht.' },
    { say: 'Was schlägst du also vor?', task: 'Suggest a compromise.', need: [['Kompromiss', 'kompromiss|einen tag|ein tag'], ['Vorschlag', 'schlage|koennten|könnten|wuerde|würde']], model: 'Ich würde einen Kompromiss vorschlagen: einen Tag Homeoffice pro Woche.' },
    { say: 'Einverstanden. Dann fassen wir zusammen.', task: 'Sum up the two measures you agreed on.', need: [['Zusammenfassung', 'also|zusammengefasst|wir haben'], ['Heizung', 'heizung'], ['Homeoffice', 'homeoffice']], model: 'Also: Wir drehen die Heizung in den Büros nachts herunter und arbeiten einen Tag pro Woche im Homeoffice.' }
  ] },
sc19: { level: 'B2', title: 'Einen Ablauf erklären', place: 'Büro, Einarbeitung', setting: 'Deine neue Kollegin Lena fragt, wie bei euch eine Bestellung bearbeitet wird. Du erklärst es im Passiv.',
  you: 'Kollege / Kollegin', them: 'Lena',
  useful: ['Zuerst wird … geprüft.', 'Danach wird … verpackt und anschließend verschickt.', 'Dann muss … weitergeleitet werden.', 'Die Anleitung ist im Ordner … gespeichert.'],
  turns: [
    { say: 'Kannst du mir erklären, wie hier eine Bestellung bearbeitet wird?', task: 'Say what happens first, in the passive.', need: [['Passiv', 'wird|werden'], ['zuerst', 'zuerst|als erstes|zunächst|zunaechst']], model: 'Klar. Zuerst wird die Bestellung im System geprüft.' },
    { say: 'Und was passiert danach?', task: 'Say the goods are packed and then sent (passive).', need: [['Passiv', 'wird|werden'], ['danach', 'danach|dann|anschließend|anschliessend']], model: 'Danach wird die Ware verpackt und anschließend verschickt.' },
    { say: 'Wer schreibt eigentlich die Rechnung?', task: 'Say the system creates the invoice automatically (passive).', need: [['Rechnung', 'rechnung'], ['automatisch', 'automatisch|vom system|von selbst']], model: 'Die Rechnung wird automatisch vom System erstellt.' },
    { say: 'Und wenn ein Kunde etwas reklamiert?', task: 'Say what must be done (modal verb + passive).', need: [['Modalverb', 'muss|müssen|muessen|soll'], ['werden', 'werden']], model: 'Dann muss die Reklamation sofort an den Kundenservice weitergeleitet werden.' },
    { say: 'Danke, das hilft mir sehr!', task: 'Offer more help and say where the instructions are saved (ist gespeichert).', need: [['Hilfe', 'frag|helfe|gern|melde'], ['Zustandspassiv', 'gespeichert|abgelegt']], model: 'Gern! Frag einfach, wenn du etwas brauchst. Die Anleitung ist im Ordner Prozesse gespeichert.' }
  ] },
sc20: { level: 'B2', title: 'Eine Sicherheitseinweisung geben', place: 'Werkshalle', setting: 'Ein neuer Praktikant beginnt heute. Du erklärst ihm die wichtigsten Sicherheitsregeln.',
  you: 'Mitarbeiter(in)', them: 'Praktikant Jonas',
  useful: ['… müssen immer getragen werden.', 'Die Maschinen dürfen erst nach der Schulung bedient werden.', '… sind sofort zu melden.', 'Wenn du Fragen hast, frag mich einfach.'],
  turns: [
    { say: 'Hallo, ich bin der neue Praktikant. Muss ich hier etwas beachten?', task: 'Say safety shoes must always be worn in the hall.', need: [['Schuhe', 'schuh'], ['Regel', 'muss|müssen|muessen|sind zu|ist zu']], model: 'Ja, in der Halle müssen immer Sicherheitsschuhe getragen werden.' },
    { say: 'Okay. Darf ich die Maschinen schon benutzen?', task: 'Say not yet — only after the training.', need: [['noch nicht', 'nein|leider nicht|noch nicht|erst'], ['Schulung', 'schulung|einweisung|unterweisung']], model: 'Noch nicht. Die Maschinen dürfen erst nach der Schulung bedient werden.' },
    { say: 'Und was mache ich, wenn der Alarm kommt?', task: 'Explain: leave the hall at once and go to the assembly point.', need: [['verlassen', 'verlässt|verlaesst|verlassen|raus|hinaus'], ['Sammelplatz', 'sammelplatz|parkplatz']], model: 'Dann verlässt du sofort die Halle und gehst zum Sammelplatz auf dem Parkplatz.' },
    { say: 'Ich habe mich vorhin leicht an der Hand verletzt. Ist das wichtig?', task: 'Say even small accidents must be reported at once.', need: [['melden', 'melden|gemeldet'], ['auch kleine', 'auch kleine|jeder unfall|alle unfälle|alle unfaelle']], model: 'Ja! Auch kleine Unfälle sind sofort zu melden. Komm, wir gehen zur Betriebsärztin.' },
    { say: 'Danke für die Erklärung!', task: 'Say you are welcome and that he can always ask.', need: [['gern', 'gern|bitte|kein problem'], ['Fragen', 'frag']], model: 'Gern geschehen. Wenn du Fragen hast, frag mich einfach.' }
  ] },
sc21: { level: 'B2', title: 'Eine Grafik präsentieren', place: 'Teammeeting', setting: 'Du stellst im Meeting eine Grafik zum Energieverbrauch eurer Firma von 2022 bis 2026 vor. Der Verbrauch ist um 20 Prozent gesunken.',
  you: 'Mitarbeiter(in)', them: 'Frau Weiß, Teamleiterin',
  useful: ['Die Grafik zeigt …', 'Der Verbrauch ist um … Prozent gesunken / gestiegen.', 'Das liegt vor allem an …', 'Ich würde empfehlen, …'],
  turns: [
    { say: 'Bitte stellen Sie uns kurz die Grafik zum Energieverbrauch vor.', task: 'Say what the chart shows and for which years.', need: [['zeigt', 'zeigt|stellt dar|geht um'], ['Verbrauch', 'verbrauch']], model: 'Die Grafik zeigt den Energieverbrauch unserer Firma von 2022 bis 2026.' },
    { say: 'Und was ist die wichtigste Entwicklung?', task: 'Say consumption fell by 20 percent.', need: [['gesunken', 'gesunken|gefallen|zurückgegangen|zurueckgegangen|gesenkt|sank'], ['Prozent', 'prozent']], model: 'Der Verbrauch ist um 20 Prozent gesunken.' },
    { say: 'Woran liegt das?', task: 'Give the reasons: new insulation and the heat pump.', need: [['Grund', 'durch|aufgrund|wegen|liegt an|weil'], ['Maßnahme', 'dämmung|daemmung|wärmepumpe|waermepumpe']], model: 'Das liegt vor allem an der neuen Dämmung. Außerdem wurde durch die Wärmepumpe viel Strom gespart.' },
    { say: 'Gab es auch etwas, das nicht gut funktioniert hat?', task: 'Name a problem: consumption in the server room rose.', need: [['Einschränkung', 'allerdings|jedoch|aber|leider'], ['Problem', 'gestiegen|höher|hoeher|problem']], model: 'Allerdings ist der Verbrauch im Serverraum leider gestiegen.' },
    { say: 'Was schlagen Sie für das nächste Jahr vor?', task: 'Make a recommendation with a goal (um … zu).', need: [['Empfehlung', 'empfehle|empfehlen|schlage|würde|wuerde|sollten'], ['Ziel', 'senken|sparen|reduzieren']], model: 'Ich würde empfehlen, die Server effizienter zu kühlen, um weitere Energie zu sparen.', tip: 'Presenting numbers: say the trend first, then the biggest change, then a reason, then your suggestion.' }
  ] },
sc22: { level: 'B2', title: 'Bei der Behörde nachfragen', place: 'Telefon, Agentur für Arbeit', setting: 'Du hast eine Weiterbildung beantragt und hast noch keine Antwort. Du rufst beim Sachbearbeiter an.',
  you: 'Antragsteller(in)', them: 'Herr Köhler, Sachbearbeiter',
  useful: ['Ich rufe wegen meines Antrags auf … an.', 'Mein Aktenzeichen ist …', 'Können Sie mir sagen, welcher … fehlt?', 'Reicht das?'],
  turns: [
    { say: 'Agentur für Arbeit, Köhler, guten Tag.', task: 'Greet him, give your name and say you are calling about your application.', need: [['Name', 'mein name|hier ist|ich heiße|ich heisse'], ['Antrag', 'antrag']], model: 'Guten Tag, mein Name ist Murugesan. Ich rufe wegen meines Antrags auf eine Weiterbildung an.' },
    { say: 'Haben Sie ein Aktenzeichen?', task: 'Say yes and give the number.', need: [['Aktenzeichen', 'aktenzeichen|nummer'], ['Zahl', '1|2|3|4|5|6|7|8|9|0|eins|zwei|drei|vier|fünf|fuenf']], model: 'Ja, mein Aktenzeichen ist 452718.' },
    { say: 'Einen Moment … Ihr Antrag ist eingegangen, aber es fehlt noch ein Nachweis.', task: 'Ask politely which document is missing (indirect question).', need: [['indirekte Frage', 'welch|können sie mir sagen|koennen sie mir sagen|was genau'], ['Nachweis', 'nachweis|unterlage|dokument']], model: 'Können Sie mir sagen, welcher Nachweis genau fehlt?' },
    { say: 'Wir brauchen noch eine Bescheinigung über Ihren Sprachkurs.', task: 'Say you can send it by email this week and ask if that is enough.', need: [['schicken', 'schicke|sende|reiche|einreichen'], ['Frage', 'reicht|genügt|genuegt|ausreichend|geht das']], model: 'Die kann ich Ihnen diese Woche per E-Mail schicken. Reicht das?' },
    { say: 'Ja, das reicht. Danach dauert die Bearbeitung etwa zwei Wochen.', task: 'Thank him and sum up the next steps.', need: [['Dank', 'dank'], ['Zusammenfassung', 'also|zwei wochen']], model: 'Vielen Dank. Also schicke ich die Bescheinigung, und dann dauert es etwa zwei Wochen.' }
  ] },
sc23: { level: 'B1', title: 'Meine Traumwohnung', place: 'Mittagspause', setting: 'Deine Kollegin Julia sucht eine neue Wohnung. Ihr sprecht über eure Traumwohnung.',
  you: 'Du', them: 'Julia',
  useful: ['Ich hätte gern …', 'Das wäre super.', 'Wenn ich mehr Geld hätte, würde ich …', 'Mein Traum wäre …'],
  turns: [
    { say: 'Ich suche gerade eine neue Wohnung. Wie würde deine Traumwohnung aussehen?', task: 'Say you would like a bright flat with a balcony (hätte gern).', need: [['hätte gern', 'hätte gern|haette gern|hätte ich gern|wünsche'], ['Balkon / hell', 'balkon|hell']], model: 'Ich hätte gern eine helle Wohnung mit Balkon.' },
    { say: 'Und wo? In der Stadt oder auf dem Land?', task: 'Say where, with a reason (wäre / würde).', need: [['Ort', 'stadt|land|nähe|naehe|zentrum|see'], ['Konjunktiv II', 'wäre|waere|würde|wuerde|hätte|haette']], model: 'In der Stadt, das wäre praktisch, weil ich mit dem Rad zur Arbeit fahren könnte.' },
    { say: 'Klingt gut. Aber die Mieten sind so hoch …', task: 'Say: if you had more money, you would buy a flat.', need: [['wenn … hätte', 'wenn ich mehr geld hätte|wenn ich mehr geld haette|wenn ich reich wäre|wenn ich reich waere'], ['würde', 'würde|wuerde']], model: 'Stimmt. Wenn ich mehr Geld hätte, würde ich eine Wohnung kaufen.' },
    { say: 'Ich auch! Hast du einen Tipp für meine Wohnungssuche?', task: 'Give her advice (Du solltest … / An deiner Stelle würde ich …).', need: [['Rat', 'solltest|an deiner stelle|würde ich|wuerde ich']], model: 'An deiner Stelle würde ich auch in den Vororten suchen. Du solltest früh zu den Besichtigungen gehen.' }
  ] },
sc24: { level: 'B1', title: 'Ein Kollege ist krank', place: 'Telefon', setting: 'Dein Kollege Ben fühlt sich krank, will aber trotzdem zur Arbeit kommen. Du gibst ihm Rat.',
  you: 'Du', them: 'Ben',
  useful: ['Du solltest …', 'An deiner Stelle würde ich …', 'Es wäre besser, wenn …', 'Gute Besserung!'],
  turns: [
    { say: 'Hey, ich habe Fieber und Husten, aber ich komme trotzdem ins Büro.', task: 'Say he should stay at home (solltest).', need: [['solltest', 'solltest'], ['zu Hause', 'zu hause|daheim|im bett']], model: 'Das ist keine gute Idee. Du solltest lieber zu Hause bleiben.' },
    { say: 'Aber wir haben morgen das wichtige Meeting …', task: 'Say it would be better if he joined online (wäre besser, wenn).', need: [['wäre besser', 'wäre besser|waere besser|wäre gut|waere gut'], ['online', 'online|video|von zu hause']], model: 'Es wäre besser, wenn du online teilnimmst.' },
    { say: 'Okay. Muss ich zum Arzt gehen?', task: 'Advise him to go to the doctor and get a sick note.', need: [['Arzt', 'arzt|ärztin|aerztin'], ['Krankmeldung', 'krankmeldung|krankschreib|attest']], model: 'An deiner Stelle würde ich zum Arzt gehen. Dann bekommst du auch eine Krankmeldung.' },
    { say: 'Danke dir! Du bist echt nett.', task: 'Wish him a quick recovery.', need: [['Gute Besserung', 'gute besserung|werd schnell gesund|werde schnell gesund']], model: 'Gern! Gute Besserung!' }
  ] },
sc25: { level: 'B1', title: 'Eine Führung durch die Firma', place: 'Werk', setting: 'Eine Besuchergruppe kommt in deine Firma. Du erklärst, was wo gemacht wird — im Passiv.',
  you: 'Mitarbeiter(in)', them: 'Besucherin',
  useful: ['Hier wird … hergestellt.', 'Zuerst werden die Teile geprüft.', 'Dann wird alles verpackt.', 'Die Geräte werden in ganz Europa verkauft.'],
  turns: [
    { say: 'Was wird hier eigentlich hergestellt?', task: 'Say what is made here (Passiv).', need: [['wird / werden', 'wird|werden'], ['hergestellt', 'hergestellt|produziert|gebaut']], model: 'Hier werden Wärmepumpen hergestellt.' },
    { say: 'Und was passiert in dieser Halle?', task: 'Say the parts are checked first (Passiv).', need: [['werden', 'werden|wird'], ['geprüft', 'geprüft|geprueft|kontrolliert|getestet']], model: 'Hier werden zuerst alle Teile geprüft.' },
    { say: 'Machen das Menschen oder Maschinen?', task: 'Say many steps are done by robots (von).', need: [['von', 'von '], ['Roboter', 'roboter|maschinen']], model: 'Viele Arbeitsschritte werden von Robotern gemacht.' },
    { say: 'Und wohin gehen die fertigen Geräte?', task: 'Say they are packed and sold in Europe (Passiv).', need: [['verpackt', 'verpackt'], ['verkauft', 'verkauft|geliefert|exportiert']], model: 'Sie werden verpackt und in ganz Europa verkauft.' }
  ] },
sc26: { level: 'B1', title: 'Eine Erfindung vorstellen', place: 'Deutschkurs', setting: 'Im Kurs stellt jeder eine Erfindung vor. Die Lehrerin fragt dich.',
  you: 'Kursteilnehmer(in)', them: 'Lehrerin',
  useful: ['… wurde … erfunden.', 'Sie wurde von … entwickelt.', 'Damals …', 'Heute wird … überall benutzt.'],
  turns: [
    { say: 'Welche Erfindung haben Sie gewählt?', task: 'Name an invention.', need: [['Erfindung', 'computer|telefon|auto|internet|glühbirne|gluehbirne|fahrrad|motor|solar|zug']], model: 'Ich habe den Computer gewählt.' },
    { say: 'Wann und von wem wurde er erfunden?', task: 'Say when and by whom (Passiv Präteritum).', need: [['wurde', 'wurde'], ['von', 'von ']], model: 'Der erste Computer wurde 1941 von Konrad Zuse in Berlin gebaut.' },
    { say: 'Wie war das Leben damals ohne diese Erfindung?', task: 'Say what people did back then (damals, Präteritum).', need: [['damals', 'damals|früher|frueher'], ['Präteritum', 'musste|mussten|war|waren|gab|rechnete|rechneten']], model: 'Damals mussten die Menschen alles mit der Hand rechnen.' },
    { say: 'Und heute?', task: 'Say it is used everywhere today (Passiv Präsens).', need: [['heute', 'heute'], ['wird benutzt', 'wird|werden']], model: 'Heute werden Computer überall benutzt, sogar im Auto.' }
  ] },
sc27: { level: 'B1', title: 'Wo sehen Sie sich in fünf Jahren?', place: 'Vorstellungsgespräch', setting: 'Im Vorstellungsgespräch fragt die Personalerin nach deinen Plänen.',
  you: 'Bewerber(in)', them: 'Frau Lorenz, Personalabteilung',
  useful: ['In fünf Jahren werde ich …', 'Ich werde wahrscheinlich …', 'Mein Ziel ist …', 'Ich möchte mich weiterbilden.'],
  turns: [
    { say: 'Wo sehen Sie sich in fünf Jahren?', task: 'Say what you will be doing (Futur I).', need: [['werde', 'werde'], ['Beruf', 'ingenieur|projekt|team|leiter|stelle|firma']], model: 'In fünf Jahren werde ich als Ingenieur eigene Projekte leiten.' },
    { say: 'Und wie wollen Sie das erreichen?', task: 'Say you will do further training.', need: [['weiterbilden', 'weiterbild|fortbild|kurs|lernen'], ['werde / möchte', 'werde|moechte|möchte|will']], model: 'Ich werde mich regelmäßig weiterbilden und mein Deutsch auf C1 verbessern.' },
    { say: 'Werden Sie in München bleiben?', task: 'Say probably yes (wahrscheinlich) and why.', need: [['wahrscheinlich', 'wahrscheinlich|bestimmt|sicher|wohl'], ['Grund', 'weil|denn|da ']], model: 'Ja, wahrscheinlich, weil mir die Stadt sehr gut gefällt.' },
    { say: 'Was wird Ihrer Meinung nach in der Energiebranche wichtig?', task: 'Make a prediction (wird …).', need: [['wird / werden', 'wird|werden'], ['Thema', 'speicher|solar|wind|wärmepumpe|waermepumpe|netz|erneuerbar|digital']], model: 'Ich glaube, Speicher und Wärmepumpen werden immer wichtiger.' }
  ] },
sc28: { level: 'B1', title: 'Das Auto in die Werkstatt bringen', place: 'Telefon, Autowerkstatt', setting: 'Dein Auto macht seltsame Geräusche, und die Winterreifen müssen drauf. Du rufst die Werkstatt an.',
  you: 'Kunde / Kundin', them: 'Herr Maier, Werkstatt',
  useful: ['Ich würde gern … reparieren lassen.', 'Können Sie auch die Reifen wechseln?', 'Wann kann ich das Auto abholen?', 'Was kostet das ungefähr?'],
  turns: [
    { say: 'Autohaus Maier, guten Tag!', task: 'Say you would like to have your car checked (lassen).', need: [['lassen', 'lassen|lasse'], ['Auto', 'auto|wagen']], model: 'Guten Tag, ich würde gern mein Auto überprüfen lassen. Es macht komische Geräusche.' },
    { say: 'Okay. Sollen wir sonst noch etwas machen?', task: 'Ask them to change the winter tyres too.', need: [['Reifen', 'reifen'], ['wechseln', 'wechseln|montieren|aufziehen']], model: 'Ja, können Sie bitte auch die Winterreifen wechseln?' },
    { say: 'Klar. Sie können das Auto morgen früh bringen.', task: 'Ask when you can pick it up.', need: [['abholen', 'abholen'], ['wann', 'wann|um wie viel uhr|bis wann']], model: 'Gut. Wann kann ich es wieder abholen?' },
    { say: 'Morgen ab 16 Uhr. Wir rufen Sie an, wenn es teurer wird.', task: 'Ask roughly what it will cost and say thank you.', need: [['Kosten', 'kostet|kosten|preis|teuer'], ['Dank', 'dank']], model: 'Prima. Was kostet das ungefähr? Und vielen Dank!' }
  ] },
sc29: { level: 'B1', title: 'Das Büro neu einrichten', place: 'Büro', setting: 'Dein Team bekommt ein neues Büro. Du und deine Kollegin Mira überlegt, wohin alles kommt.',
  you: 'Du', them: 'Mira',
  useful: ['Wir stellen … an das Fenster.', 'Der Drucker steht dann neben …', 'Die Pflanze können wir in die Ecke stellen.', 'Das Bild hängen wir an die Wand.'],
  turns: [
    { say: 'Wohin stellen wir die Schreibtische?', task: 'Suggest: by the window (stellen + Akkusativ).', need: [['stellen', 'stellen|stelle'], ['ans Fenster', 'ans fenster|an das fenster|vor das fenster']], model: 'Wir stellen die Schreibtische ans Fenster, da ist es heller.' },
    { say: 'Gute Idee. Und der Drucker?', task: 'Say where it will stand (stehen + Dativ).', need: [['steht', 'steht|stehen'], ['Ort', 'neben|zwischen|in der ecke|an der tür|an der tuer|hinter']], model: 'Der Drucker steht dann neben der Tür.' },
    { say: 'Wo sollen wir die Ordner hinlegen?', task: 'Suggest putting them in the shelf (stellen / legen + Akkusativ).', need: [['stellen/legen', 'stellen|legen'], ['Regal', 'regal|schrank|schublade']], model: 'Die Ordner stellen wir ins Regal.' },
    { say: 'Und das Bild vom Betriebsausflug?', task: 'Say you hang it on the wall.', need: [['hängen', 'hängen|haengen|hänge|haenge'], ['an die Wand', 'an die wand']], model: 'Das hängen wir an die Wand über dem Sofa.' }
  ] },
sc30: { level: 'B1', title: 'Zug fällt aus', place: 'Hauptbahnhof, Info-Schalter', setting: 'Dein Zug nach Stuttgart fällt aus. Du fragst am Info-Schalter nach.',
  you: 'Fahrgast', them: 'Mitarbeiterin der Bahn',
  useful: ['Wegen des Streiks …', 'Gibt es eine Ersatzverbindung?', 'Gilt meine Fahrkarte auch für …?', 'Bekomme ich einen Teil des Geldes zurück?'],
  turns: [
    { say: 'Guten Tag, wie kann ich Ihnen helfen?', task: 'Say your train to Stuttgart was cancelled.', need: [['Zug', 'zug'], ['fällt aus', 'fällt aus|faellt aus|ausgefallen|gestrichen']], model: 'Guten Tag, mein Zug nach Stuttgart ist ausgefallen.' },
    { say: 'Ja, leider. Wegen des Unwetters fallen heute viele Züge aus.', task: 'Ask if there is another connection.', need: [['Verbindung', 'verbindung|zug|bus'], ['Frage', 'gibt es|wann|kann ich']], model: 'Gibt es eine Ersatzverbindung?' },
    { say: 'Sie können um 14:20 Uhr über Augsburg fahren.', task: 'Ask if your ticket is valid for that train.', need: [['Fahrkarte', 'fahrkarte|ticket'], ['gilt', 'gilt|gültig|gueltig']], model: 'Gilt meine Fahrkarte auch für diesen Zug?' },
    { say: 'Ja, die gilt. Sie kommen etwa eine Stunde später an.', task: 'Ask if you get part of the price back (Genitiv: ein Teil des …).', need: [['zurück', 'zurück|zurueck|erstattet|erstattung'], ['Genitiv', 'des fahrpreises|des preises|des geldes|des tickets']], model: 'Bekomme ich einen Teil des Fahrpreises zurück?' }
  ] },
sc31: { level: 'B1', title: 'Neue Leute auf der Party', place: 'Geburtstagsparty', setting: 'Du bist auf der Party einer Kollegin und kennst kaum jemanden. Ein Gast spricht dich an.',
  you: 'Gast', them: 'Tim',
  useful: ['Ich bin ein Bekannter / eine Bekannte von …', 'Die meisten hier sind Kollegen / Verwandte.', 'Gibt es etwas Neues bei dir?', 'Nichts Besonderes.'],
  turns: [
    { say: 'Hallo! Woher kennst du Lena?', task: 'Say you are a colleague, or an acquaintance through work (Bekannte/r).', need: [['Beziehung', 'bekannt|kollege|kollegin|arbeit']], model: 'Ich bin ein Bekannter von Lena, wir arbeiten zusammen.' },
    { say: 'Ah, schön. Ich bin ihr Cousin. Kennst du hier viele Leute?', task: 'Say not many — most are her relatives (Verwandte).', need: [['nicht viele', 'nicht viele|nicht so viele|kaum|wenige|niemand'], ['Verwandte', 'verwandte|familie']], model: 'Nicht so viele. Die meisten hier sind wohl ihre Verwandten.' },
    { say: 'Stimmt, die halbe Familie ist da. Und, gibt es bei dir etwas Neues?', task: 'Say something new: you are learning for the B2 exam.', need: [['Neues', 'neues|neu'], ['Prüfung / Kurs', 'prüfung|pruefung|kurs|b2']], model: 'Ja, es gibt etwas Neues: Ich lerne gerade für die B2-Prüfung.' },
    { say: 'Viel Erfolg! Wollen wir uns was zu trinken holen?', task: 'Say gladly and suggest wishing Lena all the best together.', need: [['gern', 'gern|klar|gute idee'], ['Alles Gute', 'alles gute|gratulieren']], model: 'Gern! Und dann wünschen wir Lena zusammen alles Gute.' }
  ] },
sc32: { level: 'B1', title: 'Am Empfang nachfragen', place: 'Rathaus, Information', setting: 'Du musst im Bürgerbüro deine neue Adresse anmelden. Du fragst höflich am Empfang.',
  you: 'Besucher(in)', them: 'Mitarbeiter am Empfang',
  useful: ['Können Sie mir sagen, wo …?', 'Wissen Sie, ob …?', 'Darf ich fragen, wie lange …?', 'Ich möchte mich erkundigen, …'],
  turns: [
    { say: 'Guten Morgen, was kann ich für Sie tun?', task: 'Ask where you can register your address (indirect question).', need: [['indirekt', 'können sie mir sagen|koennen sie mir sagen|wissen sie|ich möchte wissen|ich moechte wissen'], ['wo', 'wo ']], model: 'Guten Morgen. Können Sie mir sagen, wo ich meine neue Adresse anmelden kann?' },
    { say: 'Das ist im zweiten Stock, Zimmer 214.', task: 'Ask whether you need an appointment (ob).', need: [['ob', 'ob '], ['Termin', 'termin']], model: 'Danke. Wissen Sie, ob ich einen Termin brauche?' },
    { say: 'Normalerweise ja, aber heute gibt es freie Termine ohne Anmeldung.', task: 'Ask how long it usually takes (indirect W-question).', need: [['wie lange', 'wie lange'], ['indirekt', 'darf ich fragen|wissen sie|können sie mir sagen|koennen sie mir sagen']], model: 'Darf ich fragen, wie lange es ungefähr dauert?' },
    { say: 'Etwa zwanzig Minuten. Bringen Sie Ihren Pass und den Mietvertrag mit.', task: 'Say you have both with you and thank him.', need: [['dabei', 'dabei|mitgebracht|habe'], ['Dank', 'dank']], model: 'Beides habe ich dabei. Vielen Dank für die Auskunft!' }
  ] },
sc33: { level: 'B1', title: 'Pläne fürs Wochenende', place: 'Freitag nach der Arbeit', setting: 'Dein Kollege Felix fragt, was du am Wochenende vorhast.',
  you: 'Du', them: 'Felix',
  useful: ['Ich habe vor, … zu …', 'Ich habe keine Lust, … zu …', 'Hast du Lust, … zu …?', 'Es macht Spaß, … zu …'],
  turns: [
    { say: 'Und, was hast du am Wochenende vor?', task: 'Say what you plan (vorhaben … zu).', need: [['vorhaben', 'habe vor|vorhabe|habe ich vor'], ['zu', ' zu ']], model: 'Ich habe vor, am Samstag in den Bergen zu wandern.' },
    { say: 'Cool! Und am Sonntag?', task: 'Say you don\'t feel like doing anything (keine Lust … zu).', need: [['keine Lust', 'keine lust'], ['zu', ' zu ']], model: 'Am Sonntag habe ich keine Lust, viel zu machen. Ich will mich nur entspannen.' },
    { say: 'Verstehe ich. Ich fange gerade an, Klettern zu lernen.', task: 'Say it sounds fun and ask if he feels like going together sometime.', need: [['Spaß', 'spaß|spass|toll|cool|super'], ['Lust zu', 'hast du lust|lust']], model: 'Das macht bestimmt Spaß! Hast du Lust, mal zusammen klettern zu gehen?' },
    { say: 'Gern! Nächste Woche vielleicht?', task: 'Agree and say you will try not to forget (vergessen … zu).', need: [['Zustimmung', 'gern|gut|ja|klar'], ['vergessen', 'vergessen|erinnern|denke dran|denke daran']], model: 'Ja, gern! Ich versuche, es nicht zu vergessen.' }
  ] },
sc34: { level: 'B1', title: 'Im Elektronikgeschäft', place: 'Elektronikmarkt', setting: 'Du suchst einen neuen Laptop für die Arbeit. Der Verkäufer fragt, was du brauchst.',
  you: 'Kunde / Kundin', them: 'Verkäufer',
  useful: ['Ich suche einen Laptop, der …', 'Ich brauche etwas, mit dem ich …', 'Der, den Sie mir gezeigt haben, …', 'Haben Sie auch einen, der …?'],
  turns: [
    { say: 'Kann ich Ihnen helfen?', task: 'Say you are looking for a laptop that is light (relative clause).', need: [['Laptop', 'laptop|notebook|computer'], ['Relativsatz', 'der |das ']], model: 'Ja, ich suche einen Laptop, der leicht ist und lange hält.' },
    { say: 'Wofür brauchen Sie ihn?', task: 'Say: for work, with which you do simulations (mit dem).', need: [['mit dem', 'mit dem'], ['Arbeit', 'arbeit|simulation|programm|beruf']], model: 'Für die Arbeit. Ich brauche ein Gerät, mit dem ich Simulationen machen kann.' },
    { say: 'Dann empfehle ich dieses Modell. Der Akku hält zwölf Stunden.', task: 'Ask if there is one that is cheaper (relative clause).', need: [['günstiger', 'günstiger|guenstiger|billiger'], ['Relativsatz', 'einen, der|einen der|eins, das|eins das|der ']], model: 'Haben Sie auch einen, der etwas günstiger ist?' },
    { say: 'Ja, der hier ist im Angebot, aber er hat weniger Speicher.', task: 'Decide: you take the one he showed you first (den …).', need: [['nehme', 'nehme|kaufe'], ['den', 'den ']], model: 'Dann nehme ich doch den, den Sie mir zuerst gezeigt haben.' }
  ] },
sc35: { level: 'B1', title: 'Meine Stadt zeigen', place: 'München, Marienplatz', setting: 'Eine Freundin aus Schweden besucht dich. Du zeigst ihr deine Lieblingsorte.',
  you: 'Gastgeber(in)', them: 'Emma',
  useful: ['Das ist der Platz, wo …', 'Das ist das Café, in dem …', 'Das ist der Markt, auf dem …', 'Das Beste, was …'],
  turns: [
    { say: 'Wow, hier ist viel los! Wo sind wir?', task: 'Say this is the square where everyone meets (wo).', need: [['Platz', 'platz|marienplatz'], ['wo', 'wo ']], model: 'Das ist der Marienplatz, wo sich alle treffen.' },
    { say: 'Und was ist das dort?', task: 'Say it is the market where you buy fresh fruit (auf dem / wo).', need: [['Markt', 'markt'], ['Relativsatz', 'auf dem|wo ']], model: 'Das ist der Viktualienmarkt, auf dem ich oft frisches Obst kaufe.' },
    { say: 'Hast du hier ein Lieblingscafé?', task: 'Point out the café in which you often learn German (in dem).', need: [['in dem', 'in dem|wo '], ['Café', 'café|cafe']], model: 'Ja, da drüben ist das Café, in dem ich oft Deutsch lerne.' },
    { say: 'Was sollte ich in München unbedingt machen?', task: 'Say the best thing that you know is the beer garden (das Beste, was …).', need: [['was', 'was '], ['Biergarten', 'biergarten']], model: 'Das Beste, was ich kenne, ist ein Abend im Biergarten.' }
  ] },
sc36: { level: 'B1', title: 'Über den Lebenslauf sprechen', place: 'Vorstellungsgespräch', setting: 'Die Personalerin geht mit dir deinen Lebenslauf durch.',
  you: 'Bewerber(in)', them: 'Frau Berger',
  useful: ['Als ich … war, …', 'Nachdem ich … hatte, …', 'Während des Studiums …', 'Seit … arbeite ich …'],
  turns: [
    { say: 'Erzählen Sie mal: Wo sind Sie aufgewachsen?', task: 'Say where you grew up and what you wanted to be as a child (als).', need: [['aufgewachsen', 'aufgewachsen|geboren'], ['als', 'als ich']], model: 'Ich bin in Chennai aufgewachsen. Als ich ein Kind war, wollte ich Ingenieur werden.' },
    { say: 'Und was haben Sie nach der Schule gemacht?', task: 'Say what you did after finishing school (nachdem + Plusquamperfekt).', need: [['nachdem', 'nachdem'], ['Plusquamperfekt', 'hatte']], model: 'Nachdem ich die Schule abgeschlossen hatte, habe ich Elektrotechnik studiert.' },
    { say: 'Haben Sie während des Studiums schon gearbeitet?', task: 'Say what you did while studying (während).', need: [['während', 'während|waehrend'], ['Arbeit', 'praktikum|gearbeitet|job|werkstudent']], model: 'Ja, während ich studiert habe, habe ich ein Praktikum gemacht.' },
    { say: 'Und seit wann sind Sie in Deutschland?', task: 'Say since when, and what you have done since then (seit / seitdem).', need: [['seit', 'seit'], ['Jahr', 'jahr|20']], model: 'Seit 2024. Seitdem lerne ich Deutsch und habe meinen Master gemacht.' }
  ] },
sc37: { level: 'B1', title: 'Warum lernst du Deutsch?', place: 'Pause im Deutschkurs', setting: 'Eine neue Kursteilnehmerin fragt dich nach deinen Zielen.',
  you: 'Kursteilnehmer(in)', them: 'Olga',
  useful: ['Ich lerne Deutsch, um … zu …', '…, damit …', 'Wozu …?', 'Ich übe jeden Tag, damit …'],
  turns: [
    { say: 'Warum lernst du eigentlich Deutsch?', task: 'Give your goal with um … zu.', need: [['um', 'um '], ['zu', ' zu ']], model: 'Ich lerne Deutsch, um als Ingenieur in Deutschland zu arbeiten.' },
    { say: 'Und wie lernst du zu Hause?', task: 'Say you use an app every day so that you don\'t forget words (damit).', need: [['damit', 'damit'], ['App / jeden Tag', 'app|jeden tag|täglich|taeglich']], model: 'Ich benutze jeden Tag eine App, damit ich die Wörter nicht vergesse.' },
    { say: 'Gute Idee. Ich habe Angst vor der Sprechprüfung.', task: 'Suggest practising together so that you both get more confident (damit / um … zu).', need: [['Vorschlag', 'wir könnten|wir koennten|lass uns|sollen wir|wollen wir'], ['Zweck', 'damit|um ']], model: 'Wir könnten zusammen üben, damit wir beide sicherer werden.' },
    { say: 'Super! Wann hast du Zeit?', task: 'Suggest a day and say why it suits you.', need: [['Tag', 'montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|morgen'], ['Grund', 'weil|da |denn|um ']], model: 'Am Mittwoch nach dem Kurs, weil ich da keine Schicht habe.' }
  ] },
sc38: { level: 'B1', title: 'Homeoffice oder Büro?', place: 'Teammeeting', setting: 'Dein Team diskutiert, wie viele Tage man im Homeoffice arbeiten darf. Die Teamleiterin fragt nach deiner Meinung.',
  you: 'Mitarbeiter(in)', them: 'Teamleiterin Frau Roth',
  useful: ['Einerseits …, andererseits …', 'sowohl … als auch …', 'nicht nur …, sondern auch …', 'Je …, desto …'],
  turns: [
    { say: 'Was halten Sie vom Homeoffice?', task: 'Give a balanced opinion with einerseits … andererseits.', need: [['einerseits', 'einerseits'], ['andererseits', 'andererseits']], model: 'Einerseits spare ich Zeit, andererseits sehe ich das Team seltener.' },
    { say: 'Was ist für Sie im Büro besser?', task: 'Say: not only … but also (nicht nur … sondern auch).', need: [['nicht nur', 'nicht nur'], ['sondern (auch)', 'sondern']], model: 'Im Büro kann ich nicht nur schneller Fragen stellen, sondern lerne auch die Kollegen besser kennen.' },
    { say: 'Und was brauchen Sie zu Hause?', task: 'Say you need both a good chair and a second screen (sowohl … als auch).', need: [['sowohl', 'sowohl'], ['als auch', 'als auch']], model: 'Ich brauche sowohl einen guten Stuhl als auch einen zweiten Bildschirm.' },
    { say: 'Wie viele Tage Homeoffice wären ideal?', task: 'Suggest a number and justify with je … desto.', need: [['je', 'je '], ['desto', 'desto|umso']], model: 'Zwei Tage. Je besser die Mischung ist, desto zufriedener ist das Team.' }
  ] },
sc39: { level: 'B1', title: 'Einen Termin verschieben', place: 'Telefon', setting: 'Du hast morgen einen Termin bei einer Beraterin der Arbeitsagentur, kannst aber wegen einer Schicht nicht kommen.',
  you: 'Kunde / Kundin', them: 'Frau Huber, Beraterin',
  useful: ['Wegen meiner Arbeit …', 'Könnten wir den Termin verschieben?', 'Ab Montag habe ich …', 'innerhalb der nächsten Woche'],
  turns: [
    { say: 'Huber, guten Tag.', task: 'Say who you are and that you can\'t come tomorrow because of your shift (wegen + Genitiv).', need: [['wegen', 'wegen'], ['Schicht / Arbeit', 'schicht|arbeit|dienst']], model: 'Guten Tag, hier ist Murugesan. Wegen meiner Schicht kann ich morgen leider nicht kommen.' },
    { say: 'Kein Problem. Wann hätten Sie denn Zeit?', task: 'Say from Monday you are free in the mornings (ab).', need: [['ab', 'ab '], ['vormittags', 'vormittag|morgens|früh|frueh']], model: 'Ab Montag habe ich vormittags Zeit.' },
    { say: 'Am Dienstag um zehn wäre etwas frei.', task: 'Accept and ask if you should send documents beforehand (vorher).', need: [['Zustimmung', 'passt|gut|gern|ja'], ['vorher', 'vorher|vorab']], model: 'Das passt gut. Soll ich Ihnen die Unterlagen vorher schicken?' },
    { say: 'Ja, bitte innerhalb der nächsten drei Tage.', task: 'Confirm and repeat the deadline (spätestens / innerhalb).', need: [['Frist', 'spätestens|spaetestens|innerhalb|bis'], ['Dank', 'dank']], model: 'Gut, ich schicke sie spätestens am Freitag. Vielen Dank!' }
  ] },
sc40: { level: 'B1', title: 'Im Restaurant', place: 'Wirtshaus in München', setting: 'Du gehst mit einem Kollegen aus Indien essen. Du bestellst und empfiehlst etwas.',
  you: 'Gast', them: 'Kellnerin',
  useful: ['Was ist die Spezialität des Hauses?', 'Ich hätte gern …', 'Das schmeckt hier am besten.', 'Zusammen, bitte.'],
  turns: [
    { say: 'Grüß Gott! Was darf ich Ihnen bringen?', task: 'Ask for the house speciality (Genitiv).', need: [['Spezialität', 'spezialität|spezialitaet'], ['des Hauses', 'des hauses']], model: 'Grüß Gott! Was ist die Spezialität des Hauses?' },
    { say: 'Der Schweinebraten mit Knödeln. Aber wir haben auch frische Käsespätzle.', task: 'Order the Käsespätzle and a cold drink (adjective without article).', need: [['hätte gern', 'hätte gern|haette gern|nehme|möchte|moechte'], ['kalt', 'kaltes|kalte|kalten']], model: 'Ich hätte gern die Käsespätzle und ein kaltes Wasser, bitte.' },
    { say: 'Und Ihr Kollege?', task: 'Recommend the roast to your colleague (am besten / das beste).', need: [['Superlativ', 'am besten|das beste|der beste|am leckersten']], model: 'Er nimmt den Schweinebraten. Der schmeckt hier am besten.' },
    { say: 'Hat es Ihnen geschmeckt? Zusammen oder getrennt?', task: 'Say it was delicious and pay together.', need: [['lecker', 'lecker|sehr gut|ausgezeichnet'], ['zusammen', 'zusammen']], model: 'Es war sehr lecker, danke! Zusammen, bitte.' }
  ] },
sc41: { level: 'B1', title: 'Über eine Nachricht sprechen', place: 'Kaffeeküche', setting: 'Deine Kollegin hat in der Zeitung etwas über steigende Mieten gelesen.',
  you: 'Kollege / Kollegin', them: 'Anna',
  useful: ['Laut dem Bericht …', 'die steigenden Mieten', 'Ich habe gelesen, dass …', 'Meiner Meinung nach …'],
  turns: [
    { say: 'Hast du gelesen? Die Mieten in München sind schon wieder gestiegen.', task: 'Say you read it too and mention the rising rents (die steigenden Mieten).', need: [['gelesen', 'gelesen|gehört|gesehen'], ['steigend', 'steigend']], model: 'Ja, ich habe es auch gelesen. Die steigenden Mieten sind ein großes Problem.' },
    { say: 'Laut dem Bericht zahlt man jetzt über zwanzig Euro pro Quadratmeter.', task: 'React and say what you pay (laut / ungefähr).', need: [['Reaktion', 'wahnsinn|krass|unglaublich|teuer|echt'], ['Zahl', 'euro|zahle|bezahle']], model: 'Wahnsinn! Ich zahle zum Glück nur ungefähr fünfzehn Euro.' },
    { say: 'Was sollte die Stadt deiner Meinung nach tun?', task: 'Give your opinion (meiner Meinung nach + sollte).', need: [['Meinung', 'meiner meinung nach|ich finde|ich denke'], ['sollte', 'sollte|müsste|muesste']], model: 'Meiner Meinung nach sollte die Stadt mehr bezahlbare Wohnungen bauen.' },
    { say: 'Ja, aber das dauert Jahre …', task: 'Agree partly with zwar … aber.', need: [['zwar', 'zwar'], ['aber', 'aber']], model: 'Das stimmt zwar, aber irgendwann muss man anfangen.' }
  ] },
sc42: { level: 'B1', title: 'Ein Abschiedsfest planen', place: 'Prüfungsformat B1: Gemeinsam etwas planen', setting: 'Eure Kursleiterin geht in Rente. Ihr plant zu zweit ein kleines Abschiedsfest: wann, wo, Essen, Geschenk.',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Wie wäre es mit …?', 'Ich schlage vor, dass …', 'Das ist eine gute Idee, aber …', 'Also, wir machen …'],
  turns: [
    { say: 'Frau Schneider geht nächsten Monat in Rente. Wann sollen wir das Fest machen?', task: 'Suggest a day and give a reason.', need: [['Vorschlag', 'wie wäre es|wie waere es|ich schlage|wir könnten|wir koennten|lass uns'], ['Grund', 'weil|da |denn']], model: 'Wie wäre es mit dem letzten Kurstag, weil dann alle da sind?' },
    { say: 'Gut. Und wo? Im Kursraum ist es ein bisschen langweilig.', task: 'Suggest a place (Relativsatz: ein Café, in dem / wo …).', need: [['Ort', 'café|cafe|restaurant|biergarten|park'], ['Relativsatz', 'in dem|wo |das ']], model: 'Wir könnten in das Café gehen, in dem wir oft nach dem Kurs sitzen.' },
    { say: 'Gute Idee! Sollen wir Essen mitbringen oder bestellen?', task: 'Give your opinion with einerseits … andererseits, then decide.', need: [['abwägen', 'einerseits|andererseits|zwar'], ['Entscheidung', 'bestellen|mitbringen|kochen']], model: 'Einerseits ist Bestellen einfacher, andererseits ist Mitbringen persönlicher. Ich würde vorschlagen, dass jeder etwas mitbringt.' },
    { say: 'Okay. Und was schenken wir ihr?', task: 'Suggest a present so that she remembers the course (damit / um … zu).', need: [['Geschenk', 'buch|blumen|gutschein|album|foto|karte'], ['Zweck', 'damit|um ']], model: 'Ein Fotoalbum mit Bildern vom Kurs, damit sie sich an uns erinnert.' },
    { say: 'Perfekt. Fassen wir zusammen?', task: 'Sum up the plan.', need: [['Zusammenfassung', 'also|zusammengefasst'], ['Café', 'café|cafe'], ['Fotoalbum', 'album|foto']], model: 'Also: Wir feiern am letzten Kurstag im Café, jeder bringt etwas zu essen mit, und wir schenken ihr ein Fotoalbum.' }
  ] },
sc43: { level: 'B2', title: 'Im Meeting eine Entscheidung treffen', place: 'Teammeeting', setting: 'Ihr müsst entscheiden, welche Software im Projekt zum Einsatz kommt. Die Teamleiterin fragt dich.',
  you: 'Mitarbeiter(in)', them: 'Frau Roth, Teamleiterin',
  useful: ['Wir sollten auch … in Betracht ziehen.', '… kommt für mich nicht in Frage, weil …', 'Wir müssen bis … eine Entscheidung treffen.', 'Die Firma könnte … zur Verfügung stellen.'],
  turns: [
    { say: 'Wir haben zwei Angebote für die Software. Was denken Sie?', task: 'Say we should also consider a third option (in Betracht ziehen).', need: [['in Betracht ziehen', 'in betracht']], model: 'Ich finde, wir sollten auch eine dritte Lösung in Betracht ziehen.' },
    { say: 'Welche denn?', task: 'Suggest an open-source solution and say the cheap offer is not an option (in Frage kommen).', need: [['in Frage', 'in frage'], ['Grund', 'weil|da |denn']], model: 'Eine Open-Source-Lösung. Das billige Angebot kommt für mich nicht in Frage, weil der Support fehlt.' },
    { say: 'Gut. Aber wer kümmert sich um die Einführung?', task: 'Say the IT department could provide a person (zur Verfügung stellen).', need: [['zur Verfügung', 'zur verfügung|zur verfuegung']], model: 'Die IT-Abteilung könnte uns eine Person zur Verfügung stellen.' },
    { say: 'Okay. Bis wann brauchen wir eine Entscheidung?', task: 'Say we must make the decision by Friday (eine Entscheidung treffen).', need: [['Entscheidung treffen', 'entscheidung treffen|entscheidung getroffen|entscheidung bis'], ['Termin', 'freitag|ende der woche|montag']], model: 'Wir sollten die Entscheidung bis Freitag treffen.' }
  ] },
sc44: { level: 'B2', title: 'Wo bleibt der Kollege?', place: 'Büro, kurz vor dem Meeting', setting: 'Dein Kollege Jonas ist nicht da, und das Meeting beginnt gleich. Ihr überlegt, was los sein könnte.',
  you: 'Kollege / Kollegin', them: 'Mira',
  useful: ['Er muss … haben.', 'Er dürfte … sein.', 'Er könnte … haben.', 'Er wird wohl …'],
  turns: [
    { say: 'Wo ist Jonas? Das Meeting fängt in fünf Minuten an.', task: 'Guess: he is probably stuck in traffic (dürfte).', need: [['dürfte', 'dürfte|duerfte'], ['Stau', 'stau|verkehr|unterwegs']], model: 'Er dürfte im Stau stehen.' },
    { say: 'Aber er fährt doch immer mit der S-Bahn.', task: 'Guess: then the S-Bahn might have a delay (könnte).', need: [['könnte', 'könnte|koennte|kann'], ['Verspätung', 'verspätung|verspaetung|ausgefallen|streik']], model: 'Dann könnte die S-Bahn Verspätung haben.' },
    { say: 'Hm, seine Jacke hängt aber schon hier!', task: 'Be almost sure: he must already be here (muss … sein).', need: [['muss', 'muss'], ['sein', 'sein']], model: 'Dann muss er schon im Haus sein.' },
    { say: 'Ah, und sein Kalender zeigt: 9 Uhr, Raum 3.', task: 'Guess with Futur II: he will have confused the rooms.', need: [['wird', 'wird'], ['Futur II', 'verwechselt haben|vergessen haben|falsch|haben']], model: 'Er wird die Räume verwechselt haben. Ich schaue schnell in Raum 3.' }
  ] },
sc45: { level: 'B2', title: 'Neue Kolleginnen und Kollegen vorstellen', place: 'Willkommensrunde', setting: 'Ein neuer Werkstudent fragt dich, wer im Team was macht.',
  you: 'Mitarbeiter(in)', them: 'Leon, Werkstudent',
  useful: ['Das ist …, dessen / deren …', 'Wer Fragen zu … hat, …', 'Das ist alles, was …', 'Sie ist die Person, mit der …'],
  turns: [
    { say: 'Wer ist die Frau am Fenster?', task: 'Introduce her with deren (her project …).', need: [['deren', 'deren']], model: 'Das ist Frau Klein, deren Projekt gerade einen Preis gewonnen hat.' },
    { say: 'Und der Mann daneben?', task: 'Introduce him with dessen.', need: [['dessen', 'dessen']], model: 'Das ist Herr Yilmaz, dessen Team die Software entwickelt.' },
    { say: 'Wen frage ich, wenn mein Laptop nicht funktioniert?', task: 'Answer with wer … (der): whoever has IT problems calls …', need: [['wer', 'wer '], ['IT', 'it|technik|helpdesk|support']], model: 'Wer Probleme mit dem Laptop hat, ruft den IT-Support an.' },
    { say: 'Danke, das hilft!', task: 'Say that is all you know so far (alles, was).', need: [['alles, was', 'alles was|alles, was']], model: 'Gern, das ist alles, was ich bisher weiß.' }
  ] },
sc46: { level: 'B2', title: 'Formelles Telefonat mit der Versicherung', place: 'Telefon, Versicherung', setting: 'Ein Sturm hat dein Fahrrad im Hof beschädigt. Du rufst bei deiner Hausratversicherung an.',
  you: 'Versicherte(r)', them: 'Herr Sommer, Schadenabteilung',
  useful: ['Ich rufe bezüglich … an.', 'Infolge des Sturms …', 'Laut meinem Vertrag …', 'Innerhalb welcher Frist …?'],
  turns: [
    { say: 'Schadenabteilung, Sommer. Wie kann ich helfen?', task: 'Say you are calling regarding damage (bezüglich).', need: [['bezüglich', 'bezüglich|bezueglich|wegen'], ['Schaden', 'schaden|beschädig|beschaedig']], model: 'Guten Tag, ich rufe bezüglich eines Schadens an meinem Fahrrad an.' },
    { say: 'Was ist passiert?', task: 'Explain: as a result of the storm, a tree fell on it (infolge).', need: [['infolge', 'infolge|aufgrund|wegen'], ['Sturm', 'sturm|unwetter']], model: 'Infolge des Sturms ist ein Ast auf mein Fahrrad gefallen.' },
    { say: 'Haben Sie Fotos vom Schaden?', task: 'Say yes and ask if it is covered according to your contract (laut).', need: [['laut', 'laut|gemäß|gemaess'], ['Vertrag', 'vertrag|police|versichert']], model: 'Ja. Ist das laut meinem Vertrag versichert?' },
    { say: 'Ja, das ist abgedeckt. Schicken Sie uns bitte die Fotos und die Rechnung.', task: 'Ask within which period you must send them (innerhalb).', need: [['innerhalb', 'innerhalb|bis wann|frist']], model: 'Gern. Innerhalb welcher Frist muss ich die Unterlagen schicken?' }
  ] },
sc47: { level: 'B2', title: 'Feedbackgespräch mit der Chefin', place: 'Jahresgespräch', setting: 'In deinem Jahresgespräch sprichst du mit deiner Chefin über das letzte Jahr und deine Ziele.',
  you: 'Mitarbeiter(in)', them: 'Frau Albrecht',
  useful: ['Ich bin zufrieden mit …', 'Besonders stolz bin ich auf …', 'Ich habe großes Interesse an …', 'Ich wäre bereit zu …'],
  turns: [
    { say: 'Wie zufrieden sind Sie mit dem letzten Jahr?', task: 'Say you are mostly satisfied with your work (zufrieden mit).', need: [['zufrieden mit', 'zufrieden mit']], model: 'Ich bin insgesamt sehr zufrieden mit meiner Arbeit.' },
    { say: 'Worauf sind Sie besonders stolz?', task: 'Name something you are proud of (stolz auf).', need: [['stolz auf', 'stolz auf|stolz bin ich auf|stolz']], model: 'Besonders stolz bin ich auf das Simulationsprojekt, das wir pünktlich abgeschlossen haben.' },
    { say: 'Und was möchten Sie im nächsten Jahr machen?', task: 'Say you are very interested in a new area (Interesse an).', need: [['Interesse an', 'interesse an|interessiert an']], model: 'Ich habe großes Interesse an Projekten mit Wärmepumpen.' },
    { say: 'Dafür bräuchten Sie aber eine Weiterbildung.', task: 'Say you would be ready for it (bereit zu).', need: [['bereit', 'bereit']], model: 'Dazu wäre ich gern bereit, auch am Wochenende.' }
  ] },
sc48: { level: 'B2', title: 'Beschwerde: Der Internetanschluss funktioniert nicht', place: 'Telefon, Kundenservice', setting: 'Seit einer Woche funktioniert dein Internet zu Hause kaum. Du arbeitest im Homeoffice und beschwerst dich.',
  you: 'Kunde / Kundin', them: 'Frau Weiß, Kundenservice',
  useful: ['Ich wende mich an Sie, weil …', 'Das hat zur Folge, dass …', 'Ich erwarte, dass …', 'Ansonsten sehe ich mich gezwungen, …'],
  turns: [
    { say: 'Kundenservice, Weiß. Was kann ich für Sie tun?', task: 'Say you are calling because your internet has hardly worked for a week.', need: [['seit', 'seit'], ['Internet', 'internet|anschluss|verbindung']], model: 'Guten Tag, ich rufe an, weil mein Internet seit einer Woche kaum funktioniert.' },
    { say: 'Das tut mir leid. Haben Sie den Router schon neu gestartet?', task: 'Say yes, several times, and explain the consequence for your work (Das hat zur Folge, dass …).', need: [['ja', 'ja|mehrmals|schon'], ['Folge', 'zur folge|deshalb|dadurch|deswegen']], model: 'Ja, mehrmals. Das hat zur Folge, dass ich im Homeoffice nicht arbeiten kann.' },
    { say: 'Ein Techniker könnte in zwei Wochen kommen.', task: 'Say that is too late and demand a faster solution politely but clearly.', need: [['zu spät', 'zu spät|zu spaet|zu lange'], ['Forderung', 'erwarte|bitte sie|muss|schneller|diese woche']], model: 'Das ist zu spät. Ich erwarte, dass das Problem noch diese Woche gelöst wird.' },
    { say: 'Ich schaue, was ich tun kann. Möchten Sie noch etwas sagen?', task: 'Ask for a reduction of this month\'s fee (Gutschrift / Erstattung).', need: [['Gutschrift', 'gutschrift|erstatt|reduz|preisminderung|zurück'], ['Monat', 'monat|woche|zeit']], model: 'Ja, ich bitte um eine Gutschrift für die Zeit ohne Internet.' }
  ] },
sc49: { level: 'B2', title: 'Meinung vertreten: Vier-Tage-Woche', place: 'Diskussion mit einer Kollegin', setting: 'In der Mittagspause diskutiert ihr, ob eure Firma die Vier-Tage-Woche einführen sollte.',
  you: 'Du', them: 'Sophie',
  useful: ['Ich bin der Ansicht, dass …', 'Dafür spricht, dass …', 'Dagegen spricht allerdings, dass …', 'Zusammenfassend …'],
  turns: [
    { say: 'Was hältst du eigentlich von der Vier-Tage-Woche?', task: 'Give your opinion (Ich bin der Ansicht, dass …).', need: [['Ansicht / Meinung', 'ansicht|meiner meinung|ich finde|ich halte']], model: 'Ich bin der Ansicht, dass sie für viele Teams gut funktionieren würde.' },
    { say: 'Warum?', task: 'Give an argument for it (Dafür spricht, dass …).', need: [['dafür', 'dafür spricht|ein argument|vorteil']], model: 'Dafür spricht, dass die Leute motivierter und seltener krank sind.' },
    { say: 'Aber unsere Kunden erwarten, dass wir jeden Tag erreichbar sind.', task: 'Accept the counter-argument (Dagegen spricht allerdings …).', need: [['Gegenargument', 'dagegen|allerdings|zwar|stimmt']], model: 'Das stimmt. Dagegen spricht allerdings, dass wir am Freitag nicht erreichbar wären.' },
    { say: 'Und was wäre dann die Lösung?', task: 'Sum up with a compromise (Zusammenfassend …).', need: [['Zusammenfassung', 'zusammenfassend|alles in allem|also'], ['Kompromiss', 'abwechselnd|wechsel|dienst|kompromiss']], model: 'Zusammenfassend würde ich sagen: Vier-Tage-Woche ja, aber mit einem wechselnden Freitagsdienst.' }
  ] },
sc50: { level: 'B2', title: 'Präsentation: Mein Arbeitsplatz der Zukunft', place: 'Präsentation im Kurs', setting: 'Du hältst eine kurze Präsentation über das Thema „Wie arbeiten wir in zehn Jahren?“',
  you: 'Vortragende(r)', them: 'Kursleiterin',
  useful: ['In meiner Präsentation geht es um …', 'Ich habe sie in drei Teile gegliedert.', 'Damit komme ich zum nächsten Punkt.', 'Vielen Dank für Ihre Aufmerksamkeit.'],
  turns: [
    { say: 'Bitte, Sie können anfangen.', task: 'Open: say what your presentation is about.', need: [['Thema', 'geht es um|möchte ihnen|moechte ihnen|spreche über|spreche ueber']], model: 'In meiner Präsentation geht es um die Frage, wie wir in zehn Jahren arbeiten.' },
    { say: '(Die Gruppe hört zu.)', task: 'Give the structure in three parts.', need: [['gegliedert / Teile', 'gegliedert|drei teile|zuerst'], ['Reihenfolge', 'dann|danach|zum schluss']], model: 'Ich habe meine Präsentation in drei Teile gegliedert: zuerst die Technik, dann die Arbeitszeit und zum Schluss meine Meinung.' },
    { say: '(Sie haben den ersten Teil beendet.)', task: 'Move on to the next point.', need: [['Übergang', 'nächsten punkt|naechsten punkt|kommen wir|komme ich']], model: 'Damit komme ich zum nächsten Punkt: der Arbeitszeit.' },
    { say: '(Sie sind fertig.)', task: 'Summarise in one sentence and thank the audience.', need: [['Zusammenfassung', 'zusammen|kurz gesagt|insgesamt'], ['Dank', 'dank|aufmerksamkeit']], model: 'Ich fasse kurz zusammen: Wir werden flexibler und digitaler arbeiten. Vielen Dank für Ihre Aufmerksamkeit.' }
  ] },
sc51: { level: 'B2', title: 'Problemlösung: Teamevent mit kleinem Budget', place: 'Planungsgespräch', setting: 'Ihr sollt ein Teamevent für 20 Personen planen. Das Budget ist nur 300 Euro.',
  you: 'Teilnehmer(in) A', them: 'Teilnehmer(in) B',
  useful: ['Was halten Sie davon, wenn …?', 'Das sehe ich etwas anders, weil …', 'Wie wäre es, wenn …?', 'Dann machen wir es so: …'],
  turns: [
    { say: 'Wir haben nur 300 Euro für 20 Leute. Was machen wir?', task: 'Make a suggestion (Was halten Sie davon, wenn …?).', need: [['Vorschlag', 'was halten sie davon|wie wäre es|wie waere es|ich schlage']], model: 'Was halten Sie davon, wenn wir im Park grillen?' },
    { say: 'Grillen im Dezember? Es ist doch viel zu kalt.', task: 'Admit it and suggest something indoors.', need: [['Zustimmung', 'stimmt|recht|gut|guter punkt'], ['Alternative', 'drinnen|bowling|kochen|büro|buero|raum|escape']], model: 'Da haben Sie recht. Wie wäre es dann mit einem Kochabend im Büro?' },
    { say: 'Hm, aber dann müssen wir alles selbst organisieren.', task: 'Disagree politely and give a reason.', need: [['Widerspruch', 'sehe ich|anders|allerdings|aber'], ['Grund', 'weil|denn|da ']], model: 'Das sehe ich etwas anders, weil das gemeinsame Kochen ja schon das Event ist.' },
    { say: 'Okay, Sie haben mich überzeugt.', task: 'Agree on the result and say who does what.', need: [['Einigung', 'dann machen wir|also|einigen'], ['Aufgabe', 'ich |sie |übernehme|uebernehme|kümmere|kuemmere']], model: 'Dann machen wir es so: Ich kümmere mich um den Einkauf, und Sie verschicken die Einladung.' }
  ] }
};
