/* A1 — original lessons. Book references point to the same topic in the companion books. */
Object.assign(LESSONS, {

'a1-01': { level: 'A1', title: 'Ich, du, er … — Verben im Präsens', sub: 'Personal pronouns and present-tense endings',
  book: { ga: 'Kap. 1–2, S. 10–13', dg: '§6 I, S. 37' },
  concept: `<p>Every German verb has a <b>stem</b> + an <b>ending</b>. The ending shows who is doing it: <i>wohn-en → ich wohn<b>e</b>, du wohn<b>st</b></i>.</p>
  ${T(['Person|Ending|wohnen|arbeiten', 'ich|-e|wohn<b>e</b>|arbeit<b>e</b>', 'du|-st|wohn<b>st</b>|arbeit<b>est</b>', 'er / sie / es|-t|wohn<b>t</b>|arbeit<b>et</b>', 'wir|-en|wohn<b>en</b>|arbeit<b>en</b>', 'ihr|-t|wohn<b>t</b>|arbeit<b>et</b>', 'sie / Sie|-en|wohn<b>en</b>|arbeit<b>en</b>'])}
  <div class="rule"><b>sie</b> can mean <i>she</i> (sie wohn<b>t</b>) or <i>they</i> (sie wohn<b>en</b>). The verb ending tells you which. <b>Sie</b> with a capital S is the polite "you" — always with -en.</div>
  <ul><li>Stem ends in <b>-t / -d</b>: add an extra -e: <span class="ex">du arbeit<b>e</b>st, er find<b>e</b>t</span>.</li>
  <li>Stem ends in <b>-s / -ß / -z</b>: du only adds -t: <span class="ex">du heiß<b>t</b>, du sitz<b>t</b></span>.</li></ul>
  <p class="ex">Die Ingenieurin [[prüft|checks, tests|prüfen]] die Daten. Wir [[testen|to test]] heute den Motor. Herr Wang, woher kommen Sie?</p>`,
  ex: [
    mc('Wir ___ in München.', ['wohnen', 'wohnt', 'wohnst'], 0, 'wir → -en'),
    mc('Frau Weber, woher ___ Sie?', ['kommst', 'kommen', 'kommt'], 1, 'Polite <b>Sie</b> always takes -en.'),
    gap('Du ___ heute lange. (arbeiten)', 'arbeitest', 'Stem ends in -t → extra -e: du arbeit-e-st.'),
    gap('Mein Kollege ___ Tobias. (heißen)', 'heißt', 'er → -t'),
    gap('Ihr ___ Deutsch, und wir ___ Englisch. (lernen)', ['lernt', 'lernen'], 'ihr → -t, wir → -en'),
    mc('Die Ingenieurin ___ die Messwerte.', ['prüft', 'prüfen', 'prüfst'], 0, 'die Ingenieurin = sie (she) → -t'),
    ord('Wir testen heute den Motor.', 'Verb in position 2.', ['Heute testen wir den Motor']),
    wr('Auf Deutsch: <i>She works in Munich.</i>', 'Sie arbeitet in München', 'arbeiten: sie arbeit-e-t')
  ] },

'a1-02': { level: 'A1', title: 'sein, haben, möchten, mögen, wissen', sub: 'The irregular verbs you use every day',
  book: { ga: 'Kap. 3, S. 14–15', dg: '§6 V, S. 44' },
  concept: `${T(['|sein|haben|möchten|mögen|wissen', 'ich|bin|habe|möchte|mag|weiß', 'du|bist|hast|möchtest|magst|weißt', 'er/sie/es|ist|hat|möchte|mag|weiß', 'wir|sind|haben|möchten|mögen|wissen', 'ihr|seid|habt|möchtet|mögt|wisst', 'sie/Sie|sind|haben|möchten|mögen|wissen'])}
  <div class="rule"><b>möchte</b> = would like (a wish, polite). <b>mag</b> = like (a taste). <span class="ex">Ich möchte einen Kaffee. Ich mag Kaffee.</span></div>
  <p><b>wissen</b> = to know a fact. Notice: ich weiß and er weiß are the same, with no ending.</p>
  <p class="ex">Ich bin [[Ingenieur|engineer|der Ingenieur]] von Beruf. Wir haben ein Problem mit der [[Software|software|die Software]]. Weißt du, wann das [[Meeting|meeting|das Meeting]] beginnt?</p>`,
  ex: [
    gap('Ich ___ Ingenieur von Beruf.', 'bin'),
    gap('___ du heute Zeit?', 'Hast', 'haben: du hast'),
    mc('Wir ___ ein Problem mit der Software.', ['haben', 'sind', 'habt'], 0),
    mc('Die Kollegen ___ sehr nett.', ['sind', 'haben', 'seid'], 0, 'nett is an adjective → sein'),
    gap('Ihr ___ zu spät!', 'seid', 'sein: ihr seid'),
    gap('Ich ___ einen Kaffee, bitte. (möchten)', 'möchte', 'A polite wish → möchte'),
    mc('Er ___ keinen Fisch.', ['mag', 'möchtet', 'magst'], 0, 'mögen: ich mag, du magst, er mag'),
    wr('Auf Deutsch: <i>We are ready.</i>', 'Wir sind bereit||Wir sind fertig', 'bereit / fertig + sein')
  ] },

'a1-03': { level: 'A1', title: 'Verben mit Vokalwechsel', sub: 'Why it is “du fährst” but “ich fahre”',
  book: { ga: 'Kap. 4, S. 16–17', dg: '§6 II, S. 39' },
  concept: `<p>Some strong verbs change their vowel — but <b>only with du and er/sie/es</b>. All other forms are regular.</p>
  ${T(['Change|Infinitive|du|er / sie / es', 'e → i|sprechen|spr<b>i</b>chst|spr<b>i</b>cht', 'e → i|nehmen|n<b>imm</b>st|n<b>imm</b>t', 'e → ie|lesen|l<b>ie</b>st|l<b>ie</b>st', 'e → ie|sehen|s<b>ie</b>hst|s<b>ie</b>ht', 'a → ä|fahren|f<b>ä</b>hrst|f<b>ä</b>hrt', 'a → ä|schlafen|schl<b>ä</b>fst|schl<b>ä</b>ft', 'au → äu|laufen|l<b>äu</b>fst|l<b>äu</b>ft'])}
  <p>Others to know: <i>helfen (hilft), geben (gibt), essen (isst), vergessen (vergisst), treffen (trifft), empfehlen (empfiehlt), tragen (trägt), anfangen (fängt an), einladen (lädt ein)</i>.</p>
  <div class="warn">Not every verb with e or a changes: <span class="ex">gehen → er geht, machen → er macht, kaufen → er kauft</span>. Learn the strong ones as a list.</div>
  <p class="ex">Der [[Techniker|technician|der Techniker]] spricht gut Englisch. Fährst du mit der [[S-Bahn|suburban train|die S-Bahn]]?</p>`,
  ex: [
    gap('Der Techniker ___ gut Englisch. (sprechen)', 'spricht'),
    gap('___ du mit der S-Bahn zur Arbeit? (fahren)', 'Fährst'),
    mc('Sie ___ jeden Morgen die Zeitung.', ['liest', 'lest', 'lesen'], 0, 'lesen: sie liest'),
    gap('Mein Chef ___ immer den Bus. (nehmen)', 'nimmt', 'nehmen is irregular twice: n-imm-t'),
    mc('Wir ___ heute Abend einen Film.', ['sehen', 'sieht', 'siehst'], 0, 'The vowel only changes with du and er/sie/es.'),
    gap('Du ___ immer dein Passwort! (vergessen)', 'vergisst'),
    mc('Er ___ nach Hause.', ['geht', 'giht', 'gäht'], 0, 'gehen does not change its vowel.'),
    wr('Auf Deutsch: <i>He helps me.</i>', 'Er hilft mir', 'helfen → er hilft (+ Dativ: mir)')
  ] },

'a1-04': { level: 'A1', title: 'Modalverben', sub: 'können, müssen, wollen, dürfen, sollen, möchten',
  book: { ga: 'Kap. 5–7, S. 18–23', dg: '§18, S. 109' },
  concept: `${T(['|können|müssen|wollen|dürfen|sollen', 'ich|kann|muss|will|darf|soll', 'du|kannst|musst|willst|darfst|sollst', 'er/sie/es|kann|muss|will|darf|soll', 'wir|können|müssen|wollen|dürfen|sollen', 'ihr|könnt|müsst|wollt|dürft|sollt', 'sie/Sie|können|müssen|wollen|dürfen|sollen'])}
  <div class="rule"><b>Sentence bracket:</b> the modal verb is in position 2, the second verb goes to the <b>end</b> as an infinitive.<br><span class="ex">Ich <b>muss</b> heute den Bericht <b>schreiben</b>.</span></div>
  <ul><li><b>können</b> — can, be able to</li><li><b>müssen</b> — must, have to</li><li><b>wollen</b> — want to (stronger than möchten)</li>
  <li><b>dürfen</b> — may, be allowed to (<i>nicht dürfen</i> = must not)</li><li><b>sollen</b> — should; someone else says so</li></ul>
  <div class="warn">ich and er/sie/es have the same form and <b>no ending</b>: ich kann, er kann.</div>
  <p class="ex">Du musst den [[Bericht|report|der Bericht]] bis Freitag schreiben. Hier darf man nicht rauchen.</p>`,
  ex: [
    mc('Ich ___ heute nicht kommen. Ich bin krank.', ['kann', 'kannst', 'können'], 0),
    gap('Du ___ den Bericht bis Freitag schreiben. (müssen)', 'musst'),
    ord('Wir müssen morgen früh aufstehen.', 'Modal verb in position 2, infinitive at the end.', ['Morgen müssen wir früh aufstehen']),
    mc('Hier ___ man nicht rauchen.', ['darf', 'dürft', 'darfst'], 0, 'man → like er: man darf'),
    gap('Mein Kollege ___ einen neuen Laptop kaufen. (wollen)', 'will'),
    mc('„Du sollst um 8 Uhr im Büro sein.“ What does it mean?', ['Someone (e.g. the boss) says you have to be there at 8.', 'You want to be there at 8.', 'You are able to be there at 8.'], 0, 'sollen = a task or advice from another person.'),
    ord('Kannst du mir bitte helfen?', 'Yes/no question: the modal verb comes first.'),
    wr('Auf Deutsch: <i>I would like to speak with Mr Bauer.</i>', 'Ich möchte mit Herrn Bauer sprechen||Ich möchte gern mit Herrn Bauer sprechen||Ich möchte gerne mit Herrn Bauer sprechen', 'Note <b>Herrn</b>: Herr gets -n after mit.')
  ] },

'a1-05': { level: 'A1', title: 'Trennbare Verben', sub: 'Ich rufe dich an — the prefix jumps to the end',
  book: { ga: 'Kap. 8, S. 24–25', dg: '§7, S. 47' },
  concept: `<p>Verbs like <b>an</b>rufen, <b>auf</b>stehen, <b>ein</b>kaufen have a stressed prefix. In a main clause the prefix goes to the <b>end</b>.</p>
  <p class="ex">anrufen → Ich <b>rufe</b> dich morgen <b>an</b>.<br>ausschalten → Wir <b>schalten</b> die Maschine <b>aus</b>.</p>
  <div class="rule">With a modal verb the verb stays together at the end: <span class="ex">Ich muss dich morgen <b>anrufen</b>.</span></div>
  <p>Separable prefixes: <i>ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-</i>.<br>
  Never separable: <i>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</i> — <span class="ex">verstehen → ich verstehe</span>.</p>
  <p class="ex">Die Besprechung fängt um zehn Uhr an. Bitte [[ausschalten|to switch off]]: Schalten Sie das [[Gerät|device|das Gerät]] aus.</p>`,
  ex: [
    gap('Ich ___ dich morgen ___. (anrufen)', ['rufe', 'an']),
    gap('Der Zug ___ um 7:15 Uhr ___. (abfahren)', ['fährt', 'ab'], 'abfahren is also a vowel-change verb: fährt.'),
    mc('Welcher Satz ist richtig?', ['Ich kaufe heute ein.', 'Ich einkaufe heute.', 'Ich kaufe ein heute.'], 0),
    ord('Wir schalten die Maschine aus.', 'The prefix aus goes to the end.'),
    gap('Kannst du bitte das Licht ___? (ausmachen)', 'ausmachen', 'With a modal verb, the verb stays together.'),
    mc('Welches Verb ist NICHT trennbar?', ['verstehen', 'anfangen', 'mitkommen'], 0, 'ver- never separates.'),
    gap('Die Besprechung ___ um 10 Uhr ___. (anfangen)', ['fängt', 'an']),
    wr('Auf Deutsch: <i>She is coming along.</i> (mitkommen)', 'Sie kommt mit')
  ] },

'a1-06': { level: 'A1', title: 'Der Imperativ', sub: 'Komm! Kommen Sie! Kommt!',
  book: { ga: 'Kap. 9, S. 26–27', dg: '§11, S. 66' },
  concept: `${T(['|kommen|sprechen|fahren|sein', 'du|Komm!|Sprich!|Fahr!|Sei!', 'ihr|Kommt!|Sprecht!|Fahrt!|Seid!', 'Sie|Kommen Sie!|Sprechen Sie!|Fahren Sie!|Seien Sie!'])}
  <div class="rule"><b>du-form</b>: take the du-form, remove <i>du</i> and <i>-st</i>: du sprichst → <b>Sprich!</b> The e→i change stays, but a→ä does <b>not</b>: du fährst → <b>Fahr!</b></div>
  <p>Separable verbs: the prefix goes to the end — <span class="ex">Ruf mich an! Machen Sie bitte die Tür zu!</span></p>
  <p>Make it friendly with <i>bitte, mal, doch</i>: <span class="ex">Schicken Sie mir bitte die [[Datei|file|die Datei]]. Warte mal!</span></p>`,
  ex: [
    mc('(du) ___ bitte langsamer!', ['Sprich', 'Sprechst', 'Sprichst'], 0),
    gap('___ ___ bitte einen Moment! (warten, Sie)', ['Warten', 'Sie']),
    gap('(ihr) ___ bitte pünktlich! (kommen)', 'Kommt'),
    mc('(du) ___ bitte das Fenster zu!', ['Mach', 'Machst', 'Macht'], 0, 'du-imperative: no du, no -st.'),
    gap('(du) ___ bitte ruhig! (sein)', 'Sei'),
    mc('(du) ___ mit dem Fahrrad!', ['Fahr', 'Fähr', 'Fährst'], 0, 'a → ä does not happen in the imperative.'),
    ord('Schicken Sie mir bitte die Datei.', 'Sie-imperative: verb first, then Sie.'),
    wr('Make a du-imperative: <i>du / lesen / den Text</i>', 'Lies den Text||Lies bitte den Text', 'lesen → du liest → Lies!')
  ] },

'a1-07': { level: 'A1', title: 'Fragen: W-Fragen und Ja/Nein-Fragen', sub: 'Where the verb goes in a question',
  book: { ga: 'Kap. 10–11, S. 30–33', dg: '§17, S. 102' },
  concept: `<div class="rule"><b>W-question:</b> question word (1) + verb (2) + subject. <span class="ex">Wo <b>arbeitest</b> du?</span><br><b>Yes/no question:</b> the verb comes first. <span class="ex"><b>Arbeitest</b> du heute?</span></div>
  ${T(['Word|Asks for|Example', 'wer?|person|Wer ist das?', 'was?|thing|Was machst du?', 'wo?|place|Wo wohnst du?', 'woher? / wohin?|from where / where to|Woher kommst du?', 'wann?|time|Wann beginnt der Kurs?', 'wie?|how|Wie heißt das auf Deutsch?', 'wie viel? / wie viele?|amount / number|Wie viele Kollegen hast du?', 'warum?|reason|Warum lernst du Deutsch?'])}
  <div class="warn">Answer a <b>negative</b> question with <b>doch</b> when you mean yes: <span class="ex">Arbeitest du nicht? — Doch, ich arbeite.</span></div>
  <p class="ex">Wie heißt das auf Deutsch? — Das ist eine [[Schraube|screw|die Schraube]].</p>`,
  ex: [
    mc('___ wohnst du? — In München.', ['Wo', 'Wer', 'Wann'], 0),
    mc('___ kommt das Paket? — Morgen.', ['Wann', 'Wie', 'Wo'], 0),
    mc('Arbeitest du nicht am Samstag? — ___, ich arbeite jeden Samstag.', ['Doch', 'Ja', 'Nein'], 0, 'Negative question + positive answer = doch.'),
    ord('Woher kommt deine Kollegin?', 'W-word, then verb.'),
    ord('Sprechen Sie Englisch?', 'Yes/no question: verb first.'),
    gap('___ heißt das auf Deutsch? — Das heißt „Schraube“.', 'Wie'),
    mc('___ kostet das Ticket? — 4,90 Euro.', ['Wie viel', 'Wie viele', 'Was viel'], 0, 'wie viel = amount (money); wie viele = countable things.'),
    wr('Make a yes/no question: <i>du / heute / arbeiten</i>', 'Arbeitest du heute', 'Verb first.')
  ] },

'a1-08': { level: 'A1', title: 'Das Verb auf Position 2', sub: 'Heute arbeite ich — the inversion rule',
  book: { ga: 'Kap. 12, S. 34–35', dg: '§22, S. 140' },
  concept: `<p>In a German main clause the conjugated verb is <b>always in position 2</b>. Position 1 can be the subject — or a time, a place, an object.</p>
  ${T(['Position 1|Position 2 (verb)|rest', 'Ich|arbeite|heute im Homeoffice.', 'Heute|arbeite|ich im Homeoffice.', 'Im Homeoffice|arbeite|ich heute.'])}
  <div class="rule">If something else is in position 1, the subject moves <b>behind</b> the verb. This is the most common mistake for English speakers: <span class="warn" style="display:inline;padding:2px 6px">Heute ich arbeite ✗</span></div>
  <p class="ex">Um acht Uhr beginnt die [[Schicht|shift|die Schicht]]. In der [[Kantine|canteen|die Kantine]] gibt es heute Pasta.</p>`,
  ex: [
    ord('Heute arbeite ich im Homeoffice.', 'Verb in position 2, subject behind it.', ['Ich arbeite heute im Homeoffice']),
    mc('Morgen ___ in Berlin.', ['habe ich einen Termin', 'ich habe einen Termin', 'einen Termin ich habe'], 0),
    mc('Welcher Satz ist richtig?', ['Am Montag beginnt das Projekt.', 'Am Montag das Projekt beginnt.', 'Das Projekt am Montag beginnt.'], 0),
    ord('Um acht Uhr beginnt die Schicht.', '“Um acht Uhr” counts as one position.', ['Die Schicht beginnt um acht Uhr']),
    gap('Nach der Arbeit ___ ich ins Fitnessstudio. (gehen)', 'gehe'),
    wr('Start with „Am Wochenende“: <i>Ich besuche meine Freunde.</i>', 'Am Wochenende besuche ich meine Freunde'),
    mc('In der Kantine ___ es heute Pasta.', ['gibt', 'geben', 'gebt'], 0, 'es gibt + Akkusativ = there is'),
    ord('Leider habe ich keine Zeit.', 'leider in position 1 → verb, then ich.', ['Ich habe leider keine Zeit'])
  ] },

'a1-09': { level: 'A1', title: 'Nomen: der Plural', sub: 'Five ways to make a plural',
  book: { ga: 'Kap. 14, S. 40–41', dg: '§1 II, S. 11' },
  concept: `<p>The plural article is always <b>die</b>. The ending you have to learn with each noun — but there are patterns:</p>
  ${T(['Ending|Typical for|Examples', '-(e)n|most feminine nouns|die Maschine → Maschine<b>n</b>, die Lösung → Lösung<b>en</b>', '-e (often + Umlaut)|many masculine nouns|der Tag → Tag<b>e</b>, der Plan → Pl<b>ä</b>n<b>e</b>', '-er (+ Umlaut)|many short neuter nouns|das Kind → Kind<b>er</b>, das Land → L<b>ä</b>nd<b>er</b>', '– (no ending)|masc./neuter in -er, -el, -en|der Computer → Computer, das Kabel → Kabel', '-s|foreign words, -a/-o endings|das Büro → Büro<b>s</b>, das Auto → Auto<b>s</b>'])}
  <div class="rule">Always learn nouns as a set: <b>die Maschine, -n</b> · <b>der Plan, Pläne</b> · <b>das Kabel, -</b>.</div>
  <p class="ex">Das Gebäude hat fünf [[Stockwerk|floor, storey|das Stockwerk, -e]]e. Wir brauchen zwei neue [[Rechner|computer|der Rechner, -]].</p>`,
  ex: [
    mc('die Maschine → ?', ['die Maschinen', 'die Maschine', 'die Maschines'], 0),
    gap('der Computer → die ___', 'Computer', '-er ending → no change.'),
    gap('das Kabel → die ___', 'Kabel'),
    mc('das Land → ?', ['die Länder', 'die Lande', 'die Lands'], 0),
    gap('die Lösung → die ___', 'Lösungen', '-ung → always -en.'),
    mc('der Plan → ?', ['die Pläne', 'die Plane', 'die Plans'], 0),
    gap('das Büro → die ___', 'Büros', '-o → -s'),
    mc('Wie viele ___ hat das Gebäude?', ['Stockwerke', 'Stockwerks', 'Stockwerken'], 0, 'das Stockwerk, -e')
  ] },

'a1-10': { level: 'A1', title: 'Artikel: der, ein, kein — oder gar keiner?', sub: 'Definite, indefinite and no article',
  book: { ga: 'Kap. 15, S. 42–43', dg: '§3, S. 19' },
  concept: `${T(['|maskulin|feminin|neutral|Plural', 'definite|der|die|das|die', 'indefinite|ein|eine|ein|—', 'negative|kein|keine|kein|keine'])}
  <p>New thing → <b>ein</b>. Known thing → <b>der/die/das</b>: <span class="ex">Das ist ein Drucker. Der Drucker ist neu.</span></p>
  <div class="rule"><b>No article</b> with: jobs and nationality (<i>Ich bin Ingenieur.</i>), uncountable things (<i>Wir brauchen Strom.</i>), and indefinite plurals (<i>Das sind Kabel.</i>).</div>
  <p class="ex">Ohne [[Strom|electricity, current|der Strom]] funktioniert nichts. Hast du eine [[Idee|idea|die Idee]]?</p>`,
  ex: [
    mc('Das ist ___ Drucker. ___ Drucker ist neu.', ['ein … Der', 'der … Ein', 'ein … Ein'], 0, 'First mention → ein; then der.'),
    mc('Ich bin ___ Ingenieurin.', ['— (no article)', 'eine', 'die'], 0, 'Jobs: no article.'),
    gap('Das ist ___ Lampe. ___ Lampe ist kaputt.', ['eine', 'Die']),
    mc('Wir brauchen ___ Strom.', ['— (no article)', 'ein', 'einen'], 0, 'Uncountable → no article.'),
    gap('Hast du ___ Idee? (a)', 'eine', 'die Idee → eine Idee'),
    mc('Das sind ___ Kabel.', ['— (no article)', 'eine', 'ein'], 0, 'Indefinite plural: no article.'),
    mc('___ Software funktioniert nicht.', ['Die', 'Der', 'Das'], 0, 'die Software'),
    gap('Das ist ___ Problem. (a)', 'ein', 'das Problem → ein Problem')
  ] },

'a1-11': { level: 'A1', title: 'Negation: nicht oder kein?', sub: 'Two ways to say no',
  book: { ga: 'Kap. 16, S. 44–45' },
  concept: `<div class="rule"><b>kein</b> negates a noun that would have <i>ein</i> or no article.<br><b>nicht</b> negates everything else: verbs, adjectives, names, nouns with der/die/das.</div>
  <p class="ex">Ich habe ein Auto → Ich habe <b>kein</b> Auto. · Ich habe Zeit → Ich habe <b>keine</b> Zeit.<br>Das ist richtig → Das ist <b>nicht</b> richtig. · Ich kenne den Kollegen <b>nicht</b>.</p>
  <p><b>Where does nicht go?</b> Usually at the end — but <b>before</b> the second verb part, an adjective or a place:</p>
  <p class="ex">Er kommt heute <b>nicht</b>. · Ich kann heute <b>nicht</b> kommen. · Das ist <b>nicht</b> teuer. · Sie wohnt <b>nicht</b> in Berlin.</p>
  <p class="ex">Das ist kein [[Fehler|error, mistake|der Fehler]], das ist ein Feature!</p>`,
  ex: [
    mc('Ich habe ___ Zeit.', ['keine', 'nicht', 'kein'], 0, 'die Zeit → keine Zeit'),
    mc('Das ist ___ richtig.', ['nicht', 'kein', 'keine'], 0, 'Adjective → nicht.'),
    gap('Wir haben ___ Auto. (no car)', 'kein'),
    mc('Er kommt heute ___.', ['nicht', 'kein', 'keine'], 0),
    gap('Das ist ___ Fehler, das ist ein Feature.', 'kein', 'der Fehler → kein Fehler'),
    mc('Ich kenne den Kollegen ___.', ['nicht', 'kein', 'keinen'], 0, 'Noun with den → nicht.'),
    ord('Ich kann heute nicht kommen.', 'nicht before the infinitive at the end.'),
    wr('Answer with no: <i>Hast du ein Auto? — Nein, …</i> (full sentence)', 'Nein ich habe kein Auto', 'ein Auto → kein Auto')
  ] },

'a1-12': { level: 'A1', title: 'Der Akkusativ', sub: 'Wen oder was? — only der changes',
  book: { ga: 'Kap. 17, S. 46–47', dg: '§14 I, S. 79' },
  concept: `<p>The <b>Akkusativ</b> is the direct object: ask <i>Wen oder was?</i> <span class="ex">Ich brauche <b>den Schlüssel</b>. — Was brauche ich? Den Schlüssel.</span></p>
  ${T(['|maskulin|feminin|neutral|Plural', 'Nominativ|der / ein / kein|die / eine|das / ein|die / keine', 'Akkusativ|<b>den</b> / <b>einen</b> / <b>keinen</b>|die / eine|das / ein|die / keine'])}
  <div class="rule">Only <b>masculine</b> changes: der → den, ein → einen, kein → keinen, mein → meinen. Feminine, neuter and plural stay the same.</div>
  <p>Typical Akkusativ verbs: <i>haben, brauchen, suchen, kaufen, sehen, finden, kennen, anrufen</i>, and <b>es gibt</b>.</p>
  <p class="ex">Ich brauche einen [[Schraubenzieher|screwdriver|der Schraubenzieher]]. Es gibt hier keinen [[Aufzug|lift, elevator|der Aufzug]].</p>`,
  ex: [
    mc('Ich brauche ___ Schraubenzieher.', ['einen', 'ein', 'eine'], 0, 'der Schraubenzieher → einen'),
    gap('Wir suchen ___ Elektriker. (a)', 'einen'),
    mc('Siehst du ___ Fehler?', ['den', 'der', 'dem'], 0),
    gap('Sie kauft ___ Laptop. (the)', 'den', 'der Laptop → den Laptop'),
    mc('Hast du ___ Ladegerät?', ['ein', 'einen', 'eine'], 0, 'das Ladegerät — neuter does not change.'),
    gap('Es gibt hier ___ Aufzug. (no)', 'keinen', 'es gibt + Akkusativ'),
    mc('Der Chef ruft ___ Techniker an.', ['den', 'der', 'dem'], 0, 'anrufen + Akkusativ'),
    wr('Auf Deutsch: <i>I need the key.</i>', 'Ich brauche den Schlüssel', 'der Schlüssel → den')
  ] },

'a1-13': { level: 'A1', title: 'Der Dativ', sub: 'mit dem Bus, bei der Firma, von den Kollegen',
  book: { ga: 'Kap. 18, S. 48–49', dg: '§1 I, S. 10' },
  concept: `${T(['|maskulin|feminin|neutral|Plural', 'Nominativ|der / ein|die / eine|das / ein|die', 'Dativ|<b>dem</b> / <b>einem</b>|<b>der</b> / <b>einer</b>|<b>dem</b> / <b>einem</b>|<b>den</b> + -n'])}
  <div class="rule">These prepositions <b>always</b> take Dativ: <b>aus, bei, mit, nach, seit, von, zu</b>. Plural Dativ adds -n to the noun: <i>mit den Kolleg<b>en</b>, mit den Kind<b>ern</b></i>.</div>
  <p class="ex">Ich fahre mit dem [[Fahrrad|bicycle|das Fahrrad]]. Sie arbeitet bei der [[Firma|company|die Firma]] Siemens.</p>`,
  ex: [
    mc('Ich fahre mit ___ Fahrrad.', ['dem', 'das', 'den'], 0, 'das Fahrrad → mit dem Fahrrad'),
    gap('Sie arbeitet bei ___ Firma Siemens.', 'der', 'die Firma → bei der Firma'),
    mc('Er spricht mit ___ Kollegin.', ['der', 'die', 'den'], 0),
    gap('Wir fahren mit ___ S-Bahn.', 'der'),
    mc('Das Geschenk ist von ___ Kollegen. (plural)', ['den', 'die', 'der'], 0, 'Plural Dativ: den … -n'),
    gap('Ich komme gerade aus ___ Büro.', 'dem', 'das Büro → aus dem Büro'),
    mc('Mit ___ Laptop arbeite ich jeden Tag.', ['meinem', 'mein', 'meinen'], 0),
    wr('Auf Deutsch: <i>I am going by bus.</i>', 'Ich fahre mit dem Bus', 'der Bus → mit dem Bus')
  ] },

'a1-14': { level: 'A1', title: 'Possessivartikel', sub: 'mein, dein, sein, ihr, unser, euer, Ihr',
  book: { ga: 'Kap. 19, S. 50–51', dg: '§5, S. 31' },
  concept: `${T(['Person|Possessive|Example', 'ich|mein|mein Laptop', 'du|dein|dein Büro', 'er / es|sein|sein Chef', 'sie (she)|ihr|ihr Team', 'wir|unser|unser Projekt', 'ihr|euer|eu<b>r</b>e Firma (e drops!)', 'sie (they)|ihr|ihr Auto', 'Sie|Ihr|Ihr Schlüssel'])}
  <div class="rule">Possessives take the <b>same endings as ein</b>: mein Laptop → Ich brauche mein<b>en</b> Laptop. · meine Tasche · mit mein<b>em</b> Laptop.</div>
  <p>Who owns it decides the word (sein / ihr); the noun decides the ending (seine Tasche).</p>
  <p class="ex">Frau Kaya, ist das Ihr [[Schlüssel|key|der Schlüssel]]? Wir lieben unseren [[Job|job|der Job]].</p>`,
  ex: [
    mc('Das ist Anna. Das ist ___ Laptop.', ['ihr', 'sein', 'dein'], 0, 'Anna → ihr'),
    mc('Das ist Paul. Das ist ___ Tasche.', ['seine', 'ihre', 'sein'], 0, 'Paul → sein; die Tasche → seine'),
    gap('Wir lieben ___ Job. (our)', 'unseren', 'der Job, Akkusativ → unseren'),
    gap('Frau Kaya, ist das ___ Schlüssel? (your, formal)', 'Ihr'),
    mc('Kinder, wo sind ___ Schuhe?', ['eure', 'euere', 'euer'], 0, 'euer + e → eure'),
    gap('Ich rufe ___ Mutter an. (my)', 'meine'),
    mc('Tom und Lisa, ist das ___ Auto?', ['euer', 'eure', 'ihr'], 0, 'das Auto, Nominativ → euer'),
    wr('Auf Deutsch: <i>His boss is nice.</i>', 'Sein Chef ist nett||Sein Chef ist freundlich')
  ] },

'a1-15': { level: 'A1', title: 'welcher? — dieser!', sub: 'Asking which one and pointing at it',
  book: { ga: 'Kap. 20, S. 52–53', dg: '§36 I, S. 212' },
  concept: `<p><b>welch-</b> (which?) and <b>dies-</b> (this) take the endings of <b>der / die / das</b>:</p>
  ${T(['|maskulin|feminin|neutral|Plural', 'Nominativ|welch<b>er</b> / dies<b>er</b>|welch<b>e</b>|welch<b>es</b>|welch<b>e</b>', 'Akkusativ|welch<b>en</b> / dies<b>en</b>|welch<b>e</b>|welch<b>es</b>|welch<b>e</b>', 'Dativ|welch<b>em</b>|welch<b>er</b>|welch<b>em</b>|welch<b>en</b>'])}
  <div class="rule">Trick: look at the last letter of der/die/das/den/dem — it is the ending: de<b>r</b> → diese<b>r</b>, de<b>n</b> → diese<b>n</b>, de<b>m</b> → welche<b>m</b>.</div>
  <p class="ex">Welche [[Datei|file|die Datei]] brauchst du? — Diese hier. In welchem [[Stock|floor (storey)|der Stock]] ist das Büro?</p>`,
  ex: [
    mc('___ Laptop gehört dir? — Dieser hier.', ['Welcher', 'Welche', 'Welches'], 0),
    gap('___ Datei brauchst du? — Diese.', 'Welche'),
    mc('Ich nehme ___ Tisch.', ['diesen', 'dieser', 'dieses'], 0, 'der Tisch, Akkusativ → den → diesen'),
    gap('___ Programm benutzt ihr? (which)', 'Welches'),
    mc('In ___ Stock ist das Büro?', ['welchem', 'welcher', 'welchen'], 0, 'in + Dativ, der Stock → dem → welchem'),
    gap('___ Kabel ist kaputt. (this)', 'Dieses'),
    mc('Mir gefällt ___ Jacke.', ['diese', 'dieser', 'dieses'], 0),
    wr('Auf Deutsch: <i>Which bus goes to the airport?</i>', 'Welcher Bus fährt zum Flughafen')
  ] },

'a1-16': { level: 'A1', title: 'Personalpronomen im Akkusativ und Dativ', sub: 'mich / mir, dich / dir, ihn / ihm …',
  book: { ga: 'Kap. 21, S. 54–55', dg: '§4, S. 28' },
  concept: `${T(['Nominativ|Akkusativ|Dativ', 'ich|mich|mir', 'du|dich|dir', 'er|<b>ihn</b>|<b>ihm</b>', 'sie|sie|ihr', 'es|es|ihm', 'wir|uns|uns', 'ihr|euch|euch', 'sie|sie|<b>ihnen</b>', 'Sie|Sie|<b>Ihnen</b>'])}
  <p>Akkusativ verbs: <i>Ich kenne <b>ihn</b>. Ich rufe <b>dich</b> an.</i> · Dativ verbs and prepositions: <i>Kannst du <b>mir</b> helfen? Kommst du mit <b>uns</b>?</i></p>
  <div class="warn">ihn (Akk) and ihm (Dat) look alike — say them slowly: i-h-<b>n</b> / i-h-<b>m</b>, just like de<b>n</b> / de<b>m</b>.</div>
  <p class="ex">Vielen Dank, ich [[danke|thank (danken + Dativ)|danken + Dat]] Ihnen! Das Buch [[gehört|belongs to (gehören + Dativ)|gehören + Dat]] ihm.</p>`,
  ex: [
    mc('Ich kenne Tobias. Ich kenne ___ gut.', ['ihn', 'ihm', 'er'], 0, 'kennen + Akkusativ'),
    mc('Kannst du ___ helfen? (me)', ['mir', 'mich', 'ich'], 0, 'helfen + Dativ'),
    gap('Ich rufe ___ morgen an. (you, du)', 'dich'),
    gap('Das Buch gehört ___. (him)', 'ihm', 'gehören + Dativ'),
    mc('Wir besuchen ___ am Wochenende. (them)', ['sie', 'ihnen', 'ihr'], 0, 'besuchen + Akkusativ'),
    gap('Ich danke ___! (you, formal)', 'Ihnen', 'danken + Dativ'),
    mc('Kommst du mit ___? (us)', ['uns', 'wir', 'unser'], 0),
    wr('Auf Deutsch: <i>I understand you.</i> (du)', 'Ich verstehe dich')
  ] },

'a1-17': { level: 'A1', title: 'Präteritum: war und hatte', sub: 'The past of sein and haben',
  book: { ga: 'Kap. 25, S. 64–65', dg: '§6, S. 35' },
  concept: `<p>For <b>sein</b> and <b>haben</b>, Germans use the Präteritum in speech too — not the Perfekt.</p>
  ${T(['|sein|haben', 'ich|war|hatte', 'du|warst|hattest', 'er/sie/es|war|hatte', 'wir|waren|hatten', 'ihr|wart|hattet', 'sie/Sie|waren|hatten'])}
  <div class="rule">ich and er have the same form: <b>ich war, er war · ich hatte, er hatte</b>.</div>
  <p class="ex">Gestern war ich krank. Das [[Meeting|meeting|das Meeting]] war sehr lang. Der [[Test|test|der Test]] war [[erfolgreich|successful]].</p>`,
  ex: [
    gap('Gestern ___ ich krank.', 'war'),
    gap('Wir ___ keine Zeit.', 'hatten'),
    mc('___ du gestern im Büro?', ['Warst', 'Hattest', 'Wart'], 0),
    mc('Das Meeting ___ sehr lang.', ['war', 'hatte', 'waren'], 0),
    gap('Die Kollegen ___ viel Arbeit.', 'hatten'),
    gap('Ihr ___ gestern nicht da.', 'wart'),
    mc('Letzte Woche ___ ich Urlaub.', ['hatte', 'war', 'hattest'], 0, 'Urlaub haben'),
    wr('Auf Deutsch: <i>The test was successful.</i>', 'Der Test war erfolgreich')
  ] },

'a1-18': { level: 'A1', title: 'Perfekt mit haben', sub: 'Ich habe gearbeitet — the spoken past',
  book: { ga: 'Kap. 26, S. 66–67', dg: '§12 II, S. 71' },
  concept: `<div class="rule"><b>haben</b> (position 2) + <b>Partizip II</b> (end). <span class="ex">Ich <b>habe</b> gestern lange <b>gearbeitet</b>.</span></div>
  ${T(['Type|Pattern|Examples', 'regular (weak)|ge- … -t|machen → <b>ge</b>mach<b>t</b>, arbeiten → <b>ge</b>arbeit<b>et</b>, kaufen → <b>ge</b>kauf<b>t</b>', 'irregular (strong)|ge- … -en|schreiben → <b>ge</b>schrieb<b>en</b>, essen → <b>ge</b>gess<b>en</b>, lesen → <b>ge</b>les<b>en</b>', 'no ge-|-ieren, be-, ver-, er-…|telefonieren → telefonier<b>t</b>, besuchen → besuch<b>t</b>, verstehen → verstand<b>en</b>'])}
  <p>Most verbs take <b>haben</b>. Verbs of movement and change take <b>sein</b> — that's an A2 lesson.</p>
  <p class="ex">Wir haben das Problem [[lösen|to solve]] → gelöst. Sie hat eine E-Mail [[schicken|to send]] → geschickt.</p>`,
  ex: [
    gap('Ich ___ gestern lange ___. (arbeiten)', ['habe', 'gearbeitet']),
    gap('Was ___ du am Wochenende ___? (machen)', ['hast', 'gemacht']),
    mc('Wir haben das Problem ___.', ['gelöst', 'gelöset', 'gelösen'], 0),
    gap('Sie hat den Bericht ___. (schreiben)', 'geschrieben'),
    mc('Er hat eine E-Mail ___.', ['geschickt', 'geschicken', 'schickt'], 0),
    ord('Ich habe den Kollegen gefragt.', 'haben in position 2, participle at the end.'),
    gap('Habt ihr schon ___? (essen)', 'gegessen'),
    wr('In the Perfekt: <i>Wir kaufen ein neues Messgerät.</i>', 'Wir haben ein neues Messgerät gekauft')
  ] },

'a1-19': { level: 'A1', title: 'Zeit: am, um, im, seit, vor …', sub: 'Prepositions of time',
  book: { ga: 'Kap. 32, S. 80–81', dg: '§59, S. 309' },
  concept: `${T(['Preposition|Use|Example', 'um|clock time|um 9 Uhr', 'am|days, dates, parts of the day|am Montag, am 3. Mai, am Abend', 'im|months, seasons|im Januar, im Sommer', 'von … bis|from … to|von 8 bis 17 Uhr', 'ab|from … on|ab Montag', 'seit + Dat|since / for (still true now)|seit drei Monaten', 'vor + Dat|ago|vor zwei Jahren', 'nach + Dat|after|nach der Arbeit'])}
  <div class="warn"><b>seit</b> = it started in the past and is <b>still going</b>: <span class="ex">Ich lerne seit drei Monaten Deutsch</span> (present tense!). <b>vor</b> = it happened and is finished: <span class="ex">Ich bin vor zwei Jahren gekommen.</span></div>
  <p class="ex">Die [[Besprechung|meeting|die Besprechung]] ist am Montag um zehn. Der [[Kurs|course|der Kurs]] beginnt im Januar.</p>`,
  ex: [
    mc('Das Meeting ist ___ Montag.', ['am', 'im', 'um'], 0),
    mc('Ich komme ___ 9 Uhr.', ['um', 'am', 'im'], 0),
    gap('___ Sommer fahre ich nach Schweden.', 'Im'),
    gap('Ich arbeite ___ 8 ___ 17 Uhr.', ['von', 'bis']),
    mc('Ich lerne ___ drei Monaten Deutsch.', ['seit', 'vor', 'ab'], 0, 'Still learning now → seit.'),
    mc('___ der Arbeit gehe ich einkaufen.', ['Nach', 'Seit', 'Um'], 0),
    gap('___ zwei Jahren bin ich nach Deutschland gekommen.', 'Vor', 'Finished event → vor.'),
    mc('Der Kurs beginnt ___ Januar.', ['im', 'am', 'um'], 0)
  ] },

'a1-20': { level: 'A1', title: 'Präpositionen mit Dativ', sub: 'aus, bei, mit, nach, seit, von, zu',
  book: { ga: 'Kap. 33, S. 82–83', dg: '§59, S. 309' },
  concept: `<div class="rule">Memory hook — sing it: <b>aus, bei, mit, nach, seit, von, zu</b> — always Dativ.</div>
  ${T(['Preposition|Meaning|Example', 'aus|from (origin), out of|Ich komme aus Indien.', 'bei|at (a person/company)|Er wohnt bei seinen Eltern. Sie arbeitet bei BMW.', 'mit|with, by (transport)|mit dem Bus', 'nach|to (cities, countries), after|nach Berlin, nach Hause', 'von|from, of|ein Geschenk von meinem Team', 'zu|to (people, places)|zum Arzt, zur Arbeit'])}
  <p>Short forms: <b>zu dem = zum</b>, <b>zu der = zur</b>, <b>bei dem = beim</b>, <b>von dem = vom</b>.</p>
  <div class="warn"><i>nach Hause</i> = (going) home · <i>zu Hause</i> = (being) at home.</div>
  <p class="ex">Ich bin beim [[Arzt|doctor|der Arzt]]. Sie fährt zur [[Arbeit|work|die Arbeit]].</p>`,
  ex: [
    gap('Ich gehe ___ Arzt. (zu + dem)', 'zum'),
    gap('Sie fährt ___ Arbeit. (zu + der)', 'zur'),
    mc('Er wohnt noch ___ seinen Eltern.', ['bei', 'mit', 'zu'], 0),
    mc('Ich komme ___ Indien.', ['aus', 'von', 'bei'], 0),
    gap('Nach dem Meeting gehe ich ___ Hause.', 'nach', 'going home → nach Hause'),
    mc('Wir schreiben ___ einem Kuli.', ['mit', 'bei', 'von'], 0),
    gap('Das ist ein Geschenk ___ meinem Team.', 'von'),
    wr('Auf Deutsch: <i>I am at the doctor’s.</i>', 'Ich bin beim Arzt', 'bei + dem → beim')
  ] },

'a1-21': { level: 'A1', title: 'Wo? — in, an, auf … mit Dativ', sub: 'Saying where something is',
  book: { ga: 'Kap. 35, S. 86–87', dg: '§60, S. 319' },
  concept: `<p>Nine prepositions describe position: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.</p>
  <div class="rule">Question <b>Wo?</b> (where is it?) → <b>Dativ</b>. <span class="ex">Der Laptop liegt auf <b>dem</b> Tisch.</span></div>
  ${T(['|in|an|auf', 'is inside|im Büro (in dem)|—|—', 'touches a side / edge|—|am Fenster, an der Wand|—', 'lies on top|—|—|auf dem Tisch'])}
  <p>In A2 you will learn the other half: <b>Wohin?</b> (where to?) → Akkusativ.</p>
  <p class="ex">Die Besprechung ist im [[Raum|room|der Raum]] 204. Der [[Drucker|printer|der Drucker]] steht neben dem Schrank.</p>`,
  ex: [
    mc('Der Laptop liegt ___ Tisch.', ['auf dem', 'auf den', 'auf der'], 0, 'Wo? → Dativ'),
    gap('Die Besprechung ist ___ Raum 204. (in + dem)', 'im'),
    mc('Das Bild hängt ___ Wand.', ['an der', 'an die', 'an dem'], 0, 'die Wand → Dativ: der'),
    gap('Der Drucker steht ___ dem Schrank. (next to)', 'neben'),
    mc('Die Katze schläft ___ Sofa.', ['unter dem', 'unter das', 'unter der'], 0),
    gap('Wir warten ___ Eingang. (in front of the)', 'vor dem', 'der Eingang → vor dem Eingang'),
    mc('Wo ist das Büro? — ___ zweiten Stock.', ['Im', 'In der', 'Am'], 0, 'der Stock → in dem → im'),
    wr('Auf Deutsch: <i>The key is on the table.</i>', 'Der Schlüssel ist auf dem Tisch||Der Schlüssel liegt auf dem Tisch')
  ] },

'a1-22': { level: 'A1', title: 'und, aber, oder, denn, sondern', sub: 'Joining two main clauses',
  book: { ga: 'Kap. 44, S. 108–109', dg: '§23, S. 149' },
  concept: `<p>These words sit in <b>position 0</b> — they don't count. After them, the sentence continues as normal.</p>
  ${T(['0|1|2 (verb)|rest', 'Ich bleibe zu Hause,|||', '<b>denn</b>|ich|bin|krank.'])}
  <ul><li><b>und</b> — and · <b>aber</b> — but · <b>oder</b> — or</li><li><b>denn</b> — because (main clause, verb stays in position 2)</li>
  <li><b>sondern</b> — but rather, only after a negation: <span class="ex">Das ist kein Bug, sondern ein Feature.</span></li></ul>
  <div class="warn">denn ≠ weil. After <b>weil</b> the verb goes to the end (A2): <i>…, weil ich krank <b>bin</b>.</i></div>`,
  ex: [
    mc('Ich bleibe zu Hause, ___ ich bin krank.', ['denn', 'weil', 'deshalb'], 0, 'Verb in position 2 → denn.'),
    ord('Ich trinke Kaffee und er trinkt Tee.', 'und is position 0.'),
    mc('Ich möchte kommen, ___ ich habe keine Zeit.', ['aber', 'oder', 'denn'], 0),
    gap('Kommst du mit, ___ bleibst du hier?', 'oder'),
    mc('Das ist kein Bug, ___ ein Feature.', ['sondern', 'aber', 'oder'], 0, 'After a negation → sondern.'),
    ord('Er lernt Deutsch, denn er sucht einen Job.', 'denn + subject + verb.'),
    gap('Wir arbeiten viel, ___ wir haben auch Spaß.', 'aber'),
    wr('Join with „denn“: <i>Ich lerne Deutsch. Ich möchte in München arbeiten.</i>', 'Ich lerne Deutsch denn ich möchte in München arbeiten')
  ] }
});

Object.assign(TESTS, {
'a1-u1': { level: 'A1', kind: 'unit', title: 'Kurztest: Verben 1', sub: 'Präsens, sein/haben, Vokalwechsel, Modalverben, trennbare Verben, Imperativ',
  ex: [
    gap('Mein Team ___ heute im Labor. (arbeiten)', 'arbeitet'),
    mc('___ du Hunger?', ['Hast', 'Bist', 'Habst'], 0),
    gap('Sie ___ jeden Tag mit dem Rad. (fahren)', 'fährt'),
    mc('Wir ___ heute länger bleiben.', ['müssen', 'muss', 'müsst'], 0),
    gap('Ich ___ dich heute Abend ___. (anrufen)', ['rufe', 'an']),
    mc('(du) ___ mir bitte das Kabel!', ['Gib', 'Gebe', 'Gibst'], 0, 'geben → du gibst → Gib!'),
    ord('Ich kann am Freitag nicht kommen.', 'Modal in position 2, infinitive at the end.'),
    mc('Er ___ gut Deutsch.', ['spricht', 'sprecht', 'sprichst'], 0),
    gap('Ihr ___ zu laut! (sein)', 'seid'),
    wr('Auf Deutsch: <i>Can you help me?</i> (du)', 'Kannst du mir helfen')
  ] },
'a1-u2': { level: 'A1', kind: 'unit', title: 'Kurztest: Sätze, Fragen, Nomen', sub: 'Fragen, Position 2, Plural, Artikel, Negation',
  ex: [
    mc('___ beginnt die Schicht? — Um sechs.', ['Wann', 'Wo', 'Wer'], 0),
    ord('Am Freitag habe ich frei.', 'Time in position 1 → verb, then subject.', ['Ich habe am Freitag frei']),
    mc('Hast du keine Zeit? — ___, ich habe Zeit.', ['Doch', 'Ja', 'Nein'], 0),
    mc('die Zeitung → ?', ['die Zeitungen', 'die Zeitunge', 'die Zeitungs'], 0),
    gap('Das ist ___ Laptop. ___ Laptop ist alt.', ['ein', 'Der']),
    mc('Ich habe ___ Hunger.', ['keinen', 'nicht', 'kein'], 0, 'der Hunger, Akkusativ → keinen'),
    mc('Das Wetter ist heute ___ gut.', ['nicht', 'kein', 'keine'], 0),
    mc('Er ist ___ Elektriker.', ['— (no article)', 'ein', 'der'], 0, 'Jobs: no article.'),
    mc('Welcher Satz ist richtig?', ['Jetzt prüfen wir die Ergebnisse.', 'Jetzt wir prüfen die Ergebnisse.', 'Jetzt die Ergebnisse wir prüfen.'], 0),
    wr('Ask a W-question: <i>wo / du / arbeiten</i>', 'Wo arbeitest du')
  ] },
'a1-u3': { level: 'A1', kind: 'unit', title: 'Kurztest: Akkusativ, Dativ, Pronomen', sub: 'Akkusativ, Dativ, Possessivartikel, welcher/dieser, Pronomen',
  ex: [
    mc('Ich suche ___ Parkplatz.', ['einen', 'ein', 'einem'], 0),
    gap('Wir fahren mit ___ Auto. (the)', 'dem'),
    mc('Kannst du ___ die Datei schicken? (me)', ['mir', 'mich', 'ich'], 0),
    gap('Lisa ruft ___ Chef an. (her)', 'ihren', 'der Chef, Akkusativ → ihren'),
    mc('___ Zug nimmst du? — Den um acht.', ['Welchen', 'Welcher', 'Welches'], 0, 'nehmen + Akkusativ → welchen'),
    gap('Das gehört ___ nicht. (us)', 'uns'),
    mc('Sie arbeitet seit einem Jahr bei ___ Firma.', ['dieser', 'diese', 'diesem'], 0, 'bei + Dativ, die Firma → dieser'),
    gap('Ich kenne ___ nicht. (him)', 'ihn'),
    mc('Wir danken ___ Kollegen. (plural)', ['den', 'die', 'der'], 0),
    wr('Auf Deutsch: <i>I’ll call you tomorrow.</i> (formal Sie)', 'Ich rufe Sie morgen an')
  ] },
'a1-u4': { level: 'A1', kind: 'unit', title: 'Kurztest: Vergangenheit und Präpositionen', sub: 'war/hatte, Perfekt mit haben, Zeit, Dativ-Präpositionen, wo?, Konnektoren',
  ex: [
    gap('Gestern ___ wir einen Termin beim Kunden.', 'hatten'),
    gap('Sie ___ das Problem schnell ___. (lösen)', ['hat', 'gelöst']),
    mc('Ich habe den Text ___.', ['gelesen', 'gelest', 'gelesst'], 0),
    mc('___ Dienstag habe ich frei.', ['Am', 'Im', 'Um'], 0),
    mc('Ich wohne ___ zwei Jahren in München.', ['seit', 'vor', 'ab'], 0),
    gap('Ich gehe heute ___ Arzt. (zu + dem)', 'zum'),
    mc('Der Schlüssel liegt ___ Schreibtisch.', ['auf dem', 'auf den', 'auf die'], 0),
    mc('Das ist nicht mein Laptop, ___ deiner.', ['sondern', 'aber', 'denn'], 0),
    ord('Wir sind müde, denn wir haben viel gearbeitet.', 'denn: subject + verb in position 2.'),
    wr('In the Perfekt: <i>Ich mache eine Pause.</i>', 'Ich habe eine Pause gemacht')
  ] },
'a1-final': { level: 'A1', kind: 'level', title: 'Großer Test: A1', sub: '20 questions across all A1 topics. Score 80% or more and all of A1 counts as done.',
  ex: [
    gap('Woher ___ du? (kommen)', 'kommst'),
    mc('Wir ___ heute keine Zeit.', ['haben', 'sind', 'hat'], 0),
    gap('Er ___ gern Krimis. (lesen)', 'liest'),
    mc('Man ___ hier nicht parken.', ['darf', 'dürfen', 'darfst'], 0),
    gap('Der Film ___ um 20 Uhr ___. (anfangen)', ['fängt', 'an']),
    mc('(Sie) ___ bitte Platz!', ['Nehmen Sie', 'Nimm', 'Nehmt Sie'], 0),
    ord('Wann kommt der Techniker?', 'W-word, verb, subject.'),
    ord('Morgen fahre ich nach Stuttgart.', 'Verb in position 2.', ['Ich fahre morgen nach Stuttgart']),
    mc('das Messgerät → ?', ['die Messgeräte', 'die Messgeräts', 'die Messgerät'], 0),
    mc('Ich habe ___ Auto.', ['kein', 'nicht', 'keinen'], 0),
    mc('Ich sehe ___ Kollegen dort.', ['den', 'der', 'dem'], 0),
    gap('Sie spricht mit ___ Kundin. (the)', 'der'),
    mc('Herr Lang, ist das ___ Tasche?', ['Ihre', 'Ihr', 'Ihren'], 0),
    mc('Ich helfe ___ gern. (you, du)', ['dir', 'dich', 'du'], 0),
    gap('Letztes Jahr ___ ich in Indien. (sein)', 'war'),
    gap('Was ___ ihr gestern ___? (machen)', ['habt', 'gemacht']),
    mc('Der Kurs ist ___ Montag ___ Freitag.', ['von … bis', 'am … um', 'seit … vor'], 0),
    mc('Ich wohne ___ meinem Bruder.', ['bei', 'zu', 'mit'], 0),
    mc('Das Handy liegt ___ Tisch.', ['auf dem', 'auf den', 'auf das'], 0),
    wr('Join with „aber“: <i>Ich bin müde. Ich muss noch arbeiten.</i>', 'Ich bin müde aber ich muss noch arbeiten')
  ] }
});
