/* A2 — original lessons. Book references point to the same topic in the companion books. */
Object.assign(LESSONS, {

'a2-01': { level: 'A2', title: 'Die Satzklammer', sub: 'Two fixed positions: verb part 1 in position 2, verb part 2 at the end',
  book: { ga: 'Kap. 13, S. 36–37', dg: '§22, S. 140' },
  concept: `<p>Many sentences have a verb in <b>two parts</b>. Part 1 (conjugated) stands in position 2; part 2 goes to the very end. Everything else sits in the middle.</p>
  ${T(['Type|Position 2|middle|end', 'Modal verb|muss|heute den Bericht|<b>schreiben</b>', 'Perfekt|habe|gestern bis 20 Uhr|<b>gearbeitet</b>', 'Separable verb|rufe|den Kunden morgen|<b>an</b>'])}
  <div class="rule">In the middle: <b>time before place</b> (and before “how”). Memory word: <b>TeKaMoLo</b> — temporal, kausal, modal, lokal. <span class="ex">Ich fahre <b>morgen</b> (Te) <b>mit dem Bus</b> (Mo) <b>zur Arbeit</b> (Lo).</span></div>
  <p class="ex">Kannst du mir morgen die [[Unterlagen|documents|die Unterlagen (Pl.)]] schicken?</p>`,
  ex: [
    ord('Ich habe gestern bis 20 Uhr gearbeitet.', 'haben in position 2, participle at the end.', ['Gestern habe ich bis 20 Uhr gearbeitet']),
    mc('Wir ___ morgen um 9 Uhr ___.', ['fangen … an', 'anfangen … —', 'fangen … auf'], 0),
    ord('Kannst du mir morgen die Datei schicken?', 'Question with a modal verb: modal first, infinitive last.', ['Kannst du mir die Datei morgen schicken']),
    mc('Welcher Satz ist richtig?', ['Sie hat heute den Kunden angerufen.', 'Sie hat angerufen heute den Kunden.', 'Sie angerufen hat heute den Kunden.'], 0),
    gap('Ich muss heute früher ___. (gehen)', 'gehen'),
    mc('Ich fahre ___ zur Arbeit.', ['morgen mit dem Bus', 'mit dem Bus morgen', 'mit morgen dem Bus'], 0, 'TeKaMoLo: time, then manner, then place.'),
    wr('Put into the Perfekt: <i>Er ruft den Kunden an.</i>', 'Er hat den Kunden angerufen'),
    wr('Add <i>müssen</i>: <i>Wir testen die Software heute.</i>', 'Wir müssen die Software heute testen||Wir müssen heute die Software testen')
  ] },

'a2-02': { level: 'A2', title: 'Verben mit Dativ', sub: 'helfen, danken, gefallen, gehören …',
  book: { ga: 'Kap. 23, S. 58–59', dg: '§14 II, S. 80' },
  concept: `<p>Some verbs take a <b>Dativ</b> object instead of Akkusativ. Ask <i>Wem?</i></p>
  <p>Learn these: <b>helfen, danken, gefallen, gehören, gratulieren, antworten, passen, schmecken, fehlen, zuhören, zustimmen, vertrauen, folgen</b>.</p>
  <p class="ex">Ich helfe <b>dir</b>. · Das gehört <b>dem</b> Chef. · Wie gefällt <b>dir</b> München?</p>
  <div class="rule">With <b>gefallen, schmecken, passen, fehlen</b>, the <i>thing</i> is the subject and the <i>person</i> is Dativ: <span class="ex">Mir fehlen zwei Unterlagen.</span> (= two documents are missing for me → plural verb!)</div>
  <p class="ex">Bitte [[antworten|to reply to (+ Dat)|antworten + Dat]] Sie dem Kunden heute noch. Der Termin [[passt|suits (+ Dat)|passen + Dat]] mir nicht.</p>`,
  ex: [
    mc('Kannst du ___ helfen? (the colleague, f.)', ['der Kollegin', 'die Kollegin', 'den Kollegin'], 0, 'helfen + Dativ'),
    gap('Wie gefällt ___ München? (you, du)', 'dir'),
    mc('Der Laptop gehört ___ Chef.', ['dem', 'den', 'der'], 0),
    gap('Ich danke ___ für die Hilfe. (you, ihr)', 'euch'),
    mc('Das Essen schmeckt ___ nicht.', ['mir', 'mich', 'ich'], 0),
    gap('Bitte antworte ___ Kunden heute noch. (the)', 'dem', 'der Kunde → dem Kunden (with -n!)'),
    mc('Mir ___ zwei Unterlagen.', ['fehlen', 'fehlt', 'fehle'], 0, 'The documents (plural) are the subject; mir is Dativ.'),
    wr('Auf Deutsch: <i>The appointment doesn’t suit me.</i>', 'Der Termin passt mir nicht')
  ] },

'a2-03': { level: 'A2', title: 'Verben mit Dativ und Akkusativ', sub: 'Who gets what: Ich schicke dir die Datei',
  book: { ga: 'Kap. 22, S. 56–57', dg: '§14 III, S. 82' },
  concept: `<div class="rule">Person = <b>Dativ</b>, thing = <b>Akkusativ</b>. <span class="ex">Ich schicke <b>dem Kollegen</b> (wem?) <b>den Bericht</b> (was?).</span></div>
  <p>Typical verbs: <i>geben, schicken, zeigen, erklären, bringen, schenken, empfehlen, leihen, sagen, schreiben</i>.</p>
  ${T(['Objects|Order|Example', 'two nouns|Dativ → Akkusativ|Ich gebe dem Kollegen den Bericht.', 'one pronoun|pronoun first|Ich gebe ihm den Bericht. · Ich gebe ihn dem Kollegen.', 'two pronouns|Akkusativ → Dativ|Ich gebe <b>ihn ihm</b>.'])}
  <p class="ex">Sie erklärt dem [[Praktikant|intern|der Praktikant, -en]]en die Maschine.</p>`,
  ex: [
    mc('Ich schicke ___ die Datei.', ['dir', 'dich', 'du'], 0),
    ord('Sie erklärt dem Praktikanten die Maschine.', 'Dativ (person) before Akkusativ (thing).'),
    mc('Kannst du mir den Schlüssel geben? — Ja, ich gebe ___ gleich.', ['ihn dir', 'dir ihn', 'ihm dir'], 0, 'Two pronouns: Akkusativ first.'),
    gap('Ich zeige ___ Kunden ___ Anlage.', ['dem', 'die']),
    mc('Wer hat ___ das erklärt?', ['dir', 'dich', 'du'], 0),
    gap('Wir schenken ___ Chefin einen Kalender.', 'der'),
    ord('Ich bringe es dir morgen.', 'Akkusativ pronoun (es) before Dativ pronoun (dir).'),
    wr('Replace both objects with pronouns: <i>Ich gebe dem Kollegen den Bericht.</i>', 'Ich gebe ihn ihm')
  ] },

'a2-04': { level: 'A2', title: 'wer, wen, wem — oder womit?', sub: 'Asking about people and things',
  book: { ga: 'Kap. 24, S. 60–61', dg: '§17 II, S. 106' },
  concept: `${T(['Case|People|Things', 'Nominativ|wer?|was?', 'Akkusativ|wen?|was?', 'Dativ|wem?|—', 'with a preposition|mit wem? für wen? an wen?|womit? wofür? woran?'])}
  <div class="rule"><b>People:</b> preposition + wen/wem. <b>Things:</b> wo + preposition (with r before a vowel: wo<b>r</b>an, wo<b>r</b>auf).<br><span class="ex">Mit wem sprichst du? — Mit Tobias. · Womit schreibst du? — Mit einem Kuli.</span></div>`,
  ex: [
    mc('___ hast du gestern getroffen? — Meinen Chef.', ['Wen', 'Wer', 'Wem'], 0, 'treffen + Akkusativ → wen'),
    mc('___ gehört der Rucksack? — Der Praktikantin.', ['Wem', 'Wen', 'Wer'], 0, 'gehören + Dativ → wem'),
    mc('___ hat angerufen? — Frau Lehmann.', ['Wer', 'Wen', 'Wem'], 0),
    mc('___ sprichst du? — Mit Tobias.', ['Mit wem', 'Womit', 'Mit wen'], 0),
    mc('___ schreibst du? — Mit einem Kuli.', ['Womit', 'Mit wem', 'Mit wen'], 0, 'Things → wo + preposition.'),
    gap('___ brauchst du? — Einen Schraubenzieher.', 'Was'),
    gap('___ hilfst du? — Meiner Nachbarin.', 'Wem'),
    wr('Ask about the person: <i>Ich rufe meinen Bruder an.</i>', 'Wen rufst du an')
  ] },

'a2-05': { level: 'A2', title: 'Perfekt mit sein', sub: 'Ich bin gefahren, ich habe gearbeitet — the three-question test',
  book: { ga: 'Kap. 27, S. 68–69', dg: '§12 I, S. 70' },
  concept: `<p>Most verbs form the Perfekt with <b>haben</b>. Use <b>sein</b> only if you can say yes to one of three questions:</p>
  <ol><li><b>Movement from A to B?</b> gehen, fahren, fliegen, kommen, laufen, reisen, umziehen, einsteigen, aussteigen</li>
  <li><b>Change of state?</b> aufstehen, aufwachen, einschlafen, werden, sterben, wachsen</li>
  <li><b>Is it sein, bleiben or passieren?</b></li></ol>
  <div class="rule">Everything else → <b>haben</b> — including verbs that feel active but go nowhere: <span class="ex">Wir haben getanzt. Ich habe geschlafen. Sie hat gearbeitet.</span></div>
  <div class="warn">Learner trap: <i>Ich habe aufgestanden</i> ✗ → <b>Ich bin aufgestanden</b> (change of state). <i>Ich bin geschlafen</i> ✗ → <b>Ich habe geschlafen</b> (no change).</div>
  <p class="ex">Der Zug ist pünktlich [[ankommen|to arrive|ankommen (ist angekommen)]]. Was ist [[passieren|to happen|passieren (ist passiert)]]?</p>`,
  ex: [
    mc('Ich ___ heute um 6 Uhr aufgestanden.', ['bin', 'habe', 'hat'], 0, 'Change of state → sein.'),
    mc('Wir ___ gestern lange gearbeitet.', ['haben', 'sind', 'hat'], 0, 'No movement, no change → haben.'),
    gap('Wann ___ du nach München gekommen?', 'bist'),
    gap('Der Zug ___ pünktlich angekommen.', 'ist'),
    mc('Was ___ passiert?', ['ist', 'hat', 'sind'], 0, 'passieren → sein.'),
    gap('Gestern Abend ___ ich zu Hause geblieben.', 'bin', 'bleiben → sein.'),
    mc('Die Gäste ___ bis zwei Uhr getanzt.', ['haben', 'sind', 'hat'], 0, 'Dancing is an activity, not a journey → haben.'),
    mc('Ayşe ___ auf dem Sofa eingeschlafen.', ['ist', 'hat', 'sind'], 0, 'einschlafen = change of state → sein.'),
    wr('Perfekt: <i>Ich fahre mit dem Zug nach Hamburg.</i>', 'Ich bin mit dem Zug nach Hamburg gefahren')
  ] },

'a2-06': { level: 'A2', title: 'Das Partizip II', sub: 'gemacht, geschrieben, angerufen, verstanden',
  book: { ga: 'Kap. 28, S. 70–71', dg: '§6 II–IV, S. 39–43' },
  concept: `${T(['Type|Rule|Examples', 'regular|ge- … -t|machen → gemacht, arbeiten → gearbeitet', 'irregular|ge- … -en, often new vowel|gehen → gegangen, schreiben → geschrieben, finden → gefunden, treffen → getroffen, helfen → geholfen', 'mixed|ge- … -t + new vowel|bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst', 'separable|prefix + ge + stem|anrufen → an<b>ge</b>rufen, einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen', 'no ge-|be-, ver-, er-, ent-, emp-, ge-, zer-; -ieren|besuchen → besucht, verstehen → verstanden, reparieren → repariert'])}
  <div class="rule">Learn strong verbs in threes: <b>schreiben – schrieb – geschrieben</b>. The list is on p. 256 of Grammatik aktiv and p. 361 of Die Gelbe.</div>`,
  ex: [
    gap('anrufen → ich habe ___', 'angerufen'),
    gap('reparieren → wir haben ___', 'repariert', '-ieren: no ge-.'),
    mc('verstehen → ich habe ___', ['verstanden', 'geverstanden', 'verstehen'], 0, 'ver-: no ge-.'),
    gap('einkaufen → sie hat ___', 'eingekauft'),
    mc('denken → ich habe ___', ['gedacht', 'gedenkt', 'gedanken'], 0),
    gap('treffen → wir haben uns ___', 'getroffen'),
    mc('besuchen → er hat ___', ['besucht', 'gebesucht', 'besuchen'], 0),
    gap('bringen → du hast ___', 'gebracht'),
    gap('aufstehen → ich bin ___', 'aufgestanden')
  ] },

'a2-07': { level: 'A2', title: 'Präteritum der Modalverben', sub: 'konnte, musste, wollte, durfte, sollte',
  book: { ga: 'Kap. 29, S. 72–73', dg: '§18 II, S. 111' },
  concept: `${T(['|können|müssen|wollen|dürfen|sollen|mögen', 'ich|konnte|musste|wollte|durfte|sollte|mochte', 'du|konntest|musstest|wolltest|durftest|solltest|mochtest', 'er/sie/es|konnte|musste|wollte|durfte|sollte|mochte', 'wir|konnten|mussten|wollten|durften|sollten|mochten', 'ihr|konntet|musstet|wolltet|durftet|solltet|mochtet', 'sie/Sie|konnten|mussten|wollten|durften|sollten|mochten'])}
  <div class="rule">No umlaut in the past: können → k<b>o</b>nnte, müssen → m<b>u</b>sste. Germans use these forms in speech too — <i>Ich musste</i>, not <i>Ich habe gemusst</i>.</div>
  <div class="warn">möchte (present wish) ≠ mochte (past of mögen).</div>`,
  ex: [
    gap('Gestern ___ ich nicht kommen. (können)', 'konnte'),
    gap('Wir ___ lange auf den Bus warten. (müssen)', 'mussten'),
    mc('Als Kind ___ sie Pilotin werden.', ['wollte', 'wollt', 'wolltet'], 0),
    gap('___ du nicht im Homeoffice arbeiten? (dürfen)', 'Durftest'),
    mc('Er ___ den Bericht bis Montag schicken.', ['sollte', 'söllte', 'sollten'], 0),
    mc('Ich ___ früher keine Tomaten.', ['mochte', 'möchte', 'mag'], 0, 'mögen → mochte.'),
    ord('Ich musste gestern länger arbeiten.', 'Modal in position 2, infinitive at the end.', ['Gestern musste ich länger arbeiten']),
    wr('Präteritum: <i>Wir können das Problem nicht lösen.</i>', 'Wir konnten das Problem nicht lösen')
  ] },

'a2-08': { level: 'A2', title: 'Perfekt oder Präteritum?', sub: 'What sounds natural when you speak',
  book: { ga: 'Kap. 30, S. 74–75', dg: '§63, S. 352' },
  concept: `<div class="rule"><b>Speaking:</b> Perfekt for most verbs — but Präteritum for <b>sein, haben, modal verbs</b>, <b>es gab</b> and <b>wusste</b>.<br><b>Writing</b> (reports, news, stories): Präteritum.</div>
  <p class="ex">Gestern <b>war</b> ich müde und <b>hatte</b> Kopfschmerzen. Ich <b>musste</b> trotzdem arbeiten. Ich <b>habe</b> bis sechs <b>gearbeitet</b> und dann <b>bin</b> ich nach Hause <b>gegangen</b>.</p>
  <p class="ex">Gestern gab es Probleme mit dem [[Server|server|der Server]].</p>`,
  ex: [
    mc('Gestern ___ ich keine Zeit. (most natural in speech)', ['hatte', 'habe gehabt', 'hatte gehabt'], 0),
    mc('Gestern ___ ich bis 18 Uhr ___. (speech)', ['habe … gearbeitet', 'arbeitete … —', 'bin … gearbeitet'], 0),
    mc('Am Wochenende ___ ich krank.', ['war', 'hatte', 'wurde'], 0),
    gap('Gestern ___ es Probleme mit dem Server. (geben, Präteritum)', 'gab'),
    mc('Welcher Satz klingt im Gespräch natürlich?', ['Ich habe gestern Pizza gegessen.', 'Ich aß gestern Pizza.'], 0, 'Speech → Perfekt for normal verbs.'),
    gap('Ich ___ nicht, dass du kommst. (wissen, Präteritum)', 'wusste'),
    gap('Wir ___ leider nicht früher kommen. (können, Präteritum)', 'konnten'),
    wr('Say it naturally: <i>Yesterday I was tired and had a headache.</i>', 'Gestern war ich müde und hatte Kopfschmerzen||Ich war gestern müde und hatte Kopfschmerzen')
  ] },

'a2-09': { level: 'A2', title: 'Reflexive Verben', sub: 'sich freuen, sich treffen, sich interessieren',
  book: { ga: 'Kap. 31, S. 76–77', dg: '§10, S. 60' },
  concept: `${T(['Person|Reflexive pronoun|Example', 'ich|mich|Ich freue mich.', 'du|dich|Beeil dich!', 'er/sie/es|sich|Er fühlt sich gut.', 'wir|uns|Wir treffen uns.', 'ihr|euch|Meldet euch an!', 'sie/Sie|sich|Setzen Sie sich.'])}
  <p>Common ones: <i>sich freuen, sich treffen, sich interessieren für, sich beeilen, sich ausruhen, sich anmelden, sich vorstellen, sich fühlen, sich entschuldigen</i>.</p>
  <div class="rule">Perfekt always with <b>haben</b>: <span class="ex">Wir haben uns getroffen.</span> The pronoun stays right after the verb (or after the subject in inversion).</div>`,
  ex: [
    gap('Ich freue ___ auf das Wochenende.', 'mich'),
    gap('Wir treffen ___ um 12 Uhr in der Kantine.', 'uns'),
    mc('Interessierst du ___ für Technik?', ['dich', 'sich', 'dir'], 0),
    gap('Er muss ___ beeilen.', 'sich'),
    mc('Ihr müsst ___ bis Freitag anmelden.', ['euch', 'sich', 'uns'], 0),
    mc('Darf ich ___ vorstellen? Mein Name ist Ravi.', ['mich', 'mir', 'sich'], 0),
    ord('Ich fühle mich heute nicht gut.', 'Reflexive pronoun right after the verb.'),
    wr('Perfekt: <i>Wir treffen uns im Café.</i>', 'Wir haben uns im Café getroffen')
  ] },

'a2-10': { level: 'A2', title: 'Präpositionen mit Akkusativ', sub: 'durch, für, gegen, ohne, um',
  book: { ga: 'Kap. 34, S. 84–85', dg: '§58, S. 304' },
  concept: `<div class="rule">Memory word <b>DOGFU</b>: <b>d</b>urch, <b>o</b>hne, <b>g</b>egen, <b>f</b>ür, <b>u</b>m — always Akkusativ.</div>
  ${T(['Preposition|Meaning|Example', 'durch|through|durch den Park', 'ohne|without|ohne meinen Laptop', 'gegen|against; around (time)|gegen den Plan · gegen 8 Uhr', 'für|for|für den Chef', 'um|around; at (clock)|um den Tisch · um 9 Uhr'])}
  <p class="ex">Danke für die [[Information|information|die Information]]! Bist du für oder gegen den [[Vorschlag|suggestion, proposal|der Vorschlag]]?</p>`,
  ex: [
    mc('Das Geschenk ist für ___ Chef.', ['den', 'dem', 'der'], 0),
    gap('Wir gehen ___ den Park. (through)', 'durch'),
    mc('Ohne ___ Laptop kann ich nicht arbeiten.', ['meinen', 'meinem', 'mein'], 0),
    gap('Das Auto ist ___ einen Baum gefahren. (against)', 'gegen'),
    mc('Wir sitzen ___ den Tisch.', ['um', 'durch', 'für'], 0),
    gap('Ich bin ___ den Vorschlag. (for)', 'für'),
    mc('Bist du für oder ___ den Plan?', ['gegen', 'ohne', 'um'], 0),
    wr('Auf Deutsch: <i>Thank you for the information.</i>', 'Danke für die Information||Vielen Dank für die Information')
  ] },

'a2-11': { level: 'A2', title: 'Wo oder wohin?', sub: 'Two-way prepositions with Dativ or Akkusativ',
  book: { ga: 'Kap. 36, S. 88–89', dg: '§60, S. 319' },
  concept: `<p>The nine prepositions <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b> take two cases:</p>
  <div class="rule"><b>Wo?</b> (position) → <b>Dativ</b>: <span class="ex">Das Handy liegt auf <b>dem</b> Tisch.</span><br><b>Wohin?</b> (movement to a place) → <b>Akkusativ</b>: <span class="ex">Ich lege das Handy auf <b>den</b> Tisch.</span></div>
  ${T(['Wohin? (Akk) — put|Wo? (Dat) — be', 'stellen: Ich stelle die Flasche in den Kühlschrank.|stehen: Die Flasche steht im Kühlschrank.', 'legen: Ich lege das Buch auf den Tisch.|liegen: Das Buch liegt auf dem Tisch.', 'hängen: Ich hänge das Bild an die Wand.|hängen: Das Bild hängt an der Wand.'])}
  <p>Short forms: in das = <b>ins</b>, an das = <b>ans</b>, in dem = <b>im</b>, an dem = <b>am</b>.</p>`,
  ex: [
    mc('Ich lege das Handy ___ Tisch.', ['auf den', 'auf dem', 'auf der'], 0, 'legen = movement → Akkusativ.'),
    mc('Das Handy liegt ___ Tisch.', ['auf dem', 'auf den', 'auf die'], 0, 'liegen = position → Dativ.'),
    gap('Wir gehen heute Abend ___ Kino. (in + das)', 'ins'),
    gap('Wir waren gestern ___ Kino. (in + dem)', 'im'),
    mc('Häng das Bild bitte ___ Wand.', ['an die', 'an der', 'an den'], 0),
    mc('Die Flasche steht ___ Kühlschrank.', ['im', 'in den', 'ins'], 0),
    gap('Stell die Flasche bitte ___ Kühlschrank. (into the)', 'in den'),
    wr('Auf Deutsch: <i>I put the laptop on the desk.</i> (legen, der Schreibtisch)', 'Ich lege den Laptop auf den Schreibtisch')
  ] },

'a2-12': { level: 'A2', title: 'Wohin? zu, nach, in, an, auf', sub: 'Saying where you are going',
  book: { ga: 'Kap. 37, S. 90–91', dg: '§59–60, S. 309–325' },
  concept: `${T(['Where to?|Preposition|Example', 'cities, countries without article|nach|nach Berlin, nach Indien', 'home|nach|nach Hause', 'countries with article|in + Akk|in die Schweiz, in die USA', 'a building you go into|in + Akk|ins Büro, ins Kino, in die Stadt', 'people, shops, institutions|zu + Dat|zum Arzt, zu Aldi, zur Post, zu meiner Kollegin', 'water, an edge|an + Akk|ans Meer, an den See', 'open places, events|auf + Akk|auf den Markt, auf eine Party'])}
  <div class="warn">Not <i>Ich gehe zu Hause</i> ✗ → <b>nach Hause</b> (going) / <b>zu Hause</b> (being there).</div>`,
  ex: [
    mc('Ich fliege ___ Schweden.', ['nach', 'in', 'zu'], 0),
    mc('Wir fahren im Urlaub ___ Schweiz.', ['in die', 'nach', 'zur'], 0, 'die Schweiz has an article → in die.'),
    gap('Ich gehe ___ Arzt. (zu + dem)', 'zum'),
    mc('Am Samstag gehe ich ___ Markt.', ['auf den', 'in den', 'nach dem'], 0),
    gap('Nach der Arbeit fahre ich ___ Hause.', 'nach'),
    mc('Morgen gehe ich ___ Büro.', ['ins', 'nach', 'auf'], 0),
    mc('Sie geht heute Abend ___ eine Party.', ['auf', 'nach', 'an'], 0),
    wr('Auf Deutsch: <i>I am going to the supermarket now.</i>', 'Ich gehe jetzt zum Supermarkt||Ich gehe jetzt in den Supermarkt')
  ] },

'a2-13': { level: 'A2', title: 'Wo? bei, in, an, auf', sub: 'Saying where you are',
  book: { ga: 'Kap. 38, S. 92–93', dg: '§59–60, S. 309–325' },
  concept: `${T(['Where?|Preposition|Example', 'people, shops, companies|bei + Dat|beim Arzt, bei Aldi, bei BMW, bei meiner Kollegin', 'cities, countries, buildings|in + Dat|in München, in der Schweiz, im Büro', 'water, an edge|an + Dat|am Meer, am See', 'open places, events|auf + Dat|auf dem Markt, auf einer Party', 'home|zu|zu Hause'])}
  <div class="rule">Pattern: <b>zu</b> (going to a person/shop) ↔ <b>bei</b> (being there). <span class="ex">Ich gehe zum Arzt. → Ich bin beim Arzt.</span></div>`,
  ex: [
    mc('Ich bin gerade ___ Arzt.', ['beim', 'zum', 'im'], 0),
    mc('Sie arbeitet ___ BMW.', ['bei', 'zu', 'nach'], 0),
    gap('Wir waren letzte Woche ___ Schweiz. (in + der)', 'in der'),
    mc('Heute bleibe ich ___ Hause.', ['zu', 'nach', 'bei'], 0),
    mc('Wir waren am Wochenende ___ Meer.', ['am', 'im', 'beim'], 0),
    gap('Die Kinder spielen ___ Spielplatz. (on the)', 'auf dem'),
    mc('Wo wohnst du? — ___ München.', ['In', 'Nach', 'Bei'], 0),
    wr('Auf Deutsch: <i>Yesterday I was at my friend’s place.</i> (bei, mein Freund)', 'Ich war gestern bei meinem Freund||Gestern war ich bei meinem Freund')
  ] },

'a2-14': { level: 'A2', title: 'Woher? aus und von', sub: 'Saying where you are coming from',
  book: { ga: 'Kap. 39, S. 94–95', dg: '§59, S. 309' },
  concept: `${T(['Wohin?|Wo?|Woher?', 'ins Büro|im Büro|<b>aus</b> dem Büro', 'nach Berlin|in Berlin|<b>aus</b> Berlin', 'in die Schweiz|in der Schweiz|<b>aus</b> der Schweiz', 'zum Arzt|beim Arzt|<b>vom</b> Arzt', 'auf den Markt|auf dem Markt|<b>vom</b> Markt', 'nach Hause|zu Hause|<b>von</b> zu Hause'])}
  <div class="rule">If you were <b>in</b> it → <b>aus</b>. If you were <b>at / on</b> it or with a person → <b>von</b>. Both take Dativ.</div>`,
  ex: [
    mc('Ich komme gerade ___ Arzt.', ['vom', 'aus dem', 'zum'], 0),
    mc('Sie kommt ___ Schweiz.', ['aus der', 'von der', 'aus die'], 0),
    gap('Er kommt um 18 Uhr ___ Büro. (out of the)', 'aus dem'),
    mc('Wir kommen gerade ___ Markt.', ['vom', 'aus dem', 'von'], 0),
    mc('Ich arbeite heute ___ zu Hause.', ['von', 'aus', 'bei'], 0),
    gap('Ich hole das Paket ___ der Post ab.', 'von'),
    mc('zum Arzt → beim Arzt → ___', ['vom Arzt', 'aus dem Arzt', 'von Arzt'], 0),
    wr('Auf Deutsch: <i>She comes from India.</i>', 'Sie kommt aus Indien')
  ] },

'a2-15': { level: 'A2', title: 'Adjektive nach der und ein', sub: 'der neue Laptop, ein neuer Laptop',
  book: { ga: 'Kap. 40, S. 98–99', dg: '§39 I–II, S. 230–233' },
  concept: `<p>An adjective <b>before</b> a noun needs an ending. Someone has to show the gender — the article or the adjective.</p>
  ${T(['after der/die/das|maskulin|feminin|neutral|Plural', 'Nominativ|der neu<b>e</b>|die neu<b>e</b>|das neu<b>e</b>|die neu<b>en</b>', 'Akkusativ|den neu<b>en</b>|die neu<b>e</b>|das neu<b>e</b>|die neu<b>en</b>'])}
  ${T(['after ein/kein/mein|maskulin|feminin|neutral|Plural', 'Nominativ|ein neu<b>er</b>|eine neu<b>e</b>|ein neu<b>es</b>|keine neu<b>en</b>', 'Akkusativ|einen neu<b>en</b>|eine neu<b>e</b>|ein neu<b>es</b>|keine neu<b>en</b>'])}
  <div class="rule"><b>ein</b> doesn't show if it's der or das — so the adjective does it: ein neu<b>er</b> (der), ein neu<b>es</b> (das). After <i>der/das</i> the article already shows it, so the adjective just takes -e.</div>`,
  ex: [
    mc('Der ___ Kollege heißt Jonas.', ['neue', 'neuen', 'neuer'], 0),
    mc('Ich habe einen ___ Laptop.', ['neuen', 'neuer', 'neues'], 0),
    gap('Das ist ein gut___ Vorschlag.', 'er', 'der Vorschlag, Nominativ, after ein → -er'),
    gap('Wir haben ein groß___ Problem.', 'es', 'das Problem, after ein → -es'),
    mc('Kennst du den ___ Chef?', ['neuen', 'neue', 'neuer'], 0),
    gap('Die neu___ Maschine ist schnell.', 'e'),
    mc('Sie sucht eine ___ Wohnung.', ['günstige', 'günstigen', 'günstiger'], 0),
    gap('Die alt___ Kabel sind kaputt.', 'en', 'Plural after die → -en')
  ] },

'a2-16': { level: 'A2', title: 'Adjektive im Dativ', sub: 'mit dem neuen Laptop — always -en',
  book: { ga: 'Kap. 41, S. 100–101', dg: '§39, S. 230' },
  concept: `<div class="rule">Good news: in the <b>Dativ</b> the adjective ending is <b>always -en</b>.</div>
  ${T(['|maskulin|feminin|neutral|Plural', 'Dativ|mit dem / einem neu<b>en</b> Laptop|mit der / einer neu<b>en</b> Maschine|mit dem / einem neu<b>en</b> Programm|mit den neu<b>en</b> Kabel<b>n</b>'])}
  <p>Ordinal numbers work the same way: <span class="ex">am erst<b>en</b> Mai, im dritt<b>en</b> Stock, zum zweit<b>en</b> Mal</span>.</p>`,
  ex: [
    mc('Ich arbeite mit einem ___ Programm.', ['neuen', 'neues', 'neue'], 0),
    gap('Wir wohnen in einer klein___ Wohnung.', 'en'),
    mc('Das Büro ist im ___ Stock.', ['dritten', 'dritte', 'drittem'], 0),
    gap('Am erst___ Mai ist Feiertag.', 'en'),
    mc('Sie spricht mit dem ___ Kunden.', ['neuen', 'neue', 'neuem'], 0),
    gap('Er fährt mit seinem alt___ Auto.', 'en'),
    mc('Welche Form ist richtig?', ['mit den neuen Kollegen', 'mit die neue Kollegen', 'mit den neue Kollegen'], 0),
    wr('Auf Deutsch: <i>I work with a new colleague (f.).</i>', 'Ich arbeite mit einer neuen Kollegin')
  ] },

'a2-17': { level: 'A2', title: 'Komparativ: schneller als, so schnell wie', sub: 'Comparing things',
  book: { ga: 'Kap. 42, S. 102–103', dg: '§40, S. 242' },
  concept: `<div class="rule">Different → adjective + <b>-er</b> + <b>als</b>: <span class="ex">Mein Laptop ist schnell<b>er als</b> deiner.</span><br>Equal → <b>so</b> … <b>wie</b>: <span class="ex">Das Projekt ist so groß wie das letzte.</span></div>
  ${T(['Type|Examples', 'add -er|schnell → schneller, billig → billiger', 'umlaut + -er|alt → älter, groß → größer, warm → wärmer, lang → länger, jung → jünger', 'irregular|gut → <b>besser</b>, viel → <b>mehr</b>, gern → <b>lieber</b>, hoch → <b>höher</b>'])}
  <p>Before a noun the comparative also takes an ending: <span class="ex">ein schneller<b>er</b> Laptop, die größer<b>e</b> Anlage</span>.</p>`,
  ex: [
    gap('München ist teurer ___ Berlin.', 'als'),
    gap('Das Projekt ist so groß ___ das letzte.', 'wie'),
    mc('Mein Laptop ist ___ als deiner.', ['schneller', 'schnellerer', 'mehr schnell'], 0),
    mc('gut → ?', ['besser', 'guter', 'güter'], 0),
    gap('Ich trinke ___ Tee als Kaffee. (gern)', 'lieber'),
    mc('Im Sommer ist es ___ als im Winter.', ['wärmer', 'warmer', 'mehr warm'], 0),
    gap('Diese Anlage produziert ___ Strom als die alte. (viel)', 'mehr'),
    wr('Auf Deutsch: <i>The new model is better than the old one.</i>', 'Das neue Modell ist besser als das alte')
  ] },

'a2-18': { level: 'A2', title: 'deshalb, trotzdem, sonst, dann', sub: 'Connectors that count as position 1',
  book: { ga: 'Kap. 45, S. 110–111', dg: '§24, S. 156' },
  concept: `<p>These words take <b>position 1</b>, so the verb follows straight after them and the subject moves behind the verb.</p>
  ${T(['Word|Meaning|Example', 'deshalb / darum|therefore, that’s why|Ich bin krank, deshalb <b>bleibe ich</b> zu Hause.', 'trotzdem|nevertheless|Es regnet, trotzdem <b>fahre ich</b> mit dem Rad.', 'sonst|otherwise|Beeil dich, sonst <b>verpasst du</b> den Zug.', 'dann / danach|then / after that|Zuerst lese ich die E-Mails, dann <b>trinke ich</b> Kaffee.', 'außerdem|besides, also|Außerdem <b>brauchen wir</b> mehr Zeit.'])}
  <div class="warn">Compare: <b>denn</b> (position 0): <i>…, denn ich bin krank.</i> · <b>deshalb</b> (position 1): <i>…, deshalb bin ich zu Hause.</i></div>`,
  ex: [
    mc('Ich bin krank, deshalb ___ zu Hause.', ['bleibe ich', 'ich bleibe', 'bleibe'], 0),
    ord('Es regnet, trotzdem fahre ich mit dem Rad.', 'trotzdem → verb → subject.'),
    mc('Beeil dich, ___ verpasst du den Zug!', ['sonst', 'deshalb', 'trotzdem'], 0),
    gap('Zuerst lese ich die E-Mails, ___ trinke ich einen Kaffee. (then)', 'dann/danach'),
    mc('Der Zug hatte Verspätung, ___ bin ich zu spät gekommen.', ['deshalb', 'trotzdem', 'sonst'], 0),
    mc('Ich bin müde. ___ gehe ich heute ins Fitnessstudio.', ['Trotzdem', 'Deshalb', 'Sonst'], 0, 'Tired, but going anyway → trotzdem.'),
    ord('Ich lerne jeden Tag, deshalb verstehe ich mehr.', 'deshalb → verb → subject.'),
    wr('Join with „deshalb“: <i>Ich möchte in Deutschland arbeiten. Ich lerne Deutsch.</i>', 'Ich möchte in Deutschland arbeiten deshalb lerne ich Deutsch')
  ] },

'a2-19': { level: 'A2', title: 'Nebensätze mit weil, wenn, dass', sub: 'The verb goes to the end',
  book: { ga: 'Kap. 46, S. 112–113', dg: '§25, S. 165' },
  concept: `<div class="rule">After <b>weil</b> (because), <b>wenn</b> (if / whenever) and <b>dass</b> (that) the conjugated verb goes to the <b>end</b>.<br><span class="ex">Ich bleibe zu Hause, weil ich krank <b>bin</b>.</span></div>
  ${T(['Verb type|In a Nebensatz', 'normal|…, weil ich müde <b>bin</b>.', 'separable|…, weil ich früh <b>aufstehe</b>. (together again!)', 'modal|…, weil ich arbeiten <b>muss</b>.', 'Perfekt|…, weil ich lange gearbeitet <b>habe</b>.'])}
  <p>If the Nebensatz comes <b>first</b>, the main clause starts with its verb: <span class="ex">Wenn ich Zeit habe, <b>komme</b> ich.</span></p>`,
  ex: [
    mc('Ich bleibe zu Hause, weil ich krank ___.', ['bin', 'sein', 'ist'], 0),
    ord('Ich lerne Deutsch, weil ich in München arbeiten möchte.', 'Modal verb at the very end.'),
    mc('Ich glaube, dass der Test morgen ___.', ['beginnt', 'beginnen', 'begonnen'], 0),
    gap('Wenn du Zeit ___, ruf mich an. (haben)', 'hast'),
    mc('Wenn ich Zeit habe, ___ ich dich.', ['besuche', 'ich besuche', 'besuchen'], 0, 'Nebensatz first → main clause starts with the verb.'),
    ord('Er sagt, dass er morgen früher kommt.', 'dass … verb at the end.'),
    gap('Ich komme zu spät, weil ich den Bus ___ ___. (verpassen, Perfekt)', ['verpasst', 'habe'], 'Perfekt in a Nebensatz: participle, then haben at the end.'),
    wr('Join with „weil“: <i>Ich bin müde. Ich habe schlecht geschlafen.</i>', 'Ich bin müde weil ich schlecht geschlafen habe')
  ] },

'a2-20': { level: 'A2', title: 'Komposita und Genusregeln', sub: 'How long words work, and how to guess der, die, das',
  book: { ga: 'Kap. 47 und 49, S. 116–117, 120–121', dg: '§3, S. 19' },
  concept: `<div class="rule">In a compound noun the <b>last word</b> decides the meaning and the article: <span class="ex">der Strom + <b>das</b> Netz = <b>das</b> Stromnetz</span>. Often an <b>-s-</b> joins the parts: <i>der Arbeit<b>s</b>platz, der Wohnung<b>s</b>schlüssel</i>.</div>
  ${T(['Article|Endings and groups|Examples', 'die|-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur|die Lösung, die Information, die Technik', 'der|-er (person/tool), -ling, -ismus; days, months, seasons|der Rechner, der Optimismus, der Montag', 'das|-chen, -lein, -ment, -um; verbs as nouns|das Mädchen, das Dokument, das Zentrum, das Essen'])}
  <p class="ex">Das [[Stromnetz|power grid|das Stromnetz]] braucht mehr [[Speicher|storage|der Speicher]].</p>`,
  ex: [
    mc('der Strom + das Netz = ?', ['das Stromnetz', 'der Stromnetz', 'die Stromnetz'], 0),
    mc('die Wohnung + der Schlüssel = ?', ['der Wohnungsschlüssel', 'die Wohnungschlüssel', 'das Wohnungsschlüssel'], 0),
    mc('___ Lösung', ['die', 'der', 'das'], 0, '-ung → die'),
    mc('___ Mädchen', ['das', 'die', 'der'], 0, '-chen → das'),
    mc('___ Information', ['die', 'der', 'das'], 0, '-ion → die'),
    mc('___ Optimismus', ['der', 'die', 'das'], 0, '-ismus → der'),
    mc('___ Dokument', ['das', 'der', 'die'], 0, '-ment → das'),
    mc('Was ist ein Kinderarzt?', ['a doctor for children', 'a child who is a doctor', 'a children’s hospital'], 0, 'The last part is the main word: der Arzt.'),
    mc('___ Gesellschaft', ['die', 'der', 'das'], 0, '-schaft → die')
  ] },

'a2-21': { level: 'A2', title: 'Wörter bauen', sub: '-ung, -er, -in, un-, -bar, -los and verbs like kennenlernen',
  book: { ga: 'Kap. 48 und 51, S. 118–119, 124–125' },
  concept: `${T(['Pattern|Meaning|Examples', 'verb + -ung|the action (always die)|messen → die Messung, planen → die Planung', 'verb + -er / -erin|the person|lehren → der Lehrer / die Lehrerin', 'un- + adjective|the opposite|möglich → unmöglich, klar → unklar', 'verb + -bar|can be done|lesen → lesbar, machen → machbar', 'noun + -los|without|die Arbeit → arbeitslos, der Fehler → fehlerlos', 'noun + -chen|small (always das)|das Haus → das Häuschen'])}
  <p>Some verbs are built from two words: <i>kennenlernen, spazieren gehen, Rad fahren, einkaufen gehen</i>. <span class="ex">Ich habe sie auf einer Party kennengelernt.</span></p>`,
  ex: [
    mc('messen → die ___ (noun)', ['Messung', 'Messe', 'Messheit'], 0),
    gap('lehren → der Lehrer → die ___ (f.)', 'Lehrerin'),
    mc('lesbar means:', ['readable', 'unread', 'reader'], 0),
    gap('möglich → ___ (opposite)', 'unmöglich'),
    mc('arbeitslos means:', ['unemployed', 'workaholic', 'part-time'], 0),
    mc('Wir gehen nach dem Essen ___.', ['spazieren', 'spaziert', 'spazierend'], 0),
    gap('Ich habe meine Kollegin auf einer Party ___. (kennenlernen)', 'kennengelernt'),
    mc('planen → ?', ['die Planung', 'die Planheit', 'das Planchen'], 0)
  ] },

'a2-22': { level: 'A2', title: 'Kleine Wörter: mal, doch, ja, denn, halt', sub: 'Particles that make you sound natural',
  book: { ga: 'Kap. 50, S. 122–123' },
  concept: `<p>Particles don't change the facts, they change the <b>tone</b>. Germans use them all the time.</p>
  ${T(['Particle|Effect|Example', 'mal|softens a request|Kannst du mal kurz helfen?', 'doch|urges, or “you know that”|Komm doch mit! · Das weißt du doch!', 'ja|surprise; shared knowledge|Das ist ja super! · Wir kennen uns ja schon.', 'denn|interest in a question|Was ist denn los?', 'halt / eben|“that’s just how it is”|Das ist halt so.'])}
  <div class="rule">Start with <b>mal</b> and <b>denn</b>: they make requests polite and questions friendly.</div>`,
  ex: [
    mc('Kannst du ___ kurz helfen? (softer)', ['mal', 'denn', 'ja'], 0),
    mc('Was ist ___ los? (interested question)', ['denn', 'mal', 'doch'], 0),
    mc('Komm ___ mit! Es wird lustig.', ['doch', 'denn', 'ja'], 0),
    mc('Das ist ___ super! (surprise)', ['ja', 'denn', 'mal'], 0),
    mc('What does „Das ist halt so.“ mean?', ['That’s just how it is.', 'That’s not true.', 'That’s very good.'], 0),
    mc('Which sentence is a friendly request?', ['Schick mir mal die Datei.', 'Schick mir denn die Datei.', 'Schick mir ja die Datei.'], 0),
    mc('„Du weißt doch, dass ich heute arbeite!“ The speaker is …', ['reminding you of something you already know', 'asking a question', 'very happy'], 0),
    gap('Wie heißt du ___? (interest in a question)', 'denn')
  ] }
});

Object.assign(TESTS, {
'a2-u5': { level: 'A2', kind: 'unit', title: 'Kurztest: Satz und Objekte', sub: 'Satzklammer, Verben mit Dativ, Dativ + Akkusativ, wer/wen/wem',
  ex: [
    ord('Ich habe gestern meinen Chef angerufen.', 'Perfekt: haben in position 2.', ['Gestern habe ich meinen Chef angerufen']),
    mc('Das Projekt gefällt ___ sehr. (us)', ['uns', 'wir', 'unser'], 0),
    gap('Kannst du ___ Kundin die Rechnung schicken?', 'der'),
    mc('Ich habe den Bericht. Ich schicke ___ heute.', ['ihn dir', 'dir ihn', 'ihm dich'], 0),
    mc('___ hast du das Paket gegeben? — Dem Hausmeister.', ['Wem', 'Wen', 'Wer'], 0),
    gap('Der Laptop gehört ___ Firma.', 'der'),
    mc('Mir ___ die Worte.', ['fehlen', 'fehlt', 'fehle'], 0),
    mc('___ fährst du zur Arbeit? — Mit dem Rad.', ['Womit', 'Mit wem', 'Wohin'], 0),
    gap('Wir müssen das Problem heute noch ___. (lösen)', 'lösen'),
    wr('Auf Deutsch: <i>Can you show me the plant?</i> (zeigen, die Anlage, du)', 'Kannst du mir die Anlage zeigen')
  ] },
'a2-u6': { level: 'A2', kind: 'unit', title: 'Kurztest: Verben 2', sub: 'Perfekt mit sein, Partizip II, Modalverben im Präteritum, reflexive Verben',
  ex: [
    mc('Wir ___ mit der U-Bahn gefahren.', ['sind', 'haben', 'hat'], 0),
    mc('Er ___ heute früh aufgewacht.', ['ist', 'hat', 'sind'], 0),
    gap('anfangen → wir haben ___', 'angefangen'),
    gap('telefonieren → ich habe ___', 'telefoniert'),
    gap('Ich ___ gestern nicht kommen. (können)', 'konnte'),
    mc('Was ___ gestern im Labor passiert?', ['ist', 'hat', 'haben'], 0),
    gap('Wir treffen ___ morgen um zehn.', 'uns'),
    mc('Ich interessiere ___ für Robotik.', ['mich', 'mir', 'sich'], 0),
    mc('Im Gespräch: Gestern ___ ich keine Lust.', ['hatte', 'habe gehabt', 'hatte gehabt'], 0),
    wr('Perfekt: <i>Ich bleibe heute zu Hause.</i>', 'Ich bin heute zu Hause geblieben')
  ] },
'a2-u7': { level: 'A2', kind: 'unit', title: 'Kurztest: wo, wohin, woher', sub: 'Akkusativ-Präpositionen, Wechselpräpositionen, zu/nach/in, bei, aus/von',
  ex: [
    mc('Ohne ___ Hilfe schaffe ich das nicht.', ['deine', 'deiner', 'deinen'], 0),
    mc('Ich stelle die Kiste ___ Ecke.', ['in die', 'in der', 'im'], 0),
    mc('Die Kiste steht ___ Ecke.', ['in der', 'in die', 'ins'], 0),
    mc('Wir fahren am Wochenende ___ Österreich.', ['nach', 'in', 'zu'], 0),
    gap('Ich muss noch ___ Post. (zu + der)', 'zur'),
    mc('Er ist gerade ___ Friseur.', ['beim', 'zum', 'vom'], 0),
    mc('Sie kommt gerade ___ Supermarkt.', ['aus dem', 'im', 'zum'], 0),
    gap('Das Geschenk ist ___ dich. (for)', 'für'),
    mc('Wir fliegen ___ USA.', ['in die', 'nach', 'zu den'], 0, 'die USA (plural article) → in die USA.'),
    wr('Auf Deutsch: <i>I am coming from work.</i> (die Arbeit)', 'Ich komme von der Arbeit')
  ] },
'a2-u8': { level: 'A2', kind: 'unit', title: 'Kurztest: Adjektive', sub: 'Adjektivendungen, Dativ, Komparativ',
  ex: [
    mc('Das ist eine ___ Idee.', ['gute', 'guter', 'gutes'], 0),
    gap('Wir haben einen neu___ Kollegen.', 'en'),
    mc('Der ___ Kaffee ist kalt.', ['schwarze', 'schwarzen', 'schwarzer'], 0),
    gap('Ich arbeite mit dem alt___ Programm.', 'en'),
    mc('Hamburg ist ___ als München.', ['größer', 'großer', 'mehr groß'], 0),
    gap('Sie spricht so gut Deutsch ___ ihr Mann.', 'wie'),
    mc('Ich esse ___ Reis als Nudeln.', ['lieber', 'gerner', 'mehr gern'], 0),
    gap('Das ist ein schön___ Büro.', 'es'),
    mc('Im ___ Stock ist die Kantine.', ['ersten', 'erste', 'erster'], 0),
    wr('Auf Deutsch: <i>I need a bigger screen.</i> (der Bildschirm)', 'Ich brauche einen größeren Bildschirm')
  ] },
'a2-u9': { level: 'A2', kind: 'unit', title: 'Kurztest: Sätze verbinden', sub: 'deshalb/trotzdem, weil/wenn/dass, Wortbildung, Partikeln',
  ex: [
    mc('Ich habe Hunger, deshalb ___ ich jetzt.', ['esse', 'ich esse', 'essen'], 0),
    ord('Ich komme nicht, weil ich arbeiten muss.', 'Modal verb at the end of the Nebensatz.'),
    gap('Wenn es ___, bleibe ich zu Hause. (regnen)', 'regnet'),
    mc('Ich hoffe, dass du bald ___.', ['kommst', 'kommen', 'kommt'], 0),
    mc('Es ist spät. ___ arbeiten wir weiter.', ['Trotzdem', 'Deshalb', 'Sonst'], 0),
    mc('der Wind + die Energie = ?', ['die Windenergie', 'der Windenergie', 'das Windenergie'], 0),
    mc('___ Rechnung', ['die', 'der', 'das'], 0),
    gap('erklären → die ___ (noun)', 'Erklärung'),
    mc('Gib mir ___ den Stift, bitte.', ['mal', 'denn', 'ja'], 0),
    wr('Join with „weil“: <i>Ich lerne Deutsch. Ich will eine Stelle in München finden.</i>', 'Ich lerne Deutsch weil ich eine Stelle in München finden will')
  ] },
'a2-final': { level: 'A2', kind: 'level', title: 'Großer Test: A2', sub: '20 questions across all A2 topics. Score 80% or more and all of A2 counts as done.',
  ex: [
    ord('Kannst du mir bitte das Dokument schicken?', 'Modal first, infinitive last.', ['Kannst du mir das Dokument bitte schicken']),
    mc('Wie geht es ___? (you, Sie)', ['Ihnen', 'Sie', 'Ihr'], 0),
    mc('Ich zeige ___ das Labor.', ['dem neuen Kollegen', 'den neuen Kollegen', 'der neue Kollege'], 0),
    mc('___ hast du gestern angerufen?', ['Wen', 'Wem', 'Wer'], 0),
    gap('Wann ___ ihr in München angekommen?', 'seid'),
    gap('Sie hat den Fehler sofort ___. (finden)', 'gefunden'),
    gap('Leider ___ wir nicht länger bleiben. (dürfen, Präteritum)', 'durften'),
    gap('Ich habe ___ sehr über das Geschenk gefreut.', 'mich'),
    mc('Ich lege das Buch ___ Regal.', ['ins', 'im', 'in dem'], 0),
    mc('Wir fahren im Sommer ___ Spanien.', ['nach', 'in', 'zu'], 0),
    mc('Sie arbeitet ___ einer Bank.', ['bei', 'zu', 'an'], 0),
    mc('Ich komme gerade ___ Zahnarzt.', ['vom', 'aus dem', 'beim'], 0),
    gap('Das ist ein interessant___ Projekt.', 'es'),
    mc('Sie wohnt in einer ___ Wohnung.', ['schönen', 'schöne', 'schöner'], 0),
    gap('Mein Bruder ist älter ___ ich.', 'als'),
    mc('Ich habe keine Zeit, ___ kann ich nicht kommen.', ['deshalb', 'weil', 'denn'], 0),
    ord('Ich glaube, dass das Projekt pünktlich fertig wird.', 'dass … verb at the end.'),
    gap('Ich rufe dich an, wenn ich zu Hause ___. (sein)', 'bin'),
    mc('___ Bedienung', ['die', 'der', 'das'], 0),
    wr('Perfekt: <i>Wir steigen am Marienplatz aus.</i>', 'Wir sind am Marienplatz ausgestiegen')
  ] }
});
