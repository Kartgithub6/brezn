/* B1, part 3 (Days 21–31): nouns from adjectives, indirect questions, zu-infinitive, relative clauses,
   time clauses, purpose, paired connectors, Genitiv prepositions, adjective endings, participles. Original content. */
Object.assign(LESSONS, {

'b1-15': { level: 'B1', title: 'Adjektive als Nomen', sub: 'der Deutsche, ein Bekannter, etwas Neues',
  book: { ga: 'Kapitel Adjektive als Nomen', dg: 'Substantivierte Adjektive und Partizipien' },
  concept: `<p>An adjective can become a noun: capital letter, but it keeps its <b>adjective endings</b>.</p>
  ${T(['|with der/die|with ein/eine|plural, no article', 'masculine|der Deutsch<b>e</b>|ein Deutsch<b>er</b>|Deutsch<b>e</b>', 'feminine|die Deutsch<b>e</b>|eine Deutsch<b>e</b>|Deutsch<b>e</b>', 'Dativ|dem Deutsch<b>en</b>|einem Deutsch<b>en</b>|Deutsch<b>en</b>'])}
  <p>Common ones: <i>der/die Bekannte, Angestellte, Verwandte, Erwachsene, Jugendliche, Arbeitslose, Kranke</i>.</p>
  <div class="rule">Abstract things are neuter: <b>das Gute</b>, <b>das Neue</b>. After <i>etwas, nichts, viel, wenig</i> they end in <b>-es</b>: <i>etwas Neu<b>es</b>, nichts Besonder<b>es</b></i>. After <i>alles</i>: <b>-e</b> (alles Gut<b>e</b>!).</div>
  <p class="ex">Ein [[Bekannter|acquaintance|der/die Bekannte]] von mir arbeitet bei Siemens. Alles Gute zum Geburtstag!</p>`,
  ex: [
    mc('Mein Kollege ist ___. (deutsch)', ['Deutscher', 'Deutsche', 'Deutschen'], 0, 'No article, masculine → Deutscher.'),
    gap('Die Angestellt___ haben heute frei.', 'en'),
    mc('Ich habe heute etwas ___ gelernt.', ['Neues', 'Neue', 'neues'], 0),
    gap('Ein Bekannt___ von mir arbeitet bei Siemens.', 'er'),
    mc('Wir haben mit ___ Verwandten gefeiert.', ['den', 'die', 'der'], 0, 'mit + Dativ plural → den Verwandten.'),
    mc('Das ___ an der Sache ist, dass es nichts kostet.', ['Gute', 'Gutes', 'gute'], 0),
    gap('Für Jugendlich___ unter 18 ist der Eintritt frei.', 'e'),
    wr('As a noun: <i>ein Mann, der arbeitslos ist</i>', 'ein Arbeitsloser')
  ] },

'b1-16': { level: 'B1', title: 'Indirekte Fragen mit ob und W-Wort', sub: 'Können Sie mir sagen, wann der Zug kommt?',
  book: { ga: 'Kapitel indirekte Fragesätze', dg: 'Indirekte Fragesätze' },
  concept: `<p>Indirect questions are <b>polite</b> and very common: <i>Können Sie mir sagen …? Wissen Sie …? Ich weiß nicht … Ich frage mich …</i></p>
  ${T(['Direct|Indirect', 'Wann <b>kommt</b> der Zug?|Können Sie mir sagen, <b>wann</b> der Zug <b>kommt</b>?', '<b>Kommt</b> der Zug pünktlich?|Wissen Sie, <b>ob</b> der Zug pünktlich <b>kommt</b>?', 'Wo <b>ist</b> die Toilette?|Ich frage mich, <b>wo</b> die Toilette <b>ist</b>.'])}
  <div class="rule">W-question → keep the W-word. Yes/no question → <b>ob</b>. In both: the verb goes to the <b>end</b>.</div>
  <div class="warn"><b>ob</b> ≠ <b>wenn</b>. <i>Ich weiß nicht, ob er kommt</i> = I don't know whether he is coming.</div>`,
  ex: [
    mc('Wissen Sie, wann ___?', ['der Kurs beginnt', 'beginnt der Kurs', 'der Kurs beginnen'], 0),
    gap('Ich weiß nicht, ___ er morgen kommt. (yes/no)', 'ob'),
    mc('Können Sie mir sagen, ___ das kostet?', ['wie viel', 'ob', 'dass'], 0),
    ord('Weißt du, wo der Schlüssel liegt?', 'Indirect question: verb at the end.'),
    gap('Darf ich fragen, ___ Sie schon Erfahrung mit Python haben?', 'ob'),
    mc('„Hat das Geschäft heute geöffnet?“ → Wissen Sie, …', ['ob das Geschäft heute geöffnet hat', 'ob hat das Geschäft heute geöffnet', 'dass das Geschäft heute geöffnet hat'], 0),
    mc('Ich möchte wissen, warum der Zug Verspätung ___.', ['hat', 'haben', 'hatten'], 0),
    wr('Indirect: <i>Wo ist das Büro von Frau Klein?</i> → Können Sie mir sagen, …', 'Können Sie mir sagen, wo das Büro von Frau Klein ist||wo das Büro von Frau Klein ist')
  ] },

'b1-17': { level: 'B1', title: 'Infinitiv mit und ohne zu', sub: 'Ich muss arbeiten — ich habe keine Lust zu arbeiten',
  book: { ga: 'Kapitel Infinitiv mit zu', dg: 'Infinitiv mit und ohne zu' },
  concept: `${T(['Without zu|With zu', 'modal verbs: Ich <b>muss</b> arbeiten.|most other verbs: Ich <b>versuche</b>, pünktlich <b>zu</b> sein.', '<b>werden, lassen</b>: Ich werde kommen.|<b>anfangen, aufhören, vergessen, vorhaben</b>', '<b>gehen, sehen, hören, bleiben, lernen</b>: Wir gehen essen.|<b>Lust / Zeit / keine Angst haben</b>: Ich habe keine Lust, <b>zu</b> kochen.', '|<b>Es ist</b> wichtig / schön / schwer, … <b>zu</b> …'])}
  <div class="rule">With separable verbs, zu goes <b>in the middle</b>: an<b>zu</b>rufen, auf<b>zu</b>stehen, ein<b>zu</b>kaufen.</div>
  <p class="ex">Vergiss nicht, mich [[anzurufen|to call|anrufen]]! Es ist wichtig, regelmäßig zu üben.</p>`,
  ex: [
    mc('Ich habe keine Lust, heute ___.', ['zu kochen', 'kochen', 'gekocht'], 0),
    mc('Ich muss heute ___.', ['kochen', 'zu kochen', 'koche'], 0),
    gap('Es ist wichtig, regelmäßig ___ ___. (üben)', ['zu', 'üben']),
    gap('Hast du vor, nächstes Jahr ___? (umziehen)', 'umzuziehen'),
    mc('Wir gehen heute Abend ___.', ['essen', 'zu essen', 'gegessen'], 0),
    mc('Er hat aufgehört, ___.', ['zu rauchen', 'rauchen', 'geraucht'], 0),
    gap('Vergiss nicht, mich ___! (anrufen)', 'anzurufen'),
    wr('With zu: <i>Ich versuche: Ich spreche jeden Tag Deutsch.</i>', 'Ich versuche, jeden Tag Deutsch zu sprechen')
  ] },

'b1-18': { level: 'B1', title: 'Relativsätze 1', sub: 'der Kollege, der / den / dem …',
  book: { ga: 'Kapitel Relativsätze', dg: 'Relativsätze: Relativpronomen' },
  concept: `${T(['|masculine|feminine|neuter|plural', 'Nominativ|der|die|das|die', 'Akkusativ|<b>den</b>|die|das|die', 'Dativ|<b>dem</b>|<b>der</b>|<b>dem</b>|<b>denen</b>'])}
  <div class="rule">Two questions: (1) Which noun? → gender and number. (2) What role does it play <b>in the relative clause</b>? → case. The verb goes to the end; commas around the clause.</div>
  <p class="ex">Das ist der Kollege, <b>der</b> mir geholfen hat. (er hat geholfen → Nominativ)<br>Das ist der Kollege, <b>den</b> ich gestern getroffen habe. (ich habe ihn getroffen → Akkusativ)<br>Das ist der Kollege, <b>dem</b> ich die Datei geschickt habe. (ich habe ihm geschickt → Dativ)</p>`,
  ex: [
    mc('Das ist der Kollege, ___ mir geholfen hat.', ['der', 'den', 'dem'], 0),
    mc('Das ist der Kollege, ___ ich gestern getroffen habe.', ['den', 'der', 'dem'], 0),
    mc('Das ist die Kollegin, ___ ich die Datei geschickt habe.', ['der', 'die', 'den'], 0, 'schicken + Dativ (to her) → der.'),
    gap('Das Buch, ___ du mir geliehen hast, ist super.', 'das'),
    mc('Die Kunden, ___ wir geschrieben haben, haben noch nicht geantwortet.', ['denen', 'den', 'die'], 0, 'schreiben + Dativ, plural → denen.'),
    gap('Ich suche eine Wohnung, ___ einen Balkon hat.', 'die'),
    ord('Der Laptop, den ich gekauft habe, ist sehr schnell.', 'Relative clause inside: its verb at the end, then the main verb.'),
    wr('Join with a relative clause: <i>Das ist mein Nachbar. Er kommt aus Italien.</i>', 'Das ist mein Nachbar, der aus Italien kommt')
  ] },

'b1-19': { level: 'B1', title: 'Relativsätze 2: mit Präposition, wo, was', sub: 'die Firma, bei der ich arbeite',
  book: { ga: 'Kapitel Relativsätze mit Präpositionen; wo und was', dg: 'Relativsätze mit Präposition; Relativadverbien' },
  concept: `${T(['Type|Example', 'preposition + pronoun|die Firma, <b>bei der</b> ich arbeite · der Kollege, <b>mit dem</b> ich spreche', 'places: <b>wo</b>|die Stadt, <b>wo</b> (= in der) ich wohne', '<b>was</b> after alles, etwas, nichts, das Beste|Das ist alles, <b>was</b> ich weiß.', '<b>was</b> for the whole sentence|Er hat bestanden, <b>was</b> mich sehr freut.'])}
  <div class="rule">The preposition comes <b>first</b> and decides the case: <i>mit</i> + Dativ → mit <b>dem</b>, mit <b>der</b>, mit <b>denen</b>; <i>für</i> + Akkusativ → für <b>den</b>, für <b>die</b>.</div>
  <p class="ex">Das Projekt, an dem wir [[arbeiten|work on|arbeiten an + Dat]], ist spannend.</p>`,
  ex: [
    mc('Das ist die Firma, ___ ich arbeite.', ['bei der', 'bei die', 'bei dem'], 0),
    mc('Der Kollege, ___ ich zusammenarbeite, ist sehr nett.', ['mit dem', 'mit den', 'mit der'], 0),
    gap('München ist die Stadt, ___ ich seit drei Jahren wohne.', 'wo/in der'),
    mc('Das ist alles, ___ ich weiß.', ['was', 'das', 'dass'], 0),
    mc('Er hat die Prüfung bestanden, ___ mich sehr freut.', ['was', 'das', 'die'], 0),
    gap('Das Projekt, an ___ wir arbeiten, ist sehr spannend.', 'dem'),
    mc('Das ist das Beste, ___ ich je gegessen habe.', ['was', 'das', 'dem'], 0),
    wr('With a preposition: <i>Das ist meine Freundin. Ich fahre mit ihr in den Urlaub.</i>', 'Das ist meine Freundin, mit der ich in den Urlaub fahre')
  ] },

'b1-20': { level: 'B1', title: 'wenn, als, während, bevor, nachdem, seit', sub: 'Saying when something happens',
  book: { ga: 'Kapitel temporale Nebensätze', dg: 'Temporalsätze' },
  concept: `${T(['Connector|Meaning|Example', '<b>als</b>|once, in the past|<b>Als</b> ich 18 war, kam ich nach Deutschland.', '<b>wenn</b>|now / future, or every time|<b>Wenn</b> ich nach Hause komme, koche ich Tee.', '<b>während</b>|at the same time|<b>Während</b> ich koche, höre ich Musik.', '<b>bevor</b>|before|<b>Bevor</b> du gehst, mach das Licht aus.', '<b>nachdem</b>|after (Plusquamperfekt)|<b>Nachdem</b> er gegessen hatte, ging er.', '<b>seit(dem)</b>|since|<b>Seit</b> ich in München wohne, fahre ich Rad.', '<b>bis</b> / <b>sobald</b>|until / as soon as|Warte, <b>bis</b> ich komme. <b>Sobald</b> ich es weiß, sage ich es dir.'])}
  <div class="rule">All of them send the verb to the <b>end</b>. The most common mistake: <b>als</b> for one time in the past, <b>wenn</b> for repeated events — even in the past (<i>immer wenn</i>).</div>`,
  ex: [
    mc('___ ich 18 war, bin ich nach Deutschland gekommen.', ['Als', 'Wenn', 'Wann'], 0),
    mc('___ ich nach Hause komme, koche ich immer zuerst Tee.', ['Wenn', 'Als', 'Seit'], 0),
    mc('___ ich koche, höre ich Musik.', ['Während', 'Nachdem', 'Bevor'], 0),
    gap('___ du gehst, mach bitte das Licht aus. (before)', 'Bevor'),
    mc('___ ich in München wohne, fahre ich mehr Rad.', ['Seit', 'Als', 'Bis'], 0),
    gap('Warte hier, ___ ich zurückkomme. (until)', 'bis'),
    mc('___ ich die Ergebnisse habe, schicke ich sie dir.', ['Sobald', 'Als', 'Während'], 0),
    wr('With „als“: <i>Ich war klein. Ich wollte Pilot werden.</i>', 'Als ich klein war, wollte ich Pilot werden||Ich wollte Pilot werden, als ich klein war')
  ] },

'b1-21': { level: 'B1', title: 'um … zu und damit', sub: 'Saying what something is for',
  book: { ga: 'Kapitel Finalsätze', dg: 'Finalsätze: damit, um … zu' },
  concept: `${T(['Same subject|Different subject', 'Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.|Ich spreche langsam, <b>damit</b> mich alle verstehen.', '(also possible: …, damit ich in Deutschland arbeiten kann.)|<b>um … zu</b> is not possible here.'])}
  <div class="rule"><b>um … zu</b>: infinitive at the end, no subject. <b>damit</b>: normal subordinate clause, verb at the end. Question: <b>Wozu?</b> or <b>Wofür?</b></div>
  <p class="ex">Ich rufe an, um einen Termin zu [[vereinbaren|to arrange|einen Termin vereinbaren]].</p>`,
  ex: [
    mc('Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', ['um', 'damit', 'für'], 0),
    mc('Ich spreche langsam, ___ mich alle verstehen.', ['damit', 'um', 'zu'], 0, 'Different subject (alle) → damit.'),
    gap('Er spart Geld, um ein Auto ___ ___. (kaufen)', ['zu', 'kaufen']),
    gap('Sie steht früh auf, ___ sie pünktlich ist.', 'damit'),
    mc('___ arbeitest du so viel? — Um mir eine Reise leisten zu können.', ['Wozu', 'Wann', 'Wo'], 0),
    gap('Ich rufe an, um einen Termin ___ ___. (vereinbaren)', ['zu', 'vereinbaren']),
    mc('Wir lüften, ___ die Luft frisch bleibt.', ['damit', 'um', 'dass'], 0),
    wr('With „um … zu“: <i>Ich fahre nach Berlin. Ich besuche meine Freunde.</i>', 'Ich fahre nach Berlin, um meine Freunde zu besuchen')
  ] },

'b1-22': { level: 'B1', title: 'Doppelkonnektoren und je … desto', sub: 'sowohl … als auch, weder … noch, je mehr, desto besser',
  book: { ga: 'Kapitel zweiteilige Konnektoren', dg: 'Zweiteilige Konjunktionen; je … desto' },
  concept: `${T(['Connector|Meaning|Example', '<b>sowohl … als auch</b>|both … and|Ich spreche sowohl Englisch als auch Deutsch.', '<b>weder … noch</b>|neither … nor|Er trinkt weder Kaffee noch Tee.', '<b>entweder … oder</b>|either … or|Entweder fahren wir mit dem Zug oder mit dem Auto.', '<b>nicht nur … sondern auch</b>|not only … but also|Die Wohnung ist nicht nur groß, sondern auch günstig.', '<b>einerseits … andererseits</b>|on the one hand … on the other|Einerseits verdient man gut, andererseits hat man wenig Zeit.', '<b>je</b> + comparative …, <b>desto / umso</b> + comparative|the more … the more|Je öfter ich spreche, desto sicherer werde ich.'])}
  <div class="rule"><b>je</b>-clause: verb at the end. Then <b>desto</b> + comparative + <b>verb</b> + subject.</div>`,
  ex: [
    mc('Ich spreche ___ Englisch als auch Deutsch.', ['sowohl', 'weder', 'entweder'], 0),
    mc('Er trinkt weder Kaffee ___ Tee.', ['noch', 'oder', 'als auch'], 0),
    mc('Wir fahren entweder mit dem Zug ___ mit dem Auto.', ['oder', 'noch', 'sondern'], 0),
    gap('Die Wohnung ist nicht nur groß, ___ auch günstig.', 'sondern'),
    gap('___ öfter ich spreche, ___ sicherer werde ich.', ['Je', 'desto/umso']),
    mc('Einerseits verdient man gut, ___ hat man wenig Freizeit.', ['andererseits', 'sondern', 'weder'], 0),
    ord('Je früher wir anfangen, desto schneller sind wir fertig.', 'je-clause: verb at the end; desto + comparative + verb.'),
    wr('With „weder … noch“: <i>Ich habe keine Zeit und kein Geld.</i>', 'Ich habe weder Zeit noch Geld')
  ] },

'b1-23': { level: 'B1', title: 'Präpositionen mit Genitiv; Zeitangaben', sub: 'wegen, trotz, während, innerhalb — vor, seit, ab',
  book: { ga: 'Kapitel Präpositionen mit Genitiv; temporale Präpositionen', dg: 'Präpositionen mit Genitiv; temporale Präpositionen' },
  concept: `${T(['Preposition|Meaning|Example', '<b>wegen</b>|because of|Wegen des Regens bleiben wir hier.', '<b>trotz</b>|despite|Trotz der Kälte gehen wir spazieren.', '<b>während</b>|during|Während der Arbeit telefoniere ich nicht privat.', '<b>statt</b>|instead of|Statt eines Taxis nehmen wir den Bus.', '<b>innerhalb / außerhalb</b>|within / outside|Bitte antworten Sie innerhalb einer Woche.'])}
  <p>Time: <b>vor</b> + Dativ = ago (<i>vor drei Jahren</i>) · <b>seit</b> + Dativ = since / for (<i>seit zwei Jahren</i>) · <b>ab</b> = from … on (<i>ab Montag</i>). Time without a preposition is Akkusativ: <i>jeden Tag, nächste Woche</i>.</p>
  <div class="warn">In speech, many people use wegen + Dativ (<i>wegen dem Regen</i>). In writing and exams, use the Genitiv.</div>`,
  ex: [
    mc('___ des Regens bleiben wir zu Hause.', ['Wegen', 'Trotz', 'Während'], 0),
    mc('___ der Arbeit darf man nicht privat telefonieren.', ['Während', 'Wegen', 'Statt'], 0),
    gap('Bitte antworten Sie innerhalb ___ Woche.', 'einer'),
    mc('Ich habe ___ drei Jahren angefangen, Deutsch zu lernen.', ['vor', 'seit', 'ab'], 0),
    mc('___ nächstem Montag gilt der neue Fahrplan.', ['Ab', 'Vor', 'Seit'], 0),
    gap('Ich lerne ___ zwei Jahren Deutsch. (since)', 'seit'),
    mc('___ eines Taxis haben wir den Bus genommen.', ['Statt', 'Wegen', 'Während'], 0),
    gap('___ der Öffnungszeiten erreichen Sie uns per E-Mail. (outside)', 'Außerhalb'),
    wr('With „trotz“: <i>Es war kalt, aber wir sind spazieren gegangen.</i>', 'Trotz der Kälte sind wir spazieren gegangen')
  ] },

'b1-24': { level: 'B1', title: 'Adjektive ohne Artikel; Superlativ', sub: 'frisches Brot, mit freundlichen Grüßen, am besten',
  book: { ga: 'Kapitel Adjektivdeklination ohne Artikel; Komparation', dg: 'Adjektivdeklination; Komparation' },
  concept: `<p>With <b>no article</b>, the adjective shows the case itself: it takes the ending the article would have had.</p>
  ${T(['|masculine|feminine|neuter|plural', 'Nominativ|frisch<b>er</b> Kaffee|frisch<b>e</b> Milch|frisch<b>es</b> Brot|frisch<b>e</b> Brötchen', 'Akkusativ|frisch<b>en</b> Kaffee|frisch<b>e</b> Milch|frisch<b>es</b> Brot|frisch<b>e</b> Brötchen', 'Dativ|mit frisch<b>em</b> Kaffee|mit frisch<b>er</b> Milch|mit frisch<b>em</b> Brot|mit frisch<b>en</b> Brötchen'])}
  <p><b>Superlativ</b>: after the verb → <b>am</b> schnell<b>sten</b>. Before a noun → der / die / das schnell<b>ste</b> …</p>
  <div class="rule">Irregular: gut – besser – am <b>besten</b> · viel – mehr – am <b>meisten</b> · gern – lieber – am <b>liebsten</b> · hoch – höher – am <b>höchsten</b> · nah – näher – am <b>nächsten</b> · groß – größer – am <b>größten</b></div>`,
  ex: [
    gap('Ich trinke gern kalt___ Wasser.', 'es'),
    gap('Wir suchen erfahren___ Mitarbeiter. (plural)', 'e'),
    mc('Mit ___ Grüßen', ['freundlichen', 'freundliche', 'freundlicher'], 0, 'mit + Dativ plural → -en.'),
    gap('Ich esse gern frisch___ Brot mit Butter.', 'es'),
    mc('Der ICE ist ___ schnellsten.', ['am', 'der', 'im'], 0),
    mc('Das ist ___ beste Restaurant der Stadt.', ['das', 'am', 'der'], 0),
    mc('Ich trinke Tee gern, Kaffee lieber, aber Wasser ___.', ['am liebsten', 'am gernsten', 'am meisten'], 0),
    gap('Die Zugspitze ist der ___ Berg Deutschlands. (hoch)', 'höchste'),
    wr('Superlative: <i>Diese Wohnung ist billig.</i>', 'Diese Wohnung ist am billigsten||Das ist die billigste Wohnung')
  ] },

'b1-25': { level: 'B1', title: 'Partizip I und II als Adjektiv', sub: 'das schlafende Kind, das reparierte Auto',
  book: { ga: 'Kapitel Partizipien als Adjektive', dg: 'Partizip I und II als Attribut' },
  concept: `${T(['Form|Meaning|Example', '<b>Partizip I</b> = infinitive + <b>d</b>|active, happening at the same time|das schlafen<b>d</b>e Kind (= das Kind, das schläft)', '<b>Partizip II</b>|passive or finished|das reparierte Auto (= das Auto, das repariert wurde)'])}
  <div class="rule">Before a noun they take normal <b>adjective endings</b>: der ankommend<b>e</b> Zug, ein gebraucht<b>es</b> Fahrrad, mit gekocht<b>en</b> Kartoffeln.<br>After a verb, Partizip I can describe how: <i>Er kam <b>lachend</b> ins Zimmer.</i></div>
  <p class="ex">Achtung, [[kochendes|boiling|kochen → kochend]] Wasser! Ich habe ein gebrauchtes Fahrrad gekauft.</p>`,
  ex: [
    mc('das ___ Kind (das Kind, das schläft)', ['schlafende', 'geschlafene', 'schlafend'], 0),
    mc('das ___ Auto (das Auto, das repariert wurde)', ['reparierte', 'reparierende', 'reparieren'], 0),
    gap('Er kam lach___ ins Zimmer.', 'end'),
    mc('die ___ Kartoffeln (they have been cooked)', ['gekochten', 'kochenden', 'gekocht'], 0),
    gap('Achtung, ___ Wasser! (kochen, Partizip I)', 'kochendes'),
    mc('der ___ Zug (der Zug, der gerade ankommt)', ['ankommende', 'angekommene', 'ankommen'], 0),
    gap('Ich habe ein gebraucht___ Fahrrad gekauft.', 'es'),
    wr('Partizip II: <i>die Fenster, die geöffnet wurden</i>', 'die geöffneten Fenster')
  ] }
});

Object.assign(TESTS, {
'b1-u4': { level: 'B1', kind: 'unit', title: 'Kurztest: Nomen, Fragen, zu, Relativsätze', sub: 'Adjektive als Nomen, indirekte Fragen, Infinitiv mit zu, Relativsätze',
  ex: [
    gap('Unsere Verwandt___ kommen am Sonntag.', 'en'),
    mc('Hast du etwas ___ gehört?', ['Neues', 'Neue', 'neu'], 0),
    mc('Weißt du, ___ das Meeting morgen stattfindet?', ['ob', 'wenn', 'dass'], 0),
    mc('Können Sie mir sagen, wo ___?', ['die Kantine ist', 'ist die Kantine', 'die Kantine sein'], 0),
    gap('Ich habe keine Zeit, heute ___. (einkaufen)', 'einzukaufen'),
    mc('Wir können morgen zusammen ___.', ['lernen', 'zu lernen', 'gelernt'], 0),
    mc('Der Mann, ___ dort steht, ist mein Chef.', ['der', 'den', 'dem'], 0),
    mc('Die Kollegin, ___ ich geholfen habe, ist neu.', ['der', 'die', 'denen'], 0),
    gap('Das sind die Leute, mit ___ ich Fußball spiele.', 'denen'),
    mc('Das ist das Restaurant, ___ wir uns kennengelernt haben.', ['wo', 'was', 'wer'], 0),
    mc('Es gibt nichts, ___ er nicht weiß.', ['was', 'das', 'dass'], 0),
    wr('Relative clause: <i>Ich habe einen Laptop. Er ist sehr leicht.</i>', 'Ich habe einen Laptop, der sehr leicht ist')
  ] },

'b1-u5': { level: 'B1', kind: 'unit', title: 'Kurztest: Zeit, Zweck, Konnektoren, Adjektive', sub: 'als/wenn, um … zu/damit, Doppelkonnektoren, Genitiv-Präpositionen, Adjektivendungen, Partizipien',
  ex: [
    mc('___ ich ein Kind war, habe ich viel gelesen.', ['Als', 'Wenn', 'Wann'], 0),
    mc('Immer ___ es regnet, bleibe ich zu Hause.', ['wenn', 'als', 'wann'], 0),
    gap('___ du das Haus verlässt, schließ bitte die Fenster. (before)', 'Bevor'),
    mc('Ich gehe früh schlafen, ___ morgen fit zu sein.', ['um', 'damit', 'dass'], 0),
    mc('Ich erkläre es noch einmal, ___ du es verstehst.', ['damit', 'um', 'zu'], 0),
    mc('Sie spricht ___ Spanisch als auch Französisch.', ['sowohl', 'weder', 'entweder'], 0),
    gap('Je länger ich warte, ___ nervöser werde ich.', 'desto/umso'),
    mc('___ des Streiks kamen viele zu spät.', ['Wegen', 'Seit', 'Ab'], 0),
    gap('Ich wohne ___ fünf Jahren in München. (since)', 'seit'),
    gap('Zum Frühstück esse ich gern frisch___ Obst.', 'es'),
    mc('Er ist ___ schnellsten gelaufen.', ['am', 'der', 'die'], 0),
    mc('die ___ Preise (die Preise, die steigen)', ['steigenden', 'gestiegenen', 'steigend'], 0)
  ] }
});
