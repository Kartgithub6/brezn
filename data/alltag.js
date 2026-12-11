/* Everyday and job-interview conversations: first listen to a model dialogue (read aloud by the browser),
   then play one side yourself. Original dialogues. */
Object.assign(SCENES, {

al01: { level: 'A2', cat: 'alltag', title: 'Beim Hausarzt anrufen', place: 'Telefon, Hausarztpraxis', setting: 'Du bist seit gestern krank und rufst morgens in der Praxis an.',
  you: 'Patient(in)', them: 'Praxis Dr. Wagner',
  useful: ['Ich bin seit gestern krank.', 'Ich habe Fieber und Halsschmerzen.', 'Kann ich heute noch kommen?', 'Brauche ich eine Krankmeldung?'],
  dialog: [
    ['Praxis', 'Praxis Dr. Wagner, Sie sprechen mit Frau Lenz. Was kann ich für Sie tun?'],
    ['Patient', 'Guten Morgen, mein Name ist Ali Demir. Ich fühle mich seit gestern sehr krank. Ich habe Fieber und Halsschmerzen.'],
    ['Praxis', 'Oh, das tut mir leid. Wie hoch ist das Fieber?'],
    ['Patient', 'Heute Morgen waren es achtunddreißig Komma fünf.'],
    ['Praxis', 'Waren Sie schon einmal bei uns?'],
    ['Patient', 'Ja, ich bin schon Patient bei Ihnen.'],
    ['Praxis', 'Gut. Sie können heute um halb zwölf in die Infektsprechstunde kommen. Bitte bringen Sie Ihre Versichertenkarte mit.'],
    ['Patient', 'Super, danke. Bekomme ich auch eine Krankmeldung für meinen Arbeitgeber?'],
    ['Praxis', 'Das bespricht die Ärztin mit Ihnen. Gute Besserung!'],
    ['Patient', 'Danke, bis später. Auf Wiederhören!']
  ],
  turns: [
    { say: 'Praxis Dr. Wagner, guten Morgen. Was kann ich für Sie tun?', task: 'Give your name and say you have been ill since yesterday.', need: [['Name', 'mein name|hier ist|ich heiße|ich heisse'], ['krank', 'krank|fühle mich|fuehle mich|geht mir nicht gut']], model: 'Guten Morgen, mein Name ist Murugesan. Ich bin seit gestern krank.' },
    { say: 'Was für Beschwerden haben Sie?', task: 'Say you have a fever and a sore throat.', need: [['Fieber', 'fieber'], ['Hals / Husten', 'hals|husten|kopf']], model: 'Ich habe Fieber und Halsschmerzen.' },
    { say: 'Sie können heute um halb zwölf kommen. Passt das?', task: 'Say yes and ask what you should bring.', need: [['ja', 'ja|passt|gut'], ['mitbringen', 'mitbringen|mitnehmen|brauche ich']], model: 'Ja, das passt. Was soll ich mitbringen?' },
    { say: 'Bitte bringen Sie Ihre Versichertenkarte mit.', task: 'Ask if you can get a sick note for your employer.', need: [['Krankmeldung', 'krankmeldung|krankschreibung|attest|krankgeschrieben'], ['Arbeit', 'arbeitgeber|arbeit|chef']], model: 'Okay. Bekomme ich auch eine Krankmeldung für meinen Arbeitgeber?' },
    { say: 'Das bespricht die Ärztin mit Ihnen. Gute Besserung!', task: 'Thank her and say goodbye on the phone.', need: [['Dank', 'dank'], ['Abschied', 'wiederhören|bis später|tschüss|tschuess']], model: 'Vielen Dank, bis später. Auf Wiederhören!' }
  ] },

al02: { level: 'B1', cat: 'alltag', title: 'In der Arztpraxis: Beschwerden beschreiben', place: 'Sprechzimmer', setting: 'Du sitzt bei der Ärztin und beschreibst, was dir fehlt.',
  you: 'Patient(in)', them: 'Dr. Wagner',
  useful: ['Ich habe seit … Tagen …', 'Gestern hatte ich … Grad Fieber.', 'Muss ich … nehmen?', 'Wie lange soll ich zu Hause bleiben?'],
  dialog: [
    ['Ärztin', 'Guten Tag, Herr Demir. Was führt Sie zu mir?'],
    ['Patient', 'Ich habe seit drei Tagen starken Husten, und nachts kann ich kaum schlafen.'],
    ['Ärztin', 'Haben Sie auch Fieber?'],
    ['Patient', 'Gestern hatte ich achtunddreißig Grad, heute ist es etwas besser.'],
    ['Ärztin', 'Nehmen Sie schon Medikamente?'],
    ['Patient', 'Nur einen Hustensaft aus der Apotheke.'],
    ['Ärztin', 'Ich höre Sie kurz ab. Atmen Sie bitte tief ein … und aus. Die Lunge klingt gut. Es ist eine leichte Bronchitis.'],
    ['Patient', 'Muss ich Antibiotika nehmen?'],
    ['Ärztin', 'Nein, das ist nicht nötig. Ich schreibe Ihnen ein Spray auf, und Sie bleiben bis Freitag zu Hause. Die Krankmeldung schicken wir elektronisch an Ihre Krankenkasse.'],
    ['Patient', 'Vielen Dank. Und wenn es nicht besser wird?'],
    ['Ärztin', 'Dann kommen Sie nächste Woche wieder.']
  ],
  turns: [
    { say: 'Guten Tag! Was führt Sie zu mir?', task: 'Describe your main symptom and since when (seit).', need: [['Symptom', 'husten|fieber|schmerzen|kopf|hals|bauch'], ['seit', 'seit']], model: 'Ich habe seit drei Tagen starken Husten.' },
    { say: 'Haben Sie auch Fieber?', task: 'Say yesterday you had 38 degrees, today it is better.', need: [['hatte', 'hatte'], ['Grad', 'grad|38']], model: 'Gestern hatte ich 38 Grad, heute ist es etwas besser.' },
    { say: 'Nehmen Sie schon Medikamente?', task: 'Say only cough syrup from the pharmacy.', need: [['Medikament', 'hustensaft|tabletten|medikament|spray|tee'], ['Apotheke', 'apotheke|nur']], model: 'Nur einen Hustensaft aus der Apotheke.' },
    { say: 'Es ist eine leichte Bronchitis. Sie sollten bis Freitag zu Hause bleiben.', task: 'Ask if you need antibiotics.', need: [['Frage', 'muss ich|brauche ich|soll ich'], ['Antibiotika', 'antibiotik']], model: 'Muss ich Antibiotika nehmen?' },
    { say: 'Nein. Wenn es nicht besser wird, kommen Sie nächste Woche wieder.', task: 'Confirm and thank her.', need: [['verstanden', 'okay|gut|mache ich|verstanden|alles klar'], ['Dank', 'dank']], model: 'Alles klar, das mache ich. Vielen Dank!', tip: 'Today most practices send the sick note electronically to the health insurer (eAU). You still have to tell your employer yourself — on the first day, before work starts.' }
  ] },

al03: { level: 'A2', cat: 'alltag', title: 'In der Apotheke', place: 'Apotheke', setting: 'Du hast ein Rezept und brauchst noch etwas gegen Halsschmerzen.',
  you: 'Kunde / Kundin', them: 'Apothekerin',
  useful: ['Ich habe ein Rezept.', 'Ich brauche etwas gegen …', 'Wie oft muss ich das nehmen?', 'Kann ich mit Karte zahlen?'],
  dialog: [
    ['Apothekerin', 'Guten Tag, was darf es sein?'],
    ['Kunde', 'Hallo, ich habe hier ein Rezept. Und ich brauche noch etwas gegen Halsschmerzen.'],
    ['Apothekerin', 'Danke. Das Spray auf dem Rezept haben wir da. Für den Hals empfehle ich diese Lutschtabletten.'],
    ['Kunde', 'Wie oft muss ich die nehmen?'],
    ['Apothekerin', 'Wie auf der Packung steht: höchstens sechs am Tag. Wenn es nach drei Tagen nicht besser ist, gehen Sie bitte zum Arzt.'],
    ['Kunde', 'Okay. Und was kostet das zusammen?'],
    ['Apothekerin', 'Für das Rezept zahlen Sie fünf Euro Zuzahlung, die Tabletten kosten sieben fünfundneunzig.'],
    ['Kunde', 'Kann ich mit Karte zahlen?'],
    ['Apothekerin', 'Natürlich. Gute Besserung!']
  ],
  turns: [
    { say: 'Guten Tag, was darf es sein?', task: 'Say you have a prescription and need something for a sore throat.', need: [['Rezept', 'rezept'], ['gegen', 'gegen']], model: 'Guten Tag, ich habe ein Rezept. Und ich brauche etwas gegen Halsschmerzen.' },
    { say: 'Für den Hals empfehle ich diese Lutschtabletten.', task: 'Ask how often you have to take them.', need: [['wie oft', 'wie oft|wie viele'], ['nehmen', 'nehmen']], model: 'Wie oft muss ich die nehmen?' },
    { say: 'Höchstens sechs am Tag. Es steht auch auf der Packung.', task: 'Ask what it costs altogether.', need: [['Preis', 'kostet|kosten|preis|zahle']], model: 'Danke. Was kostet das zusammen?' },
    { say: 'Zwölf Euro fünfundneunzig mit der Zuzahlung.', task: 'Ask if you can pay by card.', need: [['Karte', 'karte|kontaktlos'], ['Frage', 'kann ich|geht']], model: 'Kann ich mit Karte zahlen?' }
  ] },

al04: { level: 'B1', cat: 'alltag', title: 'Sich beim Chef krankmelden', place: 'Telefon, frühmorgens', setting: 'Du bist krank und musst deiner Teamleiterin vor Arbeitsbeginn Bescheid sagen.',
  you: 'Mitarbeiter(in)', them: 'Frau Koch, Teamleiterin',
  useful: ['Ich kann heute leider nicht kommen, ich bin krank.', 'Ich melde mich, sobald ich beim Arzt war.', 'Könnte … das übernehmen?', 'Die Unterlagen liegen im …'],
  dialog: [
    ['Mitarbeiter', 'Guten Morgen, Frau Koch, hier ist Ali. Ich wollte Ihnen sagen, dass ich heute leider nicht kommen kann. Ich bin krank.'],
    ['Frau Koch', 'Oh, das tut mir leid. Was haben Sie denn?'],
    ['Mitarbeiter', 'Ich habe Fieber und starke Halsschmerzen. Ich gehe heute Vormittag zum Arzt.'],
    ['Frau Koch', 'Gut. Wie lange fallen Sie voraussichtlich aus?'],
    ['Mitarbeiter', 'Das weiß ich noch nicht genau. Ich melde mich, sobald ich beim Arzt war.'],
    ['Frau Koch', 'Okay. Gibt es etwas Dringendes, das jemand übernehmen muss?'],
    ['Mitarbeiter', 'Ja, um vierzehn Uhr habe ich einen Termin mit einem Kunden. Könnte Herr Brandl das übernehmen? Die Unterlagen liegen im Teamordner.'],
    ['Frau Koch', 'Ich frage ihn. Werden Sie erst mal gesund!'],
    ['Mitarbeiter', 'Danke, ich melde mich heute Mittag.']
  ],
  turns: [
    { say: 'Koch, guten Morgen.', task: 'Say who you are and that you can\'t come today because you are ill.', need: [['Name', 'hier ist|mein name|ich bin'], ['krank', 'krank']], model: 'Guten Morgen, Frau Koch, hier ist Karthik. Ich kann heute leider nicht kommen, ich bin krank.' },
    { say: 'Oh, das tut mir leid. Gehen Sie zum Arzt?', task: 'Say yes, this morning, and that you will report back as soon as you have been (sobald).', need: [['Arzt', 'arzt|ärztin|aerztin|praxis'], ['melden', 'melde|bescheid|rufe an|informiere']], model: 'Ja, heute Vormittag. Ich melde mich, sobald ich beim Arzt war.' },
    { say: 'Gibt es etwas Dringendes, das jemand übernehmen muss?', task: 'Mention a customer appointment at 2 pm and ask politely if a colleague could take it.', need: [['Termin', 'termin|meeting|besprechung'], ['höflich', 'könnte|koennte|würde|wuerde|wäre|waere']], model: 'Ja, um 14 Uhr habe ich einen Termin mit einem Kunden. Könnte Herr Brandl das übernehmen?' },
    { say: 'Ich frage ihn. Wo finden wir die Unterlagen?', task: 'Say they are in the team folder.', need: [['Ort', 'ordner|laufwerk|teams|schreibtisch'], ['liegen', 'liegen|sind|gespeichert']], model: 'Die Unterlagen liegen im Teamordner.' },
    { say: 'Danke. Werden Sie schnell gesund!', task: 'Thank her and say you will call again at noon.', need: [['Dank', 'dank'], ['melden', 'melde|rufe|bescheid']], model: 'Danke! Ich melde mich heute Mittag noch einmal.', tip: 'Call before your shift starts. Whether you need a doctor\'s note from day 1 or only later is in your contract — ask HR if unsure.' }
  ] },

al05: { level: 'A2', cat: 'alltag', title: 'An der Kasse (als Kunde)', place: 'Drogerie, Kasse', setting: 'Du kaufst ein paar Sachen und bezahlst.',
  you: 'Kunde / Kundin', them: 'Kassiererin',
  useful: ['Nein, leider nicht.', 'Nein danke, ich habe eine Tasche dabei.', 'Kann ich mit Karte zahlen?', 'Den Bon, bitte.'],
  dialog: [
    ['Kassiererin', 'Hallo! Haben Sie eine Kundenkarte?'],
    ['Kunde', 'Nein, leider nicht.'],
    ['Kassiererin', 'Brauchen Sie eine Tüte?'],
    ['Kunde', 'Nein danke, ich habe einen Rucksack dabei.'],
    ['Kassiererin', 'Das macht dann dreiundzwanzig Euro vierzig.'],
    ['Kunde', 'Kann ich mit Karte zahlen?'],
    ['Kassiererin', 'Ja, klar. Einfach ans Gerät halten. … Möchten Sie den Kassenbon?'],
    ['Kunde', 'Ja, bitte. Vielleicht muss ich etwas umtauschen.'],
    ['Kassiererin', 'Kein Problem. Mit Bon geht das innerhalb von vierzehn Tagen. Schönen Tag noch!'],
    ['Kunde', 'Danke, Ihnen auch!']
  ],
  turns: [
    { say: 'Hallo! Haben Sie eine Kundenkarte?', task: 'Say no, unfortunately not.', need: [['nein', 'nein|leider nicht|habe keine']], model: 'Nein, leider nicht.' },
    { say: 'Brauchen Sie eine Tüte?', task: 'Say no thanks, you have a backpack with you.', need: [['nein danke', 'nein danke|nein, danke|brauche keine'], ['Rucksack / Tasche', 'rucksack|tasche|dabei']], model: 'Nein danke, ich habe einen Rucksack dabei.' },
    { say: 'Das macht 23,40 Euro.', task: 'Ask if you can pay by card.', need: [['Karte', 'karte|kontaktlos|handy']], model: 'Kann ich mit Karte zahlen?' },
    { say: 'Ja, klar. Möchten Sie den Kassenbon?', task: 'Say yes — you might need to exchange something.', need: [['ja', 'ja|gern'], ['umtauschen', 'umtausch|zurückgeben|zurueckgeben']], model: 'Ja, bitte. Vielleicht muss ich etwas umtauschen.' },
    { say: 'Mit Bon geht das innerhalb von 14 Tagen. Schönen Tag noch!', task: 'Thank her and wish her the same.', need: [['Dank', 'dank'], ['Ihnen auch', 'ihnen auch|gleichfalls|ebenfalls']], model: 'Danke, Ihnen auch!' }
  ] },

al06: { level: 'B1', cat: 'alltag', title: 'An der Kasse (als Kassierer)', place: 'Drogerie, du arbeitest an der Kasse', setting: 'Eine Kundin hat eine Frage zum Preis und möchte etwas zurückgeben.',
  you: 'Kassierer(in)', them: 'Kundin',
  useful: ['Haben Sie eine Kundenkarte oder die App?', 'Zahlen Sie bar oder mit Karte?', 'Einen Moment, ich schaue kurz nach.', 'Möchten Sie das Geld zurück oder einen Gutschein?'],
  dialog: [
    ['Kassierer', 'Guten Tag! Sammeln Sie Punkte?'],
    ['Kundin', 'Ja, hier ist meine App.'],
    ['Kassierer', 'Danke. … Das macht achtzehn Euro fünfundsiebzig.'],
    ['Kundin', 'Moment, das Shampoo kostet doch nur ein Euro neunundneunzig. Am Regal stand ein Angebot.'],
    ['Kassierer', 'Oh, das schaue ich kurz nach. … Sie haben recht, das Angebot gilt diese Woche. Ich korrigiere das. Dann sind es siebzehn Euro fünfundsiebzig.'],
    ['Kundin', 'Danke! Und kann ich diese Creme zurückgeben? Ich habe sie gestern gekauft, aber es ist die falsche.'],
    ['Kassierer', 'Haben Sie den Kassenbon dabei?'],
    ['Kundin', 'Ja, hier. Die Packung ist noch zu.'],
    ['Kassierer', 'Dann ist das kein Problem. Möchten Sie das Geld zurück oder einen Gutschein?'],
    ['Kundin', 'Das Geld, bitte.'],
    ['Kassierer', 'Gern. Hier sind Ihr Bon und sechs Euro neunundvierzig. Einen schönen Tag noch!']
  ],
  turns: [
    { say: 'Hallo! Ich nehme nur diese drei Sachen.', task: 'Greet her and ask if she has a customer card or the app.', need: [['Gruß', 'hallo|guten tag|guten morgen|grüß gott|gruess gott|gruss gott'], ['Karte / App', 'karte|app|punkte']], model: 'Guten Tag! Haben Sie eine Kundenkarte oder die App?' },
    { say: 'Nein. Was macht das?', task: 'Tell her the total — 12,40 Euro — and ask how she wants to pay.', need: [['Betrag', '12|zwölf|zwoelf'], ['zahlen', 'bar oder|mit karte|wie möchten|wie moechten|zahlen']], model: 'Das macht 12,40 Euro. Zahlen Sie bar oder mit Karte?' },
    { say: 'Moment — die Zahnpasta war doch im Angebot. Am Regal stand 95 Cent.', task: 'Say politely that you will check quickly.', need: [['nachsehen', 'schaue|nachschauen|nachsehen|prüfe|pruefe|kontrolliere'], ['höflich', 'kurz|moment|gern|augenblick']], model: 'Einen Moment, ich schaue kurz nach.' },
    { say: 'Und?', task: 'Say she is right and you are correcting the price.', need: [['recht', 'recht|stimmt'], ['korrigieren', 'korrigiere|ändere|aendere|storniere']], model: 'Sie haben recht, das Angebot gilt diese Woche. Ich korrigiere den Preis.' },
    { say: 'Danke! Kann ich noch das Shampoo von gestern zurückgeben? Es ist ungeöffnet.', task: 'Ask if she has the receipt.', need: [['Bon', 'bon|kassenzettel|quittung|beleg'], ['Frage', 'haben sie|hätten sie|haetten sie']], model: 'Natürlich. Haben Sie den Kassenbon dabei?' },
    { say: 'Ja, hier.', task: 'Ask if she wants her money back or a voucher.', need: [['Geld', 'geld'], ['Gutschein', 'gutschein'], ['oder', 'oder']], model: 'Danke. Möchten Sie das Geld zurück oder einen Gutschein?' }
  ] },

al07: { level: 'A1', cat: 'alltag', title: 'Beim Bäcker', place: 'Bäckerei', setting: 'Samstagmorgen. Du kaufst Frühstück für deine Gäste.',
  you: 'Kunde / Kundin', them: 'Verkäuferin',
  useful: ['Ich hätte gern …', 'Ist der Kuchen von heute?', 'Zum Mitnehmen, bitte.', 'Stimmt so.'],
  dialog: [
    ['Verkäuferin', 'Grüß Gott! Was darf\'s sein?'],
    ['Kunde', 'Ich hätte gern vier Semmeln und eine Brezn, bitte.'],
    ['Verkäuferin', 'Gern. Sonst noch etwas?'],
    ['Kunde', 'Ja, ist der Apfelkuchen von heute?'],
    ['Verkäuferin', 'Ja, ganz frisch. Wie viele Stücke?'],
    ['Kunde', 'Zwei Stück, bitte. Zum Mitnehmen.'],
    ['Verkäuferin', 'Das macht neun Euro zwanzig.'],
    ['Kunde', 'Hier sind zehn Euro. Stimmt so.'],
    ['Verkäuferin', 'Danke schön! Schönes Wochenende!']
  ],
  turns: [
    { say: 'Grüß Gott! Was darf\'s sein?', task: 'Order four bread rolls and a pretzel.', need: [['bestellen', 'hätte gern|haette gern|möchte|moechte|nehme'], ['Semmeln / Brezn', 'semmel|brötchen|broetchen|brezn|breze|brezel']], model: 'Ich hätte gern vier Semmeln und eine Brezn, bitte.' },
    { say: 'Sonst noch etwas?', task: 'Ask if the apple cake is fresh today.', need: [['Kuchen', 'kuchen'], ['frisch', 'frisch|von heute']], model: 'Ja, ist der Apfelkuchen frisch von heute?' },
    { say: 'Ja, ganz frisch. Für hier oder zum Mitnehmen?', task: 'Say two pieces to take away.', need: [['zwei', 'zwei|2'], ['mitnehmen', 'mitnehmen']], model: 'Zwei Stück zum Mitnehmen, bitte.' },
    { say: 'Das macht 9,20 Euro.', task: 'Give 10 euros and say she can keep the change.', need: [['zehn', 'zehn|10'], ['stimmt so', 'stimmt so|passt so']], model: 'Hier sind zehn Euro. Stimmt so!' }
  ] },

al08: { level: 'A2', cat: 'alltag', title: 'Einen Tisch reservieren', place: 'Telefon, Restaurant', setting: 'Du möchtest am Samstag mit Freunden essen gehen.',
  you: 'Gast', them: 'Restaurant Isarblick',
  useful: ['Ich möchte gern einen Tisch reservieren.', 'Für vier Personen um 19 Uhr.', 'Geht ein Tisch am Fenster?', 'Auf den Namen …'],
  dialog: [
    ['Restaurant', 'Restaurant Isarblick, guten Abend.'],
    ['Gast', 'Guten Abend, ich möchte gern einen Tisch für Samstag reservieren.'],
    ['Restaurant', 'Für wie viele Personen?'],
    ['Gast', 'Für vier Personen, um neunzehn Uhr.'],
    ['Restaurant', 'Um neunzehn Uhr ist leider alles voll. Um zwanzig Uhr hätte ich noch einen Tisch.'],
    ['Gast', 'Okay, zwanzig Uhr passt auch. Geht ein Tisch am Fenster?'],
    ['Restaurant', 'Ja, das geht. Auf welchen Namen?'],
    ['Gast', 'Auf Demir. Ich buchstabiere: D, E, M, I, R.'],
    ['Restaurant', 'Prima, Herr Demir. Bis Samstag!']
  ],
  turns: [
    { say: 'Restaurant Isarblick, guten Abend.', task: 'Say you want to reserve a table for Saturday.', need: [['reservieren', 'reservieren|reservierung|tisch'], ['Samstag', 'samstag']], model: 'Guten Abend, ich möchte gern einen Tisch für Samstag reservieren.' },
    { say: 'Für wie viele Personen und um wie viel Uhr?', task: 'Say four people at 7 pm.', need: [['vier', 'vier|4'], ['Uhr', 'uhr|19|sieben']], model: 'Für vier Personen um 19 Uhr.' },
    { say: 'Um 19 Uhr ist leider alles voll. 20 Uhr wäre möglich.', task: 'Accept and ask for a table by the window.', need: [['ok', 'okay|gut|passt|in ordnung'], ['Fenster', 'fenster']], model: 'Okay, 20 Uhr passt auch. Geht ein Tisch am Fenster?' },
    { say: 'Ja, das geht. Auf welchen Namen?', task: 'Give your name and offer to spell it.', need: [['Name', 'auf den namen|auf |name']], model: 'Auf den Namen Murugesan. Ich buchstabiere: M, U, R, U, G, E, S, A, N.' }
  ] },

al09: { level: 'A2', cat: 'alltag', title: 'Ein Paket abholen', place: 'Postfiliale', setting: 'Du warst im Urlaub. Jetzt willst du ein Paket abholen.',
  you: 'Kunde / Kundin', them: 'Mitarbeiter der Post',
  useful: ['Ich möchte ein Paket abholen.', 'Hier ist die Benachrichtigung.', 'Was kann ich jetzt machen?', 'Kann ich eine Packstation nutzen?'],
  dialog: [
    ['Post', 'Der Nächste, bitte!'],
    ['Kunde', 'Guten Tag, ich möchte ein Paket abholen. Hier ist die Benachrichtigungskarte.'],
    ['Post', 'Kann ich bitte Ihren Ausweis sehen?'],
    ['Kunde', 'Hier, bitte.'],
    ['Post', 'Danke. Moment … Das Paket ist leider schon zurück an den Absender gegangen. Die Frist war sieben Tage.'],
    ['Kunde', 'Oh nein! Ich war im Urlaub. Was kann ich jetzt machen?'],
    ['Post', 'Am besten fragen Sie den Absender. Er kann es noch einmal schicken.'],
    ['Kunde', 'Okay. Kann ich in Zukunft eine Packstation als Adresse angeben?'],
    ['Post', 'Ja, dafür brauchen Sie ein Kundenkonto. Das geht online.'],
    ['Kunde', 'Super, danke für den Tipp!']
  ],
  turns: [
    { say: 'Der Nächste, bitte!', task: 'Say you want to pick up a parcel and show the notice.', need: [['Paket', 'paket'], ['abholen', 'abholen']], model: 'Guten Tag, ich möchte ein Paket abholen. Hier ist die Karte.' },
    { say: 'Ihren Ausweis, bitte.', task: 'Hand it over: "Here you are."', need: [['hier', 'hier|bitte']], model: 'Hier, bitte.' },
    { say: 'Hm, das Paket ist schon zurück an den Absender. Die Frist war sieben Tage.', task: 'Explain you were away and ask what you can do now.', need: [['Grund', 'urlaub|weg|nicht da|verreist'], ['Frage', 'was kann ich|was soll ich|was mache ich']], model: 'Oh nein, ich war im Urlaub. Was kann ich jetzt machen?' },
    { say: 'Am besten fragen Sie den Absender, ob er es noch einmal schickt.', task: 'Ask if you can use a parcel locker in future.', need: [['Packstation', 'packstation|paketstation|automat'], ['Frage', 'kann ich|ist es möglich|ist es moeglich|geht das']], model: 'Okay. Kann ich in Zukunft eine Packstation nutzen?' }
  ] },

al10: { level: 'B1', cat: 'alltag', title: 'Die Handyrechnung ist zu hoch', place: 'Telefon, Hotline', setting: 'Deine Handyrechnung ist viel höher als sonst. Du rufst die Hotline an.',
  you: 'Kunde / Kundin', them: 'Herr Yildiz, Kundenservice',
  useful: ['Meine Rechnung ist zu hoch.', 'Ich dachte, das ist inklusive.', 'Das wusste ich nicht.', 'Bekomme ich das schriftlich?'],
  dialog: [
    ['Hotline', 'Willkommen bei Mobilfunk Plus, mein Name ist Yildiz. Wie kann ich Ihnen helfen?'],
    ['Kundin', 'Guten Tag. Auf meiner letzten Rechnung stehen fünfunddreißig Euro, aber mein Tarif kostet nur fünfzehn Euro im Monat.'],
    ['Hotline', 'Darf ich Ihre Kundennummer haben?'],
    ['Kundin', 'Ja, vier vier sieben eins, zwei zwei neun null.'],
    ['Hotline', 'Danke. Ich sehe hier Kosten für Roaming in der Schweiz.'],
    ['Kundin', 'Ja, ich war ein Wochenende in Zürich. Aber ich dachte, das ist inklusive.'],
    ['Hotline', 'Leider nein. Die Schweiz gehört nicht zur EU, deshalb gilt das EU-Roaming dort nicht.'],
    ['Kundin', 'Das wusste ich nicht. Kann man da etwas machen?'],
    ['Hotline', 'Aus Kulanz kann ich Ihnen die Hälfte gutschreiben. Und für die nächste Reise empfehle ich eine Roaming-Option.'],
    ['Kundin', 'Das ist fair, danke. Bekomme ich das schriftlich?'],
    ['Hotline', 'Ja, Sie bekommen gleich eine Bestätigung per E-Mail.']
  ],
  turns: [
    { say: 'Mobilfunk Plus, wie kann ich Ihnen helfen?', task: 'Say your last bill is too high: 35 instead of 15 euros.', need: [['Rechnung', 'rechnung'], ['zu hoch', '35|zu hoch|fünfunddreißig|fuenfunddreissig']], model: 'Guten Tag. Meine letzte Rechnung ist zu hoch: 35 Euro statt 15 Euro.' },
    { say: 'Ich sehe hier Roaming-Kosten aus der Schweiz.', task: 'Say you were in Zurich but thought it was included.', need: [['dachte', 'dachte|ich glaubte'], ['inklusive', 'inklusive|inbegriffen|im tarif']], model: 'Ja, ich war in Zürich. Aber ich dachte, das ist inklusive.' },
    { say: 'Die Schweiz gehört nicht zur EU. Deshalb gilt das EU-Roaming dort nicht.', task: 'Say you didn\'t know and ask if anything can be done.', need: [['wusste', 'wusste'], ['Frage', 'kann man|können sie|koennen sie|gibt es']], model: 'Das wusste ich nicht. Kann man da etwas machen?' },
    { say: 'Ich kann Ihnen die Hälfte gutschreiben.', task: 'Accept and ask for a written confirmation.', need: [['ok', 'fair|gut|einverstanden|danke|okay'], ['schriftlich', 'schriftlich|e-mail|bestätigung|bestaetigung']], model: 'Das ist fair, danke. Bekomme ich das schriftlich?' }
  ] },

al11: { level: 'B1', cat: 'alltag', title: 'Der Nachbar ist zu laut', place: 'Treppenhaus, an der Wohnungstür', setting: 'Gestern war bei den Nachbarn bis zwei Uhr nachts laute Musik. Du sprichst es freundlich an.',
  you: 'Nachbar(in)', them: 'Herr Schäfer',
  useful: ['Entschuldigen Sie die Störung.', 'Es geht um …', 'Das kann passieren, aber …', 'Das wäre super.'],
  dialog: [
    ['Herr Schäfer', 'Ja, bitte?'],
    ['Nachbar', 'Hallo, ich wohne im zweiten Stock. Entschuldigen Sie die Störung.'],
    ['Herr Schäfer', 'Hallo. Was gibt\'s?'],
    ['Nachbar', 'Es geht um die Musik gestern Nacht. Es war bis zwei Uhr sehr laut, und ich musste heute früh arbeiten.'],
    ['Herr Schäfer', 'Oh, das tut mir leid. Wir hatten eine Geburtstagsfeier. Ich dachte, es ist nicht so laut.'],
    ['Nachbar', 'Kein Problem, das kann mal passieren. Aber ab zweiundzwanzig Uhr ist Nachtruhe.'],
    ['Herr Schäfer', 'Sie haben recht. Beim nächsten Mal sage ich vorher Bescheid.'],
    ['Nachbar', 'Das wäre super. Danke für Ihr Verständnis!']
  ],
  turns: [
    { say: 'Ja, bitte?', task: 'Say you live on the second floor and apologise for disturbing him.', need: [['Nachbar', 'stock|wohne|nachbar|etage'], ['Entschuldigung', 'entschuldig|störe|stoere|störung|stoerung']], model: 'Hallo, ich wohne im zweiten Stock. Entschuldigen Sie die Störung.' },
    { say: 'Was gibt\'s?', task: 'Say the music was very loud until 2 am last night.', need: [['laut', 'laut'], ['Zeit', 'zwei uhr|2 uhr|nacht|bis']], model: 'Die Musik war gestern Nacht bis zwei Uhr sehr laut.' },
    { say: 'Oh, das tut mir leid. Wir hatten eine Feier.', task: 'Stay friendly, but mention the quiet hours from 10 pm.', need: [['freundlich', 'kein problem|kann passieren|verstehe'], ['Nachtruhe', 'ruhe|22|zehn uhr']], model: 'Kein Problem, das kann passieren. Aber ab 22 Uhr ist Nachtruhe.' },
    { say: 'Sie haben recht. Beim nächsten Mal sage ich vorher Bescheid.', task: 'Say that would be great and thank him.', need: [['wäre', 'wäre|waere'], ['Dank', 'dank']], model: 'Das wäre super. Danke für Ihr Verständnis!' }
  ] },

al12: { level: 'B1', cat: 'alltag', title: 'Ein Konto eröffnen', place: 'Bank, Beratung', setting: 'Du möchtest bei einer Bank ein Girokonto eröffnen.',
  you: 'Kunde / Kundin', them: 'Bankberaterin',
  useful: ['Ich möchte ein Girokonto eröffnen.', 'Gibt es Kontoführungsgebühren?', 'Bekomme ich auch eine Karte?', 'Kann ich das Konto online führen?'],
  dialog: [
    ['Beraterin', 'Guten Tag, was kann ich für Sie tun?'],
    ['Kunde', 'Ich möchte ein Girokonto eröffnen.'],
    ['Beraterin', 'Gern. Haben Sie Ihren Pass und Ihre Meldebescheinigung dabei?'],
    ['Kunde', 'Ja, beides. Gibt es Kontoführungsgebühren?'],
    ['Beraterin', 'Das Konto kostet vier Euro neunzig im Monat. Wenn jeden Monat mindestens tausend Euro eingehen, ist es kostenlos.'],
    ['Kunde', 'Das passt. Bekomme ich auch eine Karte?'],
    ['Beraterin', 'Ja, die Karte kommt in etwa einer Woche per Post, die PIN kommt separat.'],
    ['Kunde', 'Und kann ich das Konto online führen?'],
    ['Beraterin', 'Natürlich, mit unserer App. Die Zugangsdaten schicken wir Ihnen auch per Post.']
  ],
  turns: [
    { say: 'Guten Tag, was kann ich für Sie tun?', task: 'Say you want to open a current account.', need: [['Konto', 'konto'], ['eröffnen', 'eröffnen|eroeffnen|aufmachen']], model: 'Guten Tag, ich möchte ein Girokonto eröffnen.' },
    { say: 'Gern. Haben Sie Ihren Pass dabei?', task: 'Say yes and ask about account fees.', need: [['ja', 'ja|hier'], ['Gebühren', 'gebühr|gebuehr|kostet|kosten']], model: 'Ja, hier ist er. Gibt es Kontoführungsgebühren?' },
    { say: 'Das Konto kostet 4,90 Euro im Monat, außer wenn mindestens 1.000 Euro eingehen.', task: 'Say that works for you and ask if you get a card.', need: [['passt', 'passt|gut|okay|in ordnung'], ['Karte', 'karte']], model: 'Das passt. Bekomme ich auch eine Karte?' },
    { say: 'Ja, die kommt in einer Woche per Post.', task: 'Ask if you can manage the account online.', need: [['online', 'online|app|handy'], ['Frage', 'kann ich|geht|gibt es']], model: 'Super. Kann ich das Konto auch online führen?' }
  ] },

al13: { level: 'A2', cat: 'alltag', title: 'Beim Friseur', place: 'Friseursalon', setting: 'Du hast einen Termin und erklärst, wie du die Haare möchtest.',
  you: 'Kunde / Kundin', them: 'Friseurin',
  useful: ['Ich habe um … Uhr einen Termin.', 'An den Seiten kurz, oben etwas länger.', 'Ja, gern.', 'Was macht das?'],
  dialog: [
    ['Friseurin', 'Hallo! Haben Sie einen Termin?'],
    ['Kunde', 'Ja, um fünfzehn Uhr, auf den Namen Demir.'],
    ['Friseurin', 'Prima, nehmen Sie Platz. Was darf ich machen?'],
    ['Kunde', 'Einmal schneiden, bitte. Hinten und an den Seiten kurz, oben etwas länger.'],
    ['Friseurin', 'Soll ich die Haare vorher waschen?'],
    ['Kunde', 'Ja, gern.'],
    ['Friseurin', 'Wie kurz an den Seiten? Mit der Maschine?'],
    ['Kunde', 'Ja, mit der Maschine, Stufe drei.'],
    ['Friseurin', 'So, fertig. Gefällt es Ihnen?'],
    ['Kunde', 'Ja, sehr gut! Was macht das?'],
    ['Friseurin', 'Das macht achtundzwanzig Euro.']
  ],
  turns: [
    { say: 'Hallo! Haben Sie einen Termin?', task: 'Say yes, at 3 pm, under your name.', need: [['Uhr', 'uhr|15|drei'], ['Name', 'namen|name']], model: 'Ja, um 15 Uhr auf den Namen Murugesan.' },
    { say: 'Was darf ich machen?', task: 'Say short at the sides, a bit longer on top.', need: [['kurz', 'kurz'], ['länger', 'länger|laenger|lang']], model: 'Bitte an den Seiten kurz und oben etwas länger.' },
    { say: 'Soll ich die Haare vorher waschen?', task: 'Say yes, please.', need: [['ja', 'ja|gern|bitte']], model: 'Ja, gern.' },
    { say: 'So, fertig. Gefällt es Ihnen?', task: 'Say you like it and ask the price.', need: [['gefällt', 'gefällt|gefaellt|sehr gut|super|toll|schön|schoen'], ['Preis', 'was macht|was kostet|kostet']], model: 'Ja, sehr gut! Was macht das?' }
  ] },

al14: { level: 'B1', cat: 'alltag', title: 'Zahnschmerzen: Notfalltermin', place: 'Telefon, Zahnarztpraxis', setting: 'Seit gestern Abend hast du starke Zahnschmerzen. Du rufst bei einem Zahnarzt an.',
  you: 'Patient(in)', them: 'Praxis Dr. Ott',
  useful: ['Ich habe starke Zahnschmerzen.', 'Kann ich heute noch kommen?', 'Unten links, vor allem beim Kauen.', 'Also um … Uhr.'],
  dialog: [
    ['Praxis', 'Zahnarztpraxis Dr. Ott, guten Morgen.'],
    ['Patient', 'Guten Morgen, ich habe seit gestern Abend starke Zahnschmerzen. Kann ich heute noch kommen?'],
    ['Praxis', 'Sind Sie schon Patient bei uns?'],
    ['Patient', 'Nein, ich bin neu in München.'],
    ['Praxis', 'Kein Problem. Wo genau tut es weh?'],
    ['Patient', 'Unten links. Beim Kauen ist es besonders schlimm, und die Wange ist ein bisschen dick.'],
    ['Praxis', 'Haben Sie Fieber?'],
    ['Patient', 'Nein.'],
    ['Praxis', 'Gut. Kommen Sie heute um zwölf Uhr fünfzehn in die Schmerzsprechstunde. Bringen Sie Ihre Versichertenkarte mit und kommen Sie zehn Minuten früher, für den Fragebogen.'],
    ['Patient', 'Vielen Dank, das ist super!']
  ],
  turns: [
    { say: 'Zahnarztpraxis Dr. Ott, guten Morgen.', task: 'Say you have bad toothache since last night and ask if you can come today.', need: [['Zahnschmerzen', 'zahn'], ['heute', 'heute']], model: 'Guten Morgen, ich habe seit gestern Abend starke Zahnschmerzen. Kann ich heute noch kommen?' },
    { say: 'Sind Sie schon Patient bei uns?', task: 'Say no, you are new.', need: [['nein', 'nein|noch nicht'], ['neu', 'neu|erste mal|ersten mal']], model: 'Nein, ich bin neu hier.' },
    { say: 'Wo genau tut es weh?', task: 'Say bottom left, especially when chewing.', need: [['Ort', 'unten|oben|links|rechts'], ['kauen', 'kauen|essen|beißen|beissen']], model: 'Unten links, vor allem beim Kauen.' },
    { say: 'Kommen Sie um 12:15 Uhr. Bitte zehn Minuten früher für den Fragebogen.', task: 'Repeat the time to confirm and thank her.', need: [['Zeit', '12|zwölf|zwoelf'], ['Dank', 'dank']], model: 'Also um 12:15 Uhr, zehn Minuten früher. Vielen Dank!' }
  ] },

al15: { level: 'B1', cat: 'alltag', title: 'Den Fitnessstudio-Vertrag kündigen', place: 'Fitnessstudio, Empfang', setting: 'Du ziehst bald um und möchtest deinen Vertrag beenden.',
  you: 'Mitglied', them: 'Mitarbeiter am Empfang',
  useful: ['Ich möchte meinen Vertrag kündigen.', 'Ich ziehe im … nach …', 'Kann ich wegen des Umzugs früher aufhören?', 'Muss ich schriftlich kündigen?'],
  dialog: [
    ['Empfang', 'Hallo, wie kann ich helfen?'],
    ['Mitglied', 'Hallo, ich möchte meinen Vertrag kündigen.'],
    ['Empfang', 'Schade! Darf ich fragen, warum?'],
    ['Mitglied', 'Ich ziehe im Februar nach Hamburg.'],
    ['Empfang', 'Verstehe. Ihr Vertrag läuft noch bis Ende März, die Kündigungsfrist ist ein Monat.'],
    ['Mitglied', 'Kann ich wegen des Umzugs früher aufhören?'],
    ['Empfang', 'Ein Recht darauf gibt es leider nicht. Aber wir kommen Ihnen entgegen: Mit einer Meldebescheinigung aus Hamburg beenden wir den Vertrag zum Umzugsdatum.'],
    ['Mitglied', 'Super, danke! Muss ich schriftlich kündigen?'],
    ['Empfang', 'Ja, per E-Mail oder über das Formular auf unserer Website. Sie bekommen dann eine Bestätigung.']
  ],
  turns: [
    { say: 'Hallo, wie kann ich helfen?', task: 'Say you want to cancel your contract.', need: [['kündigen', 'kündigen|kuendigen|kündigung|kuendigung']], model: 'Hallo, ich möchte meinen Vertrag kündigen.' },
    { say: 'Schade! Darf ich fragen, warum?', task: 'Say you are moving to Hamburg in February.', need: [['umziehen', 'ziehe|umzug|umziehen'], ['Ort / Zeit', 'hamburg|februar']], model: 'Ich ziehe im Februar nach Hamburg.' },
    { say: 'Ihr Vertrag läuft noch bis Ende März.', task: 'Ask if you can stop earlier because of the move.', need: [['früher', 'früher|frueher|vorher|eher'], ['Grund', 'wegen|weil|umzug']], model: 'Kann ich wegen des Umzugs früher aufhören?' },
    { say: 'Mit einer Meldebescheinigung aus Hamburg kommen wir Ihnen entgegen.', task: 'Thank him and ask if you must cancel in writing.', need: [['Dank', 'dank|super|toll'], ['schriftlich', 'schriftlich|e-mail|formular']], model: 'Super, danke! Muss ich schriftlich kündigen?' }
  ] },

iv01: { level: 'B2', cat: 'beruf', title: 'Vorstellungsgespräch: Motivation und Stärken', place: 'Vorstellungsgespräch, Energie-Start-up', setting: 'Die Geschäftsführerin möchte wissen, wer du bist, warum du dich bewirbst und was du kannst.',
  you: 'Bewerber(in)', them: 'Frau Albers, Geschäftsführerin',
  useful: ['Ich habe … studiert und mich auf … spezialisiert.', 'In meiner Masterarbeit habe ich …', 'Weil Ihr Unternehmen …', 'Ich neige manchmal dazu, … Deshalb …'],
  dialog: [
    ['Frau Albers', 'Schön, dass Sie da sind. Erzählen Sie uns kurz etwas über sich.'],
    ['Bewerber', 'Gern. Ich habe Energietechnik studiert und mich im Master auf Gebäudesimulation spezialisiert. In meiner Abschlussarbeit habe ich einen digitalen Zwilling für ein Mehrfamilienhaus entwickelt.'],
    ['Frau Albers', 'Warum möchten Sie bei uns arbeiten?'],
    ['Bewerber', 'Ihr Unternehmen macht genau das, was mich am meisten interessiert: Wärmepumpen und Speicher intelligent zu steuern. Ich möchte nicht nur Modelle bauen, sondern sehen, wie sie im echten Betrieb Energie sparen.'],
    ['Frau Albers', 'Was ist Ihre größte Stärke?'],
    ['Bewerber', 'Ich arbeite mich schnell in neue Werkzeuge ein und bleibe dran, bis ein Problem gelöst ist. In meiner Abschlussarbeit musste ich zum Beispiel drei verschiedene Simulationsprogramme verbinden.'],
    ['Frau Albers', 'Und eine Schwäche?'],
    ['Bewerber', 'Ich verliere mich manchmal in Details. Deshalb setze ich mir inzwischen feste Zwischenziele.'],
    ['Frau Albers', 'Wie sicher fühlen Sie sich auf Deutsch im Arbeitsalltag?'],
    ['Bewerber', 'Im Fachgespräch fühle ich mich sicher. Ich mache gerade einen B2-Berufssprachkurs und lerne jeden Tag weiter.']
  ],
  turns: [
    { say: 'Erzählen Sie uns kurz etwas über sich.', task: 'Say what you studied and what you specialised in.', need: [['studiert', 'studiert|studium|master'], ['Schwerpunkt', 'spezialisiert|schwerpunkt|fokus|bereich']], model: 'Ich habe Energietechnik studiert und mich im Master auf Gebäudesimulation spezialisiert.' },
    { say: 'Was haben Sie in Ihrer Abschlussarbeit gemacht?', task: 'Describe your thesis in one or two sentences (Perfekt).', need: [['Arbeit', 'abschlussarbeit|masterarbeit|thesis|projekt'], ['Perfekt', 'habe']], model: 'In meiner Masterarbeit habe ich einen digitalen Zwilling für ein Gebäude entwickelt und mit echten Messdaten getestet.' },
    { say: 'Warum möchten Sie bei uns arbeiten?', task: 'Give a reason connected to the company.', need: [['Grund', 'weil|da |denn'], ['Firma', 'ihr unternehmen|ihre firma|bei ihnen|ihr team|ihre produkte']], model: 'Weil Ihr Unternehmen genau das macht, was mich interessiert: Energie intelligent zu steuern.' },
    { say: 'Was ist Ihre größte Stärke?', task: 'Name a strength and give an example.', need: [['Stärke', 'stärke|staerke|ich kann|ich arbeite'], ['Beispiel', 'zum beispiel|beispielsweise|in meiner|bei meiner']], model: 'Ich arbeite mich schnell in neue Werkzeuge ein. In meiner Masterarbeit habe ich zum Beispiel drei Simulationsprogramme verbunden.' },
    { say: 'Und Ihre Schwäche?', task: 'Name a weakness and what you do about it.', need: [['Schwäche', 'manchmal|schwäche|schwaeche|neige'], ['Lösung', 'deshalb|darum|inzwischen|mittlerweile']], model: 'Ich verliere mich manchmal in Details. Deshalb setze ich mir inzwischen feste Zwischenziele.', tip: 'Prepare a 60-second "about me" in German and say it out loud ten times before the interview. It is the question that always comes first.' }
  ] },

iv02: { level: 'B2', cat: 'beruf', title: 'Vorstellungsgespräch: Fachfragen', place: 'Vorstellungsgespräch, Fachteil', setting: 'Der Teamleiter fragt nach deinem Projekt, deinen Werkzeugen und wie du Probleme löst.',
  you: 'Bewerber(in)', them: 'Herr Brandt, Teamleiter Engineering',
  useful: ['Das ist ein Modell, das …', '… für die Modelle und … für die Auswertung', 'Die größte Herausforderung war …', 'Zuerst würde ich …, dann …'],
  dialog: [
    ['Herr Brandt', 'Erklären Sie mir bitte, was ein digitaler Zwilling ist — so, dass es auch ein Kunde versteht.'],
    ['Bewerber', 'Ein digitaler Zwilling ist ein Computermodell, das sich genauso verhält wie die echte Anlage. Wenn man im Modell etwas ändert, sieht man vorher, was in der Realität passieren würde.'],
    ['Herr Brandt', 'Welche Werkzeuge haben Sie benutzt?'],
    ['Bewerber', 'Vor allem Modelica mit Dymola für die Modelle und Python für die Auswertung der Daten.'],
    ['Herr Brandt', 'Was war die größte Herausforderung?'],
    ['Bewerber', 'Die Messdaten waren nicht vollständig. Deshalb habe ich fehlende Werte geschätzt und das Modell Schritt für Schritt kalibriert.'],
    ['Herr Brandt', 'Wie würden Sie vorgehen, wenn ein Modell falsche Ergebnisse liefert?'],
    ['Bewerber', 'Zuerst würde ich die Eingangsdaten prüfen. Dann würde ich die einzelnen Teilmodelle getrennt testen, bis ich den Fehler gefunden habe.']
  ],
  turns: [
    { say: 'Erklären Sie bitte ganz einfach, woran Sie zuletzt gearbeitet haben.', task: 'Explain your main project in simple words, with a relative clause.', need: [['Erklärung', 'das ist|es ist|ein modell|ein system'], ['Relativsatz', 'das |der |die ']], model: 'Ich habe an einem digitalen Zwilling gearbeitet. Das ist ein Modell, das sich wie das echte Gebäude verhält.' },
    { say: 'Welche Werkzeuge haben Sie benutzt?', task: 'Name your tools and what you used each one for.', need: [['Tools', 'modelica|dymola|python|matlab|excel|simulink'], ['für', 'für|fuer|zur|zum']], model: 'Modelica mit Dymola für die Modelle und Python für die Auswertung.' },
    { say: 'Was war die größte Herausforderung?', task: 'Name a challenge and how you solved it.', need: [['Problem', 'problem|herausforderung|schwierig|nicht vollständig|nicht vollstaendig'], ['Lösung', 'deshalb|indem|darum|so habe ich']], model: 'Die Messdaten waren nicht vollständig. Deshalb habe ich fehlende Werte geschätzt und das Modell Schritt für Schritt kalibriert.' },
    { say: 'Wie würden Sie vorgehen, wenn ein Modell falsche Ergebnisse liefert?', task: 'Describe your steps: zuerst … dann … (with würde).', need: [['würde', 'würde|wuerde'], ['Reihenfolge', 'zuerst|als erstes|dann|danach']], model: 'Zuerst würde ich die Eingangsdaten prüfen, dann würde ich die Teilmodelle einzeln testen.' }
  ] },

iv03: { level: 'B2', cat: 'beruf', title: 'Vorstellungsgespräch: Gehalt, Start, Rückfragen', place: 'Vorstellungsgespräch, Ende', setting: 'Zum Schluss geht es um Gehalt, Starttermin und deine Fragen an die Firma.',
  you: 'Bewerber(in)', them: 'Frau Albers, Geschäftsführerin',
  useful: ['Ich stelle mir ein Jahresgehalt von … brutto vor.', 'Da bin ich aber offen.', 'Ich könnte ab dem … anfangen.', 'Wie sieht die Einarbeitung aus?'],
  dialog: [
    ['Frau Albers', 'Was sind Ihre Gehaltsvorstellungen?'],
    ['Bewerber', 'Ich habe mich über Einstiegsgehälter in der Branche informiert und stelle mir ein übliches Einstiegsgehalt vor, brutto im Jahr. Da bin ich aber offen, je nach Aufgaben und Weiterbildungsmöglichkeiten.'],
    ['Frau Albers', 'Wann könnten Sie anfangen?'],
    ['Bewerber', 'Ich habe eine Kündigungsfrist von vier Wochen, also könnte ich ab dem ersten April anfangen.'],
    ['Frau Albers', 'Haben Sie noch Fragen an uns?'],
    ['Bewerber', 'Ja, zwei. Wie sieht die Einarbeitung in den ersten Wochen aus? Und mit welchen Projekten würde ich zuerst arbeiten?'],
    ['Frau Albers', 'In den ersten vier Wochen arbeiten Sie mit einer Mentorin zusammen, danach übernehmen Sie Ihr erstes eigenes Projekt.'],
    ['Bewerber', 'Das klingt sehr gut. Wie geht es nach dem Gespräch weiter?'],
    ['Frau Albers', 'Wir melden uns bis Ende nächster Woche bei Ihnen.']
  ],
  turns: [
    { say: 'Was sind Ihre Gehaltsvorstellungen?', task: 'Name a yearly gross figure or range and say you are flexible.', need: [['brutto / Jahr', 'brutto|jahresgehalt|im jahr'], ['flexibel', 'offen|flexibel|verhandelbar|je nach']], model: 'Ich stelle mir ein übliches Einstiegsgehalt vor, brutto im Jahr. Da bin ich aber offen, je nach Aufgaben.' },
    { say: 'Wann könnten Sie anfangen?', task: 'Give your notice period and a start date.', need: [['Frist / Datum', 'kündigungsfrist|kuendigungsfrist|ab dem|ab |sofort|wochen'], ['Termin', 'könnte|koennte|april|märz|maerz|monat']], model: 'Ich habe eine Kündigungsfrist von vier Wochen, also könnte ich ab dem 1. April anfangen.' },
    { say: 'Haben Sie noch Fragen an uns?', task: 'Ask how the onboarding works.', need: [['Einarbeitung', 'einarbeitung|onboarding|ersten wochen'], ['Frage', 'wie |können sie|koennen sie']], model: 'Ja. Wie sieht die Einarbeitung in den ersten Wochen aus?' },
    { say: 'Sie arbeiten die ersten vier Wochen mit einer Mentorin zusammen.', task: 'React positively and ask about the next steps.', need: [['positiv', 'klingt gut|sehr gut|super|schön|schoen'], ['nächste Schritte', 'wie geht es|nächsten schritt|naechsten schritt|weiter']], model: 'Das klingt sehr gut. Wie geht es nach dem Gespräch weiter?', tip: 'Before the interview, look up a realistic salary range for your role in Munich and say a concrete figure. "Offen" alone sounds unprepared.' }
  ] }
});

/* categories for the Sprechen tab: alltag (everyday), beruf (work), pruefung (exam format) */
(function () {
  const cat = {
    alltag: ['sc01', 'sc03', 'sc04', 'sc05', 'sc06', 'sc08', 'sc10', 'sc23', 'sc24', 'sc28', 'sc30', 'sc31', 'sc32', 'sc33', 'sc34', 'sc35', 'sc37', 'sc39', 'sc40', 'sc41'],
    beruf: ['sc02', 'sc07', 'sc09', 'sc11', 'sc12', 'sc15', 'sc17', 'sc18', 'sc19', 'sc20', 'sc21', 'sc22', 'sc25', 'sc26', 'sc27', 'sc29', 'sc36', 'sc38'],
    pruefung: ['sx-a2', 'sx-b1', 'sx-b2', 'sc13', 'sc14', 'sc16', 'sc42']
  };
  for (const [c, ids] of Object.entries(cat)) ids.forEach(id => { if (SCENES[id] && !SCENES[id].cat) SCENES[id].cat = c; });
})();
