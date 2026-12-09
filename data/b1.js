/* B1 — original lessons. Book references point to the same topic in the companion books. */
Object.assign(LESSONS, {

'b1-01': { level: 'B1', title: 'Präteritum', sub: 'Er kam, sah und sagte — the written past',
  book: { ga: 'Kap. 54, S. 130–131', dg: '§6 I–IV, S. 37–43; Liste S. 361' },
  concept: `<p>In reports, emails about incidents, stories and news, German uses the <b>Präteritum</b>.</p>
  ${T(['|regular: machen|irregular: kommen|mixed: denken', 'ich|mach<b>te</b>|kam|dach<b>te</b>', 'du|mach<b>test</b>|kam<b>st</b>|dach<b>test</b>', 'er/sie/es|mach<b>te</b>|kam|dach<b>te</b>', 'wir|mach<b>ten</b>|kam<b>en</b>|dach<b>ten</b>', 'ihr|mach<b>tet</b>|kam<b>t</b>|dach<b>tet</b>', 'sie/Sie|mach<b>ten</b>|kam<b>en</b>|dach<b>ten</b>'])}
  <div class="rule">Irregular verbs: new vowel, and <b>no ending</b> for ich and er/sie/es. Learn them in threes:<br>gehen – <b>ging</b> – gegangen · kommen – <b>kam</b> · sehen – <b>sah</b> · sprechen – <b>sprach</b> · nehmen – <b>nahm</b> · fahren – <b>fuhr</b> · finden – <b>fand</b> · laufen – <b>lief</b> · rufen – <b>rief</b> · stehen – <b>stand</b> · werden – <b>wurde</b> · wissen – <b>wusste</b> · bringen – <b>brachte</b></div>
  <p>Separable verbs split as in the present: <span class="ex">Plötzlich <b>stürzte</b> das System <b>ab</b>.</span> Stem in -t/-d gets an extra e: <span class="ex">arbeit<b>e</b>te, prüft<b>e</b></span>.</p>
  <p class="ex">Der [[Störfall|incident, breakdown|der Störfall, -fälle]] begann um 14 Uhr. Die Techniker fanden die [[Ursache|cause|die Ursache]] erst am Abend.</p>`,
  ex: [
    gap('Der Ingenieur ___ die Messung. (prüfen)', 'prüfte'),
    gap('Wir ___ um 7 Uhr am Bahnhof an. (ankommen)', 'kamen'),
    mc('gehen → er ___', ['ging', 'gang', 'gehte'], 0),
    gap('Sie ___ lange mit dem Kunden. (sprechen)', 'sprach'),
    mc('denken → ich ___', ['dachte', 'denkte', 'dacht'], 0),
    gap('Plötzlich ___ das System ___. (abstürzen)', ['stürzte', 'ab']),
    mc('Er ___ die Tür und ___ hinein.', ['öffnete … ging', 'öffnet … ging', 'öffnete … gang'], 0),
    gap('Die Kollegen ___ nicht, was passiert war. (wissen)', 'wussten'),
    wr('Präteritum: <i>Wir finden den Fehler nicht.</i>', 'Wir fanden den Fehler nicht')
  ] },

'b1-02': { level: 'B1', title: 'Plusquamperfekt und nachdem', sub: 'What had already happened before',
  book: { ga: 'Kap. 55 und 78, S. 132–133, 182–183', dg: '§12, S. 70; §26 III, S. 170' },
  concept: `<div class="rule"><b>Plusquamperfekt</b> = <b>hatte / war</b> + Partizip II. It marks the event that happened <b>before</b> another past event. Same haben/sein rule as the Perfekt.</div>
  <p class="ex">Als ich am Bahnhof ankam, <b>war</b> der Zug schon <b>abgefahren</b>. (first: the train left; then: I arrived)</p>
  <p><b>nachdem</b> introduces the <b>first</b> event, and its tense goes one step further back:</p>
  ${T(['Main clause|nachdem-clause', 'Präteritum / Perfekt: …, aßen wir.|Plusquamperfekt: Nachdem wir uns die Hände gewaschen <b>hatten</b>, …', 'Präsens: …, rufe ich dich an.|Perfekt: Nachdem ich die E-Mail gelesen <b>habe</b>, …'])}
  <div class="warn">Before you write, number the events 1 and 2 in time order. <b>nachdem</b> always goes with event 1. Putting it on event 2 reverses your meaning.</div>`,
  ex: [
    gap('Als ich ankam, ___ der Zug schon ___. (abfahren)', ['war', 'abgefahren']),
    gap('Er war müde, weil er schlecht ___ ___. (schlafen)', ['geschlafen', 'hatte'], 'Nebensatz: participle, then hatte at the end.'),
    mc('Nachdem wir den Fehler gefunden ___, lief alles wieder.', ['hatten', 'haben', 'hätten'], 0),
    mc('Nachdem sie gegessen hatte, ___ sie weiter.', ['arbeitete', 'arbeitet', 'arbeiten'], 0),
    ord('Nachdem ich die Daten gespeichert hatte, schaltete ich den Rechner aus.', 'Nebensatz first → main clause starts with its verb.'),
    mc('What happened first? „Nachdem der Techniker gekommen war, funktionierte die Heizung wieder.“', ['The technician came.', 'The heating worked again.'], 0),
    gap('Nachdem ich die E-Mail ___ ___, rufe ich dich an. (lesen)', ['gelesen', 'habe'], 'Main clause in Präsens → Perfekt after nachdem.'),
    wr('Join with „nachdem“: <i>Wir wuschen uns die Hände. Danach aßen wir.</i>', 'Nachdem wir uns die Hände gewaschen hatten aßen wir', 'Event 1 (washing) goes with nachdem, in the Plusquamperfekt.')
  ] },

'b1-03': { level: 'B1', title: 'Reflexivpronomen im Dativ', sub: 'Ich wasche mich — ich wasche mir die Hände',
  book: { ga: 'Kap. 56, S. 134–135', dg: '§10, S. 60' },
  concept: `<div class="rule">If the sentence already has an <b>Akkusativ object</b>, the reflexive pronoun moves to the <b>Dativ</b>.<br><span class="ex">Ich wasche <b>mich</b>. → Ich wasche <b>mir</b> die Hände.</span></div>
  ${T(['Person|Akkusativ|Dativ', 'ich|mich|<b>mir</b>', 'du|dich|<b>dir</b>', 'er/sie/es|sich|sich', 'wir|uns|uns', 'ihr|euch|euch', 'sie/Sie|sich|sich'])}
  <p>Only <b>ich</b> and <b>du</b> change. Verbs that usually take the Dativ: <i>sich etwas ansehen, sich etwas vorstellen (imagine), sich etwas merken, sich etwas wünschen, sich etwas kaufen, sich etwas überlegen</i>.</p>
  <p class="ex">Ich muss mir den Termin [[merken|to remember, note|sich (Dat) etw. merken]]. Kannst du dir das [[vorstellen|to imagine|sich (Dat) etw. vorstellen]]?</p>`,
  ex: [
    mc('Ich wasche ___ die Hände.', ['mir', 'mich', 'sich'], 0, 'die Hände is the Akkusativ object → mir.'),
    mc('Ich wasche ___.', ['mich', 'mir', 'sich'], 0),
    gap('Kannst du ___ das vorstellen? (du)', 'dir'),
    gap('Ich muss ___ den Termin merken.', 'mir'),
    mc('Er putzt ___ die Zähne.', ['sich', 'ihm', 'ihn'], 0, 'Third person: always sich.'),
    gap('Ich wünsche ___ einen neuen Job.', 'mir'),
    mc('Zieh ___ eine Jacke an, es ist kalt!', ['dir', 'dich', 'sich'], 0),
    wr('Auf Deutsch: <i>I am buying myself a new laptop.</i>', 'Ich kaufe mir einen neuen Laptop')
  ] },

'b1-04': { level: 'B1', title: 'Verben mit Präpositionen', sub: 'warten auf, denken an, sich fürchten vor — learn them as chunks',
  book: { ga: 'Kap. 58, S. 138–139; Liste S. 260', dg: '§15, S. 86–93' },
  concept: `<p>Many verbs come welded to one preposition, and that preposition fixes the case. There is no logic to work out — learn the verb and its preposition together, like a noun with its article.</p>
  ${T(['+ Akkusativ|+ Dativ', 'denken <b>an</b>, sich erinnern <b>an</b>, sich gewöhnen <b>an</b>|teilnehmen <b>an</b>, arbeiten <b>an</b>', 'warten <b>auf</b>, sich freuen <b>auf</b> (future), sich vorbereiten <b>auf</b>, achten <b>auf</b>|sich fürchten <b>vor</b>, Angst haben <b>vor</b>, fliehen <b>vor</b>, warnen <b>vor</b>', 'sich freuen <b>über</b> (now/past), sich ärgern <b>über</b>, sich beschweren <b>über</b>, nachdenken <b>über</b>, sprechen <b>über</b>|sich beschweren <b>bei</b>, sich bewerben <b>bei</b>', 'sich interessieren <b>für</b>, sich bedanken <b>für</b>, sich entscheiden <b>für</b>|anfangen <b>mit</b>, sprechen <b>mit</b>, telefonieren <b>mit</b>', 'bitten <b>um</b>, sich kümmern <b>um</b>, sich bewerben <b>um</b>|fragen <b>nach</b>, abhängen <b>von</b>, träumen <b>von</b>, gehören <b>zu</b>'])}
  <div class="rule">Pattern that helps: <b>auf</b> and <b>über</b> (abstract) → almost always Akkusativ. <b>vor, mit, von, bei, zu, nach</b> → always Dativ. <b>an</b> → both: <i>denken an + Akk</i>, <i>teilnehmen an + Dat</i>.</div>
  <p>Learn each one as a short chunk you can say aloud: <span class="ex">sich fürchten vor dem Hund · sich erinnern an den Tag · sich beschweren beim Chef über den Lärm</span>.</p>`,
  ex: [
    mc('Ich freue mich ___ den Urlaub in Schweden.', ['auf', 'über', 'für'], 0, 'Something coming → freuen auf.'),
    gap('Die Mitarbeiter haben sich ___ dem Chef ___ die Arbeitszeiten beschwert.', ['bei', 'über'], 'sich beschweren bei + Dat (person) über + Akk (thing).'),
    mc('Viele fürchten sich ___ der Prüfung.', ['vor', 'nach', 'über'], 0),
    gap('Erinnerst du dich ___ unseren ersten Tag?', 'an'),
    mc('Wir müssen noch ___ das Angebot nachdenken.', ['über', 'an', 'auf'], 0),
    gap('Das Meeting beginnt ___ einer kurzen Präsentation.', 'mit'),
    mc('Ich interessiere mich ___ erneuerbare Energien.', ['für', 'an', 'über'], 0),
    gap('Ich bewerbe mich ___ eine Stelle ___ Siemens.', ['um', 'bei']),
    mc('Er hat lange ___ den Bus gewartet.', ['auf', 'für', 'an'], 0),
    wr('Auf Deutsch: <i>I am taking part in the course.</i> (teilnehmen an)', 'Ich nehme an dem Kurs teil||Ich nehme am Kurs teil')
  ] },

'b1-05': { level: 'B1', title: 'darauf, worauf, auf ihn', sub: 'Pronouns for verb + preposition',
  book: { ga: 'Kap. 59, S. 140–141', dg: '§15 II, S. 86' },
  concept: `${T(['|Things|People', 'answer|<b>da(r)</b> + preposition: dar<b>auf</b>, dar<b>an</b>, da<b>mit</b>, da<b>für</b>|preposition + pronoun: auf ihn, an sie, mit ihm', 'question|<b>wo(r)</b> + preposition: wor<b>auf</b>? wor<b>an</b>? wo<b>mit</b>? wo<b>für</b>?|preposition + wen/wem: auf wen? an wen? mit wem?'])}
  <div class="rule">An <b>r</b> joins when the preposition starts with a vowel: da<b>r</b>auf, wo<b>r</b>über, da<b>r</b>an.</div>
  <p class="ex">Wartest du auf den Bus? — Ja, ich warte <b>darauf</b>. · Wartest du auf Anna? — Ja, ich warte <b>auf sie</b>.</p>
  <p>The da-word can also announce a whole clause: <span class="ex">Ich freue mich <b>darauf</b>, dass du kommst.</span></p>`,
  ex: [
    mc('Ich warte auf den Bus. — Ich warte auch ___.', ['darauf', 'auf ihn', 'dafür'], 0, 'Thing → da(r) + preposition.'),
    mc('Ich warte auf meine Kollegin. — Ich warte auch ___.', ['auf sie', 'darauf', 'dafür'], 0, 'Person → preposition + pronoun.'),
    mc('___ interessierst du dich? — Für Technik.', ['Wofür', 'Für wen', 'Worum'], 0),
    mc('___ denkst du? — An meine Familie.', ['An wen', 'Woran', 'Wovon'], 0, 'People → an wen.'),
    gap('___ sprecht ihr? — Über das neue Projekt.', 'Worüber'),
    gap('Freust du dich auf das Wochenende? — Ja, ich freue mich sehr ___.', 'darauf'),
    mc('Was machst du mit dem alten Laptop? — Ich mache nichts ___.', ['damit', 'mit ihm', 'womit'], 0),
    gap('Ich habe Angst ___, dass ich die Prüfung nicht bestehe.', 'davor', 'Angst haben vor → davor.'),
    wr('Ask about the thing: <i>Ich ärgere mich über den Lärm.</i>', 'Worüber ärgerst du dich')
  ] }
});

Object.assign(TESTS, {
'b1-u1': { level: 'B1', kind: 'unit', title: 'Kurztest: Verben 3 — Teil 1', sub: 'Präteritum, Plusquamperfekt, Reflexiv im Dativ, Verben mit Präpositionen',
  ex: [
    gap('Der Kunde ___ gestern zweimal ___. (anrufen, Präteritum)', ['rief', 'an']),
    gap('Die Pumpe ___ plötzlich nicht mehr. (laufen, Präteritum)', 'lief'),
    mc('Nachdem er den Bericht geschrieben ___, schickte er ihn ab.', ['hatte', 'hat', 'war'], 0),
    mc('Ich kann ___ das nicht merken.', ['mir', 'mich', 'sich'], 0),
    gap('Wir freuen uns schon ___ die Ferien.', 'auf'),
    mc('Sie hat sich ___ den Lärm beschwert.', ['über', 'auf', 'für'], 0),
    mc('Ich nehme ___ Workshop teil.', ['am', 'im', 'zum'], 0),
    mc('___ wartest du? — Auf meinen Kollegen.', ['Auf wen', 'Worauf', 'Auf was'], 0),
    gap('Hast du an den Termin gedacht? — Ja, ich habe ___ gedacht.', 'daran'),
    wr('Join with „nachdem“: <i>Das Meeting endete. Danach gingen wir essen.</i>', 'Nachdem das Meeting geendet hatte gingen wir essen')
  ] }
});
