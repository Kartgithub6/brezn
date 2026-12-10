/* B1, part 2 (Days 13–20): Konjunktiv II, Passiv, werden, lassen, prefixes, position verbs, Genitiv. Original content. */
Object.assign(LESSONS, {

'b1-06': { level: 'B1', title: 'Konjunktiv II: Formen', sub: 'würde, hätte, wäre, könnte — the "would" forms',
  book: { ga: 'Kapitel Konjunktiv II', dg: 'Konjunktiv II: Formen' },
  concept: `<p>The Konjunktiv II talks about things that are <b>not real</b>: wishes, ideas, polite requests. Most verbs use <b>würde + infinitive</b>. A few very common verbs have their own short form.</p>
  ${T(['|sein|haben|können|alle anderen', 'ich|wäre|hätte|könnte|würde gehen', 'du|wär(e)st|hättest|könntest|würdest gehen', 'er/sie/es|wäre|hätte|könnte|würde gehen', 'wir|wären|hätten|könnten|würden gehen', 'ihr|wär(e)t|hättet|könntet|würdet gehen', 'sie/Sie|wären|hätten|könnten|würden gehen'])}
  <div class="rule">Konjunktiv II = Präteritum + <b>Umlaut</b>: war → w<b>ä</b>re, hatte → h<b>ä</b>tte, konnte → k<b>ö</b>nnte, musste → m<b>ü</b>sste, durfte → d<b>ü</b>rfte, wusste → w<b>ü</b>sste.<br><b>sollte</b> and <b>wollte</b> get no umlaut.</div>
  <p>Also common: <i>käme, ginge, gäbe, bräuchte</i>. With all other verbs, <b>würde + infinitive</b> is always correct.</p>
  <p class="ex">Ich hätte gern einen Kaffee. Das wäre super! Könnten Sie mir kurz [[helfen|to help|helfen + Dat]]?</p>`,
  ex: [
    mc('Ich ___ gern mehr Zeit.', ['hätte', 'habe', 'hatte'], 0),
    mc('Das ___ toll!', ['wäre', 'war', 'ist gewesen'], 0),
    gap('Wir ___ morgen kommen, wenn ihr wollt. (können)', 'könnten'),
    gap('Du ___ mehr schlafen. (sollen, Rat)', 'solltest'),
    mc('Ich ___ gern ein neues Fahrrad kaufen.', ['würde', 'wurde', 'wird'], 0),
    gap('Wenn ich die Antwort ___, würde ich sie dir sagen. (wissen)', 'wüsste'),
    mc('___ Sie mir bitte helfen?', ['Könnten', 'Konnten', 'Könntet'], 0, 'Sie → könnten. Konnten is the past tense.'),
    wr('Konjunktiv II mit würde: <i>Ich gehe ins Kino.</i>', 'Ich würde ins Kino gehen')
  ] },

'b1-07': { level: 'B1', title: 'Konjunktiv II: Wünsche, Bedingungen, Rat', sub: 'Wenn ich Zeit hätte, würde ich …',
  book: { ga: 'Kapitel Konjunktiv II: irreale Bedingungen und Wünsche', dg: 'Irreale Bedingungssätze und Wunschsätze' },
  concept: `${T(['Use|German', 'Wish|Ich <b>hätte</b> gern … · Ich <b>wäre</b> gern … · Wenn ich doch … <b>hätte</b>!', 'Unreal condition|Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.', 'Advice|Du <b>solltest</b> … · An deiner Stelle <b>würde</b> ich …', 'Polite request|<b>Könnten</b> Sie …? · <b>Würden</b> Sie …?'])}
  <div class="rule">Unreal condition: both parts in Konjunktiv II. The wenn-clause sends its verb to the end; if it comes first, the main clause starts with its verb:<br><span class="ex">Wenn ich reich <b>wäre</b>, <b>würde</b> ich ein Haus am See kaufen.</span></div>
  <p class="ex">Wenn die [[Miete|rent|die Miete]] nicht so hoch wäre, würde ich in der Stadt wohnen.</p>`,
  ex: [
    mc('Wenn ich mehr Geld ___, würde ich eine größere Wohnung mieten.', ['hätte', 'habe', 'würde'], 0),
    mc('Wenn es nicht regnen ___, würden wir grillen.', ['würde', 'wäre', 'hätte'], 0),
    gap('An deiner Stelle ___ ich zum Arzt gehen.', 'würde'),
    mc('Wenn ich doch nur Urlaub ___!', ['hätte', 'habe', 'hatte'], 0),
    ord('Wenn ich Zeit hätte, würde ich mehr Sport machen.', 'wenn-clause first, then the main clause starts with würde.'),
    gap('Du ___ weniger Kaffee trinken. (Rat)', 'solltest'),
    mc('„Ich würde gern im Garten arbeiten.“ means:', ['I would like to work in the garden.', 'I worked in the garden.', 'I will work in the garden.'], 0),
    wr('Unreal: <i>Ich habe kein Auto. Deshalb fahre ich Bus.</i> → Wenn ich …', 'Wenn ich ein Auto hätte, würde ich nicht Bus fahren||Wenn ich ein Auto hätte, würde ich nicht mit dem Bus fahren||Wenn ich ein Auto hätte, müsste ich nicht Bus fahren||Wenn ich ein Auto hätte, müsste ich nicht mit dem Bus fahren')
  ] },

'b1-08': { level: 'B1', title: 'Passiv im Präsens', sub: 'Die Heizung wird repariert — the action, not the person',
  book: { ga: 'Kapitel Passiv', dg: 'Passiv: Präsens' },
  concept: `<p>The passive puts the <b>action</b> in the centre. Who does it is often unknown or unimportant: <b>werden + Partizip II</b>.</p>
  ${T(['Aktiv|Passiv', 'Der Techniker <b>repariert</b> die Heizung.|Die Heizung <b>wird</b> (vom Techniker) <b>repariert</b>.', 'Man <b>produziert</b> hier Solarmodule.|Hier <b>werden</b> Solarmodule <b>produziert</b>.'])}
  <p>werden: ich werde · du wirst · er/sie/es <b>wird</b> · wir werden · ihr werdet · sie/Sie <b>werden</b>.</p>
  <div class="rule">The Akkusativ object of the active sentence becomes the <b>subject</b> (Nominativ). The person who does it can be added with <b>von + Dativ</b>.</div>
  <p class="ex">In unserer Firma werden [[Wechselrichter|inverters|der Wechselrichter]] getestet.</p>`,
  ex: [
    mc('Das Paket ___ morgen geliefert.', ['wird', 'werden', 'ist'], 0),
    mc('Die Fenster ___ jeden Freitag geputzt.', ['werden', 'wird', 'werdet'], 0),
    gap('Hier ___ kein Englisch gesprochen.', 'wird'),
    mc('Die E-Mails werden ___ der Assistentin beantwortet.', ['von', 'durch', 'mit'], 0),
    gap('In dieser Firma ___ Windräder ___. (bauen)', ['werden', 'gebaut']),
    ord('Die Bestellung wird heute bearbeitet.', 'werden in position 2, Partizip at the end.'),
    mc('Active → passive: „Man öffnet das Geschäft um 9 Uhr.“', ['Das Geschäft wird um 9 Uhr geöffnet.', 'Das Geschäft öffnet um 9 Uhr geöffnet.', 'Das Geschäft ist um 9 Uhr öffnen.'], 0),
    wr('Passiv: <i>Der Arzt untersucht den Patienten.</i>', 'Der Patient wird vom Arzt untersucht||Der Patient wird von dem Arzt untersucht')
  ] },

'b1-09': { level: 'B1', title: 'Passiv: Vergangenheit und Modalverben', sub: 'wurde gebaut, ist gebaut worden, muss gebaut werden',
  book: { ga: 'Kapitel Passiv: Präteritum, Perfekt, mit Modalverben', dg: 'Passiv: Zeitformen; Passiv mit Modalverben' },
  concept: `${T(['Form|Example', 'Präteritum|Die Brücke <b>wurde</b> 1990 <b>gebaut</b>.', 'Perfekt|Die Brücke <b>ist</b> 1990 <b>gebaut worden</b>.', 'with a modal verb|Die Brücke <b>muss</b> repariert <b>werden</b>.'])}
  <div class="rule">In texts about history and reports, the <b>Präteritum</b> passive (wurde) is the most common. In the Perfekt it is <b>worden</b> — never geworden.</div>
  <p class="ex">Das Telefon wurde 1876 [[erfunden|invented|erfinden]]. Die Rechnung muss bis Freitag bezahlt werden.</p>`,
  ex: [
    mc('Das Telefon ___ 1876 erfunden.', ['wurde', 'wird', 'ist'], 0),
    gap('Die alten Häuser ___ im Jahr 1970 abgerissen. (Präteritum)', 'wurden'),
    mc('Der Brief ist gestern geschickt ___.', ['worden', 'geworden', 'werden'], 0),
    gap('Die Rechnung muss bis Freitag bezahlt ___.', 'werden'),
    mc('Das Problem ___ leider nicht gelöst werden.', ['konnte', 'wurde', 'hat'], 0),
    ord('Das Fahrrad wurde gestern repariert.', 'wurde in position 2, Partizip at the end.'),
    mc('Wann ___ der Kölner Dom fertig gebaut?', ['wurde', 'wird', 'hat'], 0),
    wr('Passiv Präteritum: <i>Man baute das Rathaus 1905.</i>', 'Das Rathaus wurde 1905 gebaut')
  ] },

'b1-10': { level: 'B1', title: 'Futur I und die Funktionen von werden', sub: 'werden: become, will, probably, and the passive',
  book: { ga: 'Kapitel Futur I; werden', dg: 'Futur I und II; werden als Vollverb' },
  concept: `${T(['Function|Example', '<b>become</b> (full verb)|Ich <b>werde</b> Ingenieur. Es <b>wird</b> kalt.', '<b>Futur I</b>: plan, promise, prediction|Ich <b>werde</b> dich morgen <b>anrufen</b>.', '<b>assumption</b> (+ wohl)|Er <b>wird</b> wohl krank <b>sein</b>.', '<b>passive</b>|Das Auto <b>wird</b> repariert.'])}
  <div class="rule">For plans, Germans usually use the <b>present</b> + a time word: <i>Morgen fahre ich nach Berlin.</i> Futur I sounds more like a promise, a prediction or a guess.</div>
  <p class="ex">Keine Sorge, ich werde pünktlich sein. — Sie wird wohl im [[Stau|traffic jam|der Stau]] stehen.</p>`,
  ex: [
    mc('Morgen ___ es regnen.', ['wird', 'wurde', 'würde'], 0),
    mc('„Er wird wohl im Stau stehen.“ means:', ['He is probably stuck in traffic.', 'He will stand in traffic tomorrow.', 'He was stuck in traffic.'], 0),
    gap('Ich ___ dir morgen helfen, versprochen! (werden)', 'werde'),
    mc('Meine Schwester ___ Ärztin.', ['wird', 'werdet', 'wirst'], 0),
    gap('___ ihr am Wochenende zu Hause sein? (werden)', 'Werdet'),
    mc('Which function? „Der Brief wird morgen verschickt.“', ['Passiv', 'Futur I', 'Vermutung'], 0),
    ord('Ich werde nächstes Jahr die B2-Prüfung machen.', 'werden in position 2, infinitive at the end.'),
    wr('Futur I: <i>Wir kaufen ein neues Auto.</i>', 'Wir werden ein neues Auto kaufen')
  ] },

'b1-11': { level: 'B1', title: 'lassen', sub: 'Ich lasse mein Auto reparieren — having things done',
  book: { ga: 'Kapitel lassen', dg: 'lassen' },
  concept: `${T(['Meaning|Example', 'someone else does it|Ich <b>lasse</b> mein Auto reparieren.', 'allow|Meine Eltern <b>lassen</b> mich allein reisen.', 'leave something|Ich habe mein Handy zu Hause <b>gelassen</b>.', 'suggestion|<b>Lass</b> uns einen Kaffee trinken!'])}
  <p>Forms: ich lasse · du l<b>ä</b>sst · er/sie/es l<b>ä</b>sst · wir lassen · ihr lasst · sie lassen.</p>
  <div class="rule">Perfekt with another verb: two infinitives, no Partizip: <i>Ich habe mein Auto reparieren <b>lassen</b>.</i><br>Alone: <i>Ich habe das Handy zu Hause <b>gelassen</b>.</i></div>
  <p class="ex">Wir lassen die Heizung jedes Jahr [[warten|to service|warten (eine Anlage)]].</p>`,
  ex: [
    mc('Ich ___ meine Haare schneiden.', ['lasse', 'lässt', 'lassen'], 0),
    gap('Er ___ sein Fahrrad reparieren. (lassen)', 'lässt'),
    mc('Ich habe den Laptop reparieren ___.', ['lassen', 'gelassen', 'lässt'], 0, 'With another infinitive: lassen, not gelassen.'),
    mc('Ich habe meine Brille im Büro ___.', ['gelassen', 'lassen', 'gelasst'], 0),
    gap('___ uns morgen zusammen lernen!', 'Lass/Lasst'),
    mc('„Mein Chef lässt mich heute früher gehen.“ means:', ['My boss lets me leave early today.', 'My boss makes me leave early.', 'My boss leaves early today.'], 0),
    ord('Wir lassen die Heizung jedes Jahr warten.', 'lassen in position 2, the other infinitive at the end.'),
    wr('Mit „lassen“: <i>Ein Fotograf macht ein Foto von mir.</i> → Ich …', 'Ich lasse ein Foto von mir machen||Ich lasse mich fotografieren')
  ] },

'b1-12': { level: 'B1', title: 'Trennbar oder untrennbar?', sub: 'anrufen, verstehen, wiederholen',
  book: { ga: 'Kapitel trennbare und untrennbare Verben', dg: 'Trennbare und untrennbare Verben' },
  concept: `${T(['Prefix|Präsens|Perfekt', '<b>separable</b> (stressed): an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-|Ich <b>rufe</b> dich <b>an</b>.|Ich habe dich an<b>ge</b>rufen.', '<b>inseparable</b>: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-|Ich <b>verstehe</b> das.|Ich habe das verstanden. (no ge-)', '<b>both</b>: über-, unter-, um-, durch-, wieder-|Ich <b>wiederhole</b> die Regel.|Ich habe die Regel wiederholt.'])}
  <div class="rule">Separable: prefix at the end, <b>-ge-</b> in the middle of the Partizip, <b>zu</b> in the middle of the infinitive (an<b>zu</b>rufen). Inseparable: never split, no ge-.</div>
  <p>With über-, unter-, wieder- the meaning decides: <i>übersetzen</i> (translate, inseparable) — <i>übersetzen</i> (ferry across, separable). In everyday German, the inseparable meaning is far more common.</p>`,
  ex: [
    gap('Der Zug ___ um 8 Uhr ___. (ankommen)', ['kommt', 'an']),
    mc('Partizip von „bezahlen“:', ['bezahlt', 'gebezahlt', 'bezahlen'], 0),
    mc('Partizip von „einkaufen“:', ['eingekauft', 'geeinkauft', 'einkauft'], 0),
    gap('Ich ___ den Text ins Englische. (übersetzen, translate)', 'übersetze'),
    mc('Partizip von „wiederholen“ (to repeat):', ['wiederholt', 'wiedergeholt', 'gewiederholt'], 0),
    gap('Ich habe vergessen, dich ___. (anrufen)', 'anzurufen'),
    ord('Ich stehe jeden Tag um sechs Uhr auf.', 'Separable verb: prefix at the end.'),
    wr('Perfekt: <i>Ich erkläre dir die Aufgabe.</i>', 'Ich habe dir die Aufgabe erklärt')
  ] },

'b1-13': { level: 'B1', title: 'stellen/stehen, legen/liegen, setzen/sitzen, hängen', sub: 'Wohin? or Wo? — movement and position',
  book: { ga: 'Kapitel Wechselpräpositionen mit Positionsverben', dg: 'Verben der Position: stellen – stehen usw.' },
  concept: `${T(['Movement: wohin? + Akkusativ|Position: wo? + Dativ', '<b>stellen</b> – stellte – hat gestellt|<b>stehen</b> – stand – hat gestanden', '<b>legen</b> – legte – hat gelegt|<b>liegen</b> – lag – hat gelegen', '<b>setzen</b> – setzte – hat gesetzt|<b>sitzen</b> – saß – hat gesessen', '<b>hängen</b> – hängte – hat gehängt|<b>hängen</b> – hing – hat gehangen'])}
  <div class="rule">Movement verbs are <b>regular</b> and take the <b>Akkusativ</b>: <i>Ich stelle die Flasche in <b>den</b> Kühlschrank.</i><br>Position verbs are <b>irregular</b> and take the <b>Dativ</b>: <i>Die Flasche steht in <b>dem</b> (im) Kühlschrank.</i></div>
  <p><b>stehen</b> = upright (a bottle, a lamp), <b>liegen</b> = flat (a book, a phone), <b>hängen</b> = on a wall or hook.</p>`,
  ex: [
    mc('Ich ___ das Buch auf den Tisch.', ['lege', 'liege', 'lag'], 0),
    mc('Das Buch ___ auf dem Tisch.', ['liegt', 'legt', 'gelegt'], 0),
    gap('Ich stelle die Flasche in ___ Kühlschrank.', 'den'),
    gap('Die Flasche steht in ___ Kühlschrank.', 'dem'),
    mc('Wo ___ mein Mantel? — An der Garderobe.', ['hängt', 'hängst', 'gehängt'], 0),
    mc('Er hat sich auf ___ Sofa gesetzt.', ['das', 'dem', 'der'], 0, 'Movement (sich setzen) → Akkusativ.'),
    gap('Gestern ___ wir zwei Stunden im Stau. (stehen, Präteritum)', 'standen'),
    mc('Ich habe das Bild an die Wand ___.', ['gehängt', 'gehangen', 'hängen'], 0),
    wr('Wohin? <i>der Laptop → der Schreibtisch (legen)</i> → Ich …', 'Ich lege den Laptop auf den Schreibtisch')
  ] },

'b1-14': { level: 'B1', title: 'Genitiv und n-Deklination', sub: 'das Büro des Chefs, mit dem Kollegen',
  book: { ga: 'Kapitel Genitiv; n-Deklination', dg: 'Deklination des Substantivs; n-Deklination' },
  concept: `${T(['|bestimmt|unbestimmt', 'maskulin|<b>des</b> Mann<b>es</b>|<b>eines</b> Mann<b>es</b>', 'neutral|<b>des</b> Kind<b>es</b>|<b>eines</b> Kind<b>es</b>', 'feminin|<b>der</b> Frau|<b>einer</b> Frau', 'Plural|<b>der</b> Kollegen|—'])}
  <p>Masculine and neuter nouns get <b>-s</b> or <b>-es</b> in the Genitiv. In speech, people often say <i>von + Dativ</i>: das Büro <b>vom</b> Chef. In writing, use the Genitiv: das Büro <b>des</b> Chefs.</p>
  <div class="rule"><b>n-Deklination</b>: some masculine nouns add <b>-(e)n</b> in every case except Nominativ singular: nouns ending in <b>-e</b> (der Kollege, Kunde, Junge), in <b>-ent, -ant, -ist</b> (Student, Praktikant, Polizist), and a few more (Herr, Mensch, Nachbar).<br><span class="ex">der Kollege → den Kolleg<b>en</b> → dem Kolleg<b>en</b> → des Kolleg<b>en</b></span></div>`,
  ex: [
    mc('Das ist das Auto ___ Nachbarin.', ['der', 'des', 'die'], 0),
    gap('Der Name des Projekt___ ist noch geheim.', 'es/s'),
    mc('Ich spreche gleich mit dem ___.', ['Kunden', 'Kunde', 'Kundes'], 0),
    mc('Kennst du schon den neuen ___?', ['Praktikanten', 'Praktikant', 'Praktikants'], 0),
    gap('Das ist die Tasche ___ Kollegen. (der Kollege)', 'des'),
    mc('Wir haben einen ___ nach dem Weg gefragt.', ['Polizisten', 'Polizist', 'Polizists'], 0),
    mc('Spoken German often says: „das Büro ___ Chef“', ['vom', 'von der', 'des'], 0),
    gap('Ich habe gestern mit Herr___ Schmidt telefoniert.', 'n'),
    wr('Genitiv: <i>das Zimmer + mein Bruder</i>', 'das Zimmer meines Bruders')
  ] }
});

Object.assign(TESTS, {
'b1-u2': { level: 'B1', kind: 'unit', title: 'Kurztest: Konjunktiv II und Passiv', sub: 'würde, hätte, wäre; wenn … würde; Passiv in Präsens, Präteritum, mit Modalverben',
  ex: [
    mc('Ich ___ gern Urlaub am Meer.', ['hätte', 'habe', 'hatte'], 0),
    gap('Wenn ich du ___, würde ich das Angebot annehmen. (sein)', 'wäre'),
    mc('___ Sie das Fenster schließen? (höflich)', ['Könnten', 'Konnten', 'Können sich'], 0),
    mc('Wenn wir mehr Zeit hätten, ___ wir öfter kochen.', ['würden', 'werden', 'wurden'], 0),
    gap('Du ___ früher ins Bett gehen. (Rat: sollen)', 'solltest'),
    mc('Der Müll ___ jeden Dienstag abgeholt.', ['wird', 'werden', 'ist'], 0),
    gap('Hier ___ Autos ___. (reparieren, Passiv Präsens)', ['werden', 'repariert']),
    mc('Das Museum ___ 1903 gegründet.', ['wurde', 'wird', 'würde'], 0),
    mc('Die Arbeit muss heute noch erledigt ___.', ['werden', 'worden', 'wird'], 0),
    mc('Der Vertrag ist gestern unterschrieben ___.', ['worden', 'geworden', 'werden'], 0),
    wr('Passiv: <i>Man bezahlt die Rechnung online.</i>', 'Die Rechnung wird online bezahlt'),
    wr('Irreal: <i>Ich habe keine Zeit. Ich komme nicht.</i> → Wenn ich …', 'Wenn ich Zeit hätte, würde ich kommen||Wenn ich Zeit hätte, käme ich')
  ] },

'b1-u3': { level: 'B1', kind: 'unit', title: 'Kurztest: werden, lassen, Verben, Genitiv', sub: 'Futur I, lassen, trennbar/untrennbar, stellen/stehen, Genitiv und n-Deklination',
  ex: [
    mc('Keine Sorge, ich ___ dich morgen anrufen.', ['werde', 'würde', 'wurde'], 0),
    mc('„Sie wird wohl noch im Büro sein.“ means:', ['She is probably still at the office.', 'She will be at the office tomorrow.', 'She was at the office.'], 0),
    gap('Ich ___ mein Auto in der Werkstatt reparieren. (lassen)', 'lasse'),
    mc('Hast du den Schlüssel im Auto ___?', ['gelassen', 'lassen', 'gelasst'], 0),
    mc('Partizip von „verkaufen“:', ['verkauft', 'geverkauft', 'verkaufen'], 0),
    gap('Wann ___ der Kurs ___? (anfangen)', ['fängt', 'an']),
    mc('Ich ___ die Tassen in den Schrank.', ['stelle', 'stehe', 'stand'], 0),
    mc('Die Tassen ___ im Schrank.', ['stehen', 'stellen', 'gestellt'], 0),
    gap('Er hat sich neben ___ Kollegin gesetzt.', 'die'),
    mc('Das ist das Büro ___ Chefin.', ['der', 'des', 'die'], 0),
    mc('Hast du schon mit dem neuen ___ gesprochen?', ['Kollegen', 'Kollege', 'Kolleges'], 0),
    wr('Mit „lassen“: <i>Ein Techniker installiert unsere Wärmepumpe.</i> → Wir …', 'Wir lassen unsere Wärmepumpe installieren||Wir lassen unsere Wärmepumpe von einem Techniker installieren')
  ] }
});
