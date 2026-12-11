/* B2, part 3 (Days 43–52): Funktionsverbgefüge, Vermutungen, Relativsätze mit Genitiv und wer/was,
   Präpositionen mit Genitiv, Nomen/Adjektive mit Präpositionen, and exam phrase lessons. Original content. */
Object.assign(LESSONS, {

'b2-21': { level: 'B2', title: 'Funktionsverbgefüge 1', sub: 'eine Entscheidung treffen, in Betracht ziehen, zur Verfügung stellen',
  book: { dg: 'Funktionsverbgefüge' },
  concept: `<p>In formal German, many verbs are replaced by <b>noun + fixed verb</b>. The verb carries almost no meaning; the noun does. You cannot swap the verb.</p>
  ${T(['Funktionsverbgefüge|simple verb', 'eine Entscheidung <b>treffen</b>|entscheiden', 'in Betracht <b>ziehen</b>|berücksichtigen, überlegen', 'zur Verfügung <b>stellen</b>|geben, bereitstellen', 'Rücksicht <b>nehmen</b> auf|berücksichtigen', 'Kritik <b>üben</b> an|kritisieren', 'zum Ausdruck <b>bringen</b>|ausdrücken', 'in Anspruch <b>nehmen</b>|nutzen', 'einen Antrag <b>stellen</b>|beantragen'])}
  <div class="warn">„eine Entscheidung machen“ is a typical mistake. Learn each one as a block, like a word.</div>
  <p class="ex">Wir sollten auch diese Lösung in Betracht ziehen. Die Firma stellt allen einen Laptop zur [[Verfügung|disposal|zur Verfügung stellen]].</p>`,
  ex: [
    mc('Wir müssen bis Freitag eine Entscheidung ___.', ['treffen', 'machen', 'tun'], 0),
    mc('Wir sollten auch diese Lösung in Betracht ___.', ['ziehen', 'nehmen', 'bringen'], 0),
    gap('Die Firma stellt den Mitarbeitern Laptops zur ___.', 'Verfügung'),
    mc('Bitte nehmen Sie Rücksicht ___ die Nachbarn.', ['auf', 'an', 'für'], 0),
    mc('Der Betriebsrat hat Kritik ___ dem Plan geübt.', ['an', 'über', 'auf'], 0),
    gap('Ich möchte meinen Dank zum ___ bringen.', 'Ausdruck'),
    mc('„einen Antrag stellen“ =', ['beantragen', 'antworten', 'anstellen'], 0),
    wr('With a Funktionsverbgefüge: <i>Wir haben entschieden, das Projekt zu verlängern.</i> → Wir haben die …', 'Wir haben die Entscheidung getroffen, das Projekt zu verlängern')
  ] },

'b2-22': { level: 'B2', title: 'Funktionsverbgefüge 2', sub: 'in Kraft treten, in Frage kommen, zur Sprache kommen',
  book: { dg: 'Funktionsverbgefüge mit passivischer Bedeutung' },
  concept: `<p>Some fixed phrases have a <b>passive</b> or <b>state</b> meaning. They are very common in news, rules and meetings.</p>
  ${T(['Phrase|Meaning', 'zur Diskussion <b>stehen</b>|wird diskutiert', 'in Frage <b>kommen</b>|ist möglich', 'zum Einsatz <b>kommen</b>|wird eingesetzt', 'in Kraft <b>treten</b>|gilt ab jetzt', 'zur Sprache <b>kommen</b>|wird besprochen', 'unter Druck <b>stehen</b>|hat viel Stress', 'in Kontakt <b>treten</b> mit|kontaktieren'])}
  <p class="ex">Das neue Gesetz tritt im Januar in Kraft. Im Projekt kommt eine neue Software zum [[Einsatz|use|zum Einsatz kommen]].</p>`,
  ex: [
    mc('Das neue Gesetz tritt im Januar in ___.', ['Kraft', 'Gang', 'Frage'], 0),
    mc('Für die Stelle kommen nur zwei Bewerber in ___.', ['Frage', 'Kraft', 'Einsatz'], 0),
    gap('Im Projekt kommt eine neue Software zum ___.', 'Einsatz'),
    mc('Das Thema Homeoffice kam im Meeting zur ___.', ['Sprache', 'Kraft', 'Frage'], 0),
    mc('„Der Vorschlag steht zur Diskussion.“ =', ['Der Vorschlag wird diskutiert.', 'Der Vorschlag ist abgelehnt.', 'Der Vorschlag ist neu.'], 0),
    gap('Das Team steht im Moment unter großem ___.', 'Druck'),
    mc('Bitte treten Sie mit unserem Kundenservice in ___.', ['Kontakt', 'Kraft', 'Frage'], 0),
    wr('Simple verb: <i>Die neuen Regeln treten am 1. März in Kraft.</i> → Die neuen Regeln gelten …', 'Die neuen Regeln gelten ab dem 1. März||Die neuen Regeln gelten ab 1. März')
  ] },

'b2-23': { level: 'B2', title: 'Vermutungen mit Modalverben', sub: 'Er muss krank sein. Sie dürfte im Stau stehen.',
  book: { dg: 'Subjektiver Gebrauch der Modalverben' },
  concept: `<p>Modal verbs can express <b>how sure you are</b> — not what someone must or may do.</p>
  ${T(['How sure?|Modal verb|Example', 'almost certain|<b>muss</b>|Er <b>muss</b> krank sein.', 'probable|<b>dürfte</b>|Sie <b>dürfte</b> im Stau stehen.', 'possible|<b>kann / könnte</b>|Er <b>könnte</b> den Termin vergessen haben.', 'almost impossible|<b>kann nicht</b>|Das <b>kann nicht</b> stimmen.'])}
  <div class="rule">About the past: modal verb + <b>Partizip II + haben / sein</b>: <i>Er muss den Zug verpasst <b>haben</b>. Sie dürfte schon angekommen <b>sein</b>.</i></div>
  <div class="warn">Here <b>dürfte</b> means <i>probably</i> — not <i>would be allowed</i>.</div>`,
  ex: [
    mc('Sein Auto steht nicht vor dem Haus. Er ___ schon weggefahren sein.', ['muss', 'soll', 'darf'], 0),
    mc('Sie antwortet nicht. Sie ___ in einer Besprechung sein. (probably)', ['dürfte', 'darf', 'dürfen'], 0),
    mc('Das ___ nicht stimmen! Ich habe die Zahlen dreimal geprüft.', ['kann', 'muss', 'dürfte'], 0),
    gap('Er ist nicht da. Er könnte den Termin vergessen ___.', 'haben'),
    gap('Die Lieferung dürfte schon angekommen ___.', 'sein'),
    mc('„Es könnte heute Abend regnen.“ — How sure?', ['possible, maybe 50 %', 'almost certain', 'impossible'], 0),
    ord('Der Kollege muss den Zug verpasst haben.', 'Modal in position 2, Partizip + haben at the end.'),
    wr('Almost certain: <i>Wahrscheinlich ist das Paket verloren gegangen.</i> → Das Paket muss …', 'Das Paket muss verloren gegangen sein')
  ] },

'b2-24': { level: 'B2', title: 'Vermutungen mit Futur und Adverbien', sub: 'Sie wird wohl noch im Büro sein. Er wird den Bus verpasst haben.',
  book: { dg: 'Futur I und II; Modalwörter' },
  concept: `${T(['Form|Use|Example', '<b>Futur I</b> + wohl|guess about now|Sie <b>wird</b> wohl noch im Büro <b>sein</b>.', '<b>Futur II</b>: wird + Partizip II + haben/sein|guess about the past|Er <b>wird</b> den Bus <b>verpasst haben</b>.', '<b>Futur II</b>|finished by a point in the future|Bis Freitag <b>werden</b> wir das Projekt <b>abgeschlossen haben</b>.'])}
  <p>Adverbs: <i>vermutlich, wahrscheinlich, vielleicht, bestimmt, sicher</i> — and <b>angeblich</b> = people say so, but I'm not sure.</p>
  <p class="ex">Der Zug wird wohl Verspätung haben. Sie wird den Termin vergessen haben.</p>`,
  ex: [
    mc('Wo ist Lisa? — Sie ___ wohl noch beim Arzt sein.', ['wird', 'wurde', 'würde'], 0),
    mc('Er ist so müde. Er wird schlecht geschlafen ___.', ['haben', 'sein', 'werden'], 0),
    gap('Bis Freitag ___ wir das Projekt abgeschlossen ___.', ['werden', 'haben']),
    mc('Sie ist zu spät. Sie wird den Bus verpasst ___.', ['haben', 'sein', 'werden'], 0),
    mc('„Er ist angeblich krank.“ means:', ['People say he is ill — I am not sure.', 'He is definitely ill.', 'He was ill.'], 0),
    gap('Der Zug wird ___ Verspätung haben. (probably)', 'wohl'),
    ord('Sie wird den Termin vergessen haben.', 'Futur II: wird … Partizip II + haben.'),
    wr('Futur II as a guess: <i>Vermutlich hat er die E-Mail nicht gelesen.</i> → Er wird …', 'Er wird die E-Mail nicht gelesen haben')
  ] },

'b2-25': { level: 'B2', title: 'Relativsätze mit dessen und deren', sub: 'der Kollege, dessen Auto kaputt ist',
  book: { dg: 'Relativpronomen im Genitiv' },
  concept: `${T(['The noun before is …|Genitive relative pronoun|Example', 'masculine or neuter|<b>dessen</b>|der Kollege, <b>dessen</b> Auto kaputt ist', 'feminine|<b>deren</b>|die Firma, <b>deren</b> Produkte wir verkaufen', 'plural|<b>deren</b>|die Kunden, <b>deren</b> Bestellungen fehlen'])}
  <div class="rule">dessen / deren replace <i>sein / ihr</i>. The noun after them has <b>no article</b>, and an adjective gets the strong ending: <i>dessen neu<b>es</b> Auto</i>.</div>
  <p class="ex">Ich arbeite für eine Firma, deren [[Produkte|products|das Produkt, -e]] weltweit verkauft werden.</p>`,
  ex: [
    mc('Das ist der Kollege, ___ Frau Ärztin ist.', ['dessen', 'deren', 'dem'], 0),
    mc('Ich arbeite für eine Firma, ___ Produkte weltweit verkauft werden.', ['deren', 'dessen', 'die'], 0),
    gap('Die Kunden, ___ Bestellungen fehlen, bekommen einen Gutschein.', 'deren'),
    mc('Das Projekt, ___ Ergebnisse wir heute vorstellen, war erfolgreich.', ['dessen', 'deren', 'das'], 0),
    gap('Der Nachbar, dessen ___ Auto vor dem Haus steht, ist im Urlaub. (neu)', 'neues'),
    mc('Die Ärztin, ___ Praxis neu ist, hat noch Termine frei.', ['deren', 'dessen', 'die'], 0),
    ord('Das ist die Kollegin, deren Präsentation alle begeistert hat.', 'Relative clause: deren + noun, verb at the end.'),
    wr('Join with a genitive relative clause: <i>Das ist mein Freund. Sein Bruder arbeitet bei BMW.</i>', 'Das ist mein Freund, dessen Bruder bei BMW arbeitet')
  ] },

'b2-26': { level: 'B2', title: 'Relativsätze mit wer, was und wo(r)-', sub: 'Wer Fragen hat, … · alles, was … · etwas, worüber …',
  book: { dg: 'Relativsätze mit wer und was; Relativadverbien' },
  concept: `${T(['Form|Example', '<b>wer</b> … (der)|<b>Wer</b> zu spät kommt, (<b>der</b>) muss warten.', '<b>wem / wen</b> … der|<b>Wem</b> das nicht gefällt, <b>der</b> kann gehen.', '<b>was</b> after alles, etwas, nichts, das Beste|Das ist alles, <b>was</b> ich weiß.', '<b>was</b> for a whole sentence|Er kündigte, <b>was</b> alle überraschte.', '<b>wo(r)</b> + preposition instead of was|Das ist etwas, <b>worüber</b> ich nachdenken muss.'])}
  <div class="rule"><b>wer</b> = whoever, anyone who. The second part can start with <b>der / den / dem</b>, depending on its case.</div>`,
  ex: [
    mc('___ Fragen hat, kann sich gern melden.', ['Wer', 'Was', 'Der'], 0),
    mc('Wem die Arbeit gefällt, ___ bleibt lange in der Firma.', ['der', 'dem', 'wer'], 0),
    mc('Es gibt nichts, ___ er nicht reparieren kann.', ['was', 'das', 'wer'], 0),
    gap('Er hat gekündigt, ___ alle überrascht hat.', 'was'),
    mc('Das ist etwas, ___ ich mich sehr freue.', ['worauf', 'was', 'das'], 0),
    mc('Wer nicht kommt, ___ verpasst etwas.', ['der', 'den', 'dem'], 0),
    gap('Das Beste, ___ du tun kannst, ist üben.', 'was'),
    wr('With „wer … (der)“: <i>Jemand lernt viel. Er besteht die Prüfung.</i>', 'Wer viel lernt, der besteht die Prüfung||Wer viel lernt, besteht die Prüfung')
  ] },

'b2-27': { level: 'B2', title: 'Präpositionen mit Genitiv (B2)', sub: 'aufgrund, angesichts, infolge, bezüglich, mithilfe',
  book: { dg: 'Präpositionen mit Genitiv' },
  concept: `${T(['Preposition|Meaning|Example', '<b>aufgrund / infolge</b>|because of / as a result of|Infolge des Sturms fiel der Strom aus.', '<b>angesichts</b>|in view of|Angesichts der hohen Kosten …', '<b>mithilfe</b>|with the help of|mithilfe einer App', '<b>anlässlich</b>|on the occasion of|anlässlich seines Geburtstags', '<b>bezüglich / hinsichtlich</b>|regarding|Bezüglich Ihrer Anfrage …', '<b>innerhalb / außerhalb</b>|within / outside|innerhalb eines Monats', '<b>laut</b>|according to|laut Vertrag'])}
  <div class="rule">A strong opening for formal emails: <i>Bezüglich Ihrer Anfrage vom 3. März …</i></div>`,
  ex: [
    mc('___ Ihrer Anfrage vom 3. März teilen wir Ihnen mit, …', ['Bezüglich', 'Mithilfe', 'Anlässlich'], 0),
    mc('___ des Sturms fiel in vielen Häusern der Strom aus.', ['Infolge', 'Anlässlich', 'Bezüglich'], 0),
    gap('Mit___ einer neuen Software sparen wir viel Zeit.', 'hilfe'),
    mc('___ der hohen Energiepreise sparen viele Haushalte.', ['Angesichts', 'Anlässlich', 'Bezüglich'], 0),
    mc('___ seines 60. Geburtstags gab es eine Feier.', ['Anlässlich', 'Infolge', 'Hinsichtlich'], 0),
    gap('Bitte zahlen Sie innerhalb ___ Monats.', 'eines'),
    mc('___ Vertrag haben Sie 30 Tage Urlaub.', ['Laut', 'Mithilfe', 'Angesichts'], 0),
    wr('Nominal style with „aufgrund“: <i>Weil die Kosten hoch sind, verschieben wir das Projekt.</i>', 'Aufgrund der hohen Kosten verschieben wir das Projekt')
  ] },

'b2-28': { level: 'B2', title: 'Nomen und Adjektive mit Präpositionen', sub: 'das Interesse an, zufrieden mit, stolz auf',
  book: { dg: 'Substantive und Adjektive mit Präpositionen' },
  concept: `${T(['Verb|Noun|Adjective', 'sich interessieren <b>für</b>|das Interesse <b>an</b>|interessiert <b>an</b>', 'sich freuen <b>auf / über</b>|die Freude <b>auf / über</b>|froh <b>über</b>', 'Angst haben <b>vor</b>|die Angst <b>vor</b>|—', 'abhängen <b>von</b>|die Abhängigkeit <b>von</b>|abhängig <b>von</b>'])}
  <p>Adjectives to learn as blocks: <i>verantwortlich <b>für</b>, stolz <b>auf</b>, zufrieden <b>mit</b>, begeistert <b>von</b>, gewöhnt <b>an</b>, bereit <b>zu</b>, bekannt <b>für</b>, überzeugt <b>von</b></i>.</p>
  <div class="warn">The noun can take a different preposition from the verb: sich interessieren <b>für</b> — but das Interesse <b>an</b>.</div>`,
  ex: [
    mc('Ich habe großes Interesse ___ dieser Stelle.', ['an', 'für', 'auf'], 0),
    mc('Sie ist sehr zufrieden ___ ihrem neuen Job.', ['mit', 'über', 'von'], 0),
    gap('Wir sind stolz ___ unser Team.', 'auf'),
    mc('Der Erfolg ist abhängig ___ vielen Faktoren.', ['von', 'an', 'mit'], 0),
    gap('Wer ist verantwortlich ___ dieses Projekt?', 'für'),
    mc('Ich bin noch nicht gewöhnt ___ das kalte Wetter.', ['an', 'auf', 'mit'], 0),
    mc('Es gab viele Beschwerden ___ den Lärm.', ['über', 'an', 'von'], 0),
    wr('With the noun: <i>Ich interessiere mich für erneuerbare Energien.</i> → Ich habe großes Interesse …', 'Ich habe großes Interesse an erneuerbaren Energien')
  ] },

'b2-29': { level: 'B2', title: 'Redemittel: Formelle E-Mail und Beschwerde', sub: 'Exam writing: structure and phrases that score points',
  concept: `${T(['Part|Phrases', '<b>Betreff</b>|Beschwerde über Ihre Lieferung vom 3. Mai (Bestellnr. 4471)', '<b>Anrede</b>|Sehr geehrte Frau Weber, / Sehr geehrte Damen und Herren,', '<b>Einleitung</b>|ich wende mich an Sie, weil … · Bezüglich Ihrer Anzeige …', '<b>Problem</b>|Leider musste ich feststellen, dass … · Zu meinem Bedauern …', '<b>Folgen</b>|Dadurch konnte ich … nicht … · Das hat zur Folge, dass …', '<b>Forderung</b>|Ich bitte Sie daher, … · Ich erwarte, dass Sie … bis zum …', '<b>Schluss</b>|Für Rückfragen stehe ich gern zur Verfügung. · Ich freue mich auf Ihre Antwort.', '<b>Gruß</b>|Mit freundlichen Grüßen'])}
  <div class="rule">The examiners check: all points of the task covered, a clear structure, formal register (Sie), connectors (deshalb, außerdem, jedoch) and correct grammar. A short, complete letter beats a long, messy one.</div>`,
  ex: [
    mc('Best greeting when you don\'t know who will read it:', ['Sehr geehrte Damen und Herren,', 'Hallo zusammen,', 'Lieber Kundenservice,'], 0),
    mc('Formal closing:', ['Mit freundlichen Grüßen', 'Liebe Grüße', 'Bis bald'], 0),
    gap('Ich ___ mich an Sie, weil meine Bestellung nicht angekommen ist.', 'wende'),
    gap('Leider musste ich ___, dass das Gerät beschädigt ist.', 'feststellen'),
    mc('A polite but clear demand:', ['Ich bitte Sie daher, mir bis zum 20. Mai einen Ersatz zu schicken.', 'Schicken Sie mir sofort ein neues Gerät!', 'Vielleicht könnten Sie eventuell etwas machen.'], 0),
    gap('Für Rückfragen stehe ich Ihnen gern zur ___.', 'Verfügung'),
    mc('Where does the "Betreff" go?', ['at the very top, before the greeting', 'after the greeting', 'at the end'], 0),
    wr('Formal: <i>Schreib mir bis Freitag zurück!</i> → Ich bitte Sie, …', 'Ich bitte Sie, mir bis Freitag zu antworten||Ich bitte Sie, mir bis Freitag zurückzuschreiben||Ich bitte Sie, bis Freitag zu antworten')
  ] },

'b2-30': { level: 'B2', title: 'Redemittel: Meinung und Argumente', sub: 'For forum posts, discussions and the opinion part of every exam',
  concept: `${T(['Function|Phrases', '<b>Opinion</b>|Meiner Meinung nach … · Ich bin der Ansicht, dass … · Ich halte … für …', '<b>Argument for</b>|Ein wichtiges Argument dafür ist … · Dafür spricht, dass …', '<b>Argument against</b>|Dagegen spricht, dass … · Ein Nachteil ist allerdings …', '<b>Other view</b>|Manche sind allerdings der Meinung, dass …', '<b>Example</b>|Aus meiner Erfahrung … · Ein gutes Beispiel dafür ist …', '<b>Conclusion</b>|Zusammenfassend lässt sich sagen, dass … · Alles in allem …'])}
  <div class="warn">„Meiner Meinung nach“ takes position 1 — the verb follows directly: <i>Meiner Meinung nach <b>ist</b> das gut.</i> Never: <i>Meiner Meinung nach ich finde …</i></div>`,
  ex: [
    mc('A neutral, formal way to start an opinion:', ['Ich bin der Ansicht, dass …', 'Ich meine, weil …', 'Meiner Meinung ist, dass …'], 0),
    gap('Ein wichtiges Argument ___ ist, dass man Zeit spart.', 'dafür'),
    gap('___ spricht, dass man die Kollegen seltener sieht.', 'Dagegen'),
    mc('Concluding:', ['Zusammenfassend lässt sich sagen, dass …', 'Am Anfang möchte ich sagen …', 'Erstens …'], 0),
    mc('Which sentence has a mistake?', ['Meiner Meinung nach ich finde das gut.', 'Meiner Meinung nach ist das gut.', 'Ich finde das gut.'], 0),
    gap('Aus meiner eigenen ___ kann ich sagen, dass Homeoffice gut funktioniert.', 'Erfahrung'),
    ord('Meiner Meinung nach sollten alle Firmen Gleitzeit anbieten.', 'Meiner Meinung nach is position 1 → the verb comes next.'),
    mc('Which phrase introduces the other side?', ['Manche sind allerdings der Meinung, dass …', 'Ich stimme völlig zu, dass …', 'Zum Schluss …'], 0)
  ] },

'b2-31': { level: 'B2', title: 'Redemittel: Präsentation', sub: 'Opening, structure, charts and a clean ending',
  concept: `${T(['Step|Phrases', '<b>Opening</b>|In meiner Präsentation geht es um … · Ich möchte Ihnen heute … vorstellen.', '<b>Structure</b>|Ich habe meine Präsentation in drei Teile gegliedert: Zuerst … dann … zum Schluss …', '<b>Moving on</b>|Damit komme ich zum nächsten Punkt. · Kommen wir nun zu …', '<b>Charts</b>|Wie Sie auf der Grafik sehen, … · Auffällig ist, dass …', '<b>Your country</b>|In meinem Heimatland ist das anders: …', '<b>Ending</b>|Ich fasse kurz zusammen: … · Vielen Dank für Ihre Aufmerksamkeit. Haben Sie Fragen?'])}
  <div class="rule">If you don't know an answer: <i>Das ist eine gute Frage. Dazu habe ich leider keine genauen Zahlen, aber ich denke, …</i> — never just „keine Ahnung“.</div>`,
  ex: [
    mc('Opening:', ['In meiner Präsentation geht es um …', 'Also, äh, ich sage jetzt was über …', 'Hallo Leute!'], 0),
    gap('Ich habe meine Präsentation in drei Teile ___.', 'gegliedert'),
    gap('Damit komme ich zum nächsten ___.', 'Punkt'),
    mc('Referring to a chart:', ['Wie Sie auf der Grafik sehen, …', 'Die Grafik sieht man …', 'Wie die Grafik sagt man …'], 0),
    gap('___ wir nun zum zweiten Teil.', 'Kommen'),
    mc('Ending:', ['Vielen Dank für Ihre Aufmerksamkeit.', 'Das war es, tschüss.', 'Fertig.'], 0),
    ord('Zum Schluss möchte ich meine Meinung sagen.', 'Zum Schluss is position 1 → verb next, infinitive at the end.'),
    mc('Answering a question you cannot fully answer:', ['Das ist eine gute Frage. Dazu habe ich leider keine genauen Zahlen.', 'Keine Ahnung.', 'Das ist nicht mein Thema.'], 0)
  ] },

'b2-32': { level: 'B2', title: 'Redemittel: Diskutieren und Lösungen finden', sub: 'Agree, disagree, suggest, decide',
  concept: `${T(['Function|Phrases', '<b>Agree</b>|Da stimme ich Ihnen zu. · Das sehe ich genauso.', '<b>Disagree politely</b>|Das sehe ich etwas anders, weil … · Da bin ich anderer Meinung.', '<b>Suggest</b>|Was halten Sie davon, wenn …? · Wie wäre es, wenn …? · Ich schlage vor, dass …', '<b>React</b>|Gute Idee, aber … · Das ist ein guter Punkt.', '<b>Agree on a result</b>|Könnten wir uns darauf einigen, dass …? · Dann machen wir es so: …'])}
  <div class="rule">In the exam you get points for <b>interaction</b>: react to what your partner says, ask questions, and end with a clear decision.</div>`,
  ex: [
    mc('Polite disagreement:', ['Das sehe ich etwas anders, weil …', 'Das ist falsch.', 'Nein, Quatsch.'], 0),
    gap('Da stimme ich Ihnen völlig ___.', 'zu'),
    gap('Was ___ Sie davon, wenn wir das Meeting verschieben?', 'halten'),
    mc('Suggesting:', ['Wie wäre es, wenn wir zuerst die Kosten prüfen?', 'Wir müssen sofort die Kosten prüfen!', 'Kosten prüfen, okay?'], 0),
    gap('Könnten wir uns darauf ___, dass jeder eine Aufgabe übernimmt?', 'einigen'),
    mc('Ending with a decision:', ['Dann machen wir es so: …', 'Egal, machen wir irgendwas.', 'Ich weiß nicht.'], 0),
    gap('Ich bin da anderer ___.', 'Meinung'),
    ord('Ich schlage vor, dass wir zuerst den Kunden anrufen.', 'dass sends the verb to the end.')
  ] }
});

Object.assign(TESTS, {
'b2-u4': { level: 'B2', kind: 'unit', title: 'Kurztest: Formelle Sprache und Vermutungen', sub: 'Funktionsverbgefüge, Vermutungen, Relativsätze, Präpositionen',
  ex: [
    mc('Wir müssen heute noch eine Entscheidung ___.', ['treffen', 'machen', 'geben'], 0),
    mc('Die neue Regel tritt ab Montag in ___.', ['Kraft', 'Frage', 'Einsatz'], 0),
    gap('Die Firma stellt uns einen Raum zur ___.', 'Verfügung'),
    mc('Er geht nicht ans Telefon. Er ___ schon schlafen. (almost certain)', ['muss', 'darf', 'soll'], 0),
    gap('Sie wird den Bus verpasst ___.', 'haben'),
    mc('Das ist die Kollegin, ___ Idee wir umsetzen.', ['deren', 'dessen', 'die'], 0),
    mc('___ zuerst kommt, bekommt den besten Platz.', ['Wer', 'Was', 'Der'], 0),
    mc('Das ist alles, ___ ich dazu sagen kann.', ['was', 'das', 'wer'], 0),
    mc('___ Ihrer Anfrage vom 5. Mai …', ['Bezüglich', 'Mithilfe', 'Anlässlich'], 0),
    gap('Infolge ___ Streiks fielen viele Flüge aus. (der Streik)', 'des'),
    mc('Ich bin sehr zufrieden ___ dem Ergebnis.', ['mit', 'über', 'von'], 0),
    mc('Sie hat großes Interesse ___ dem Projekt.', ['an', 'für', 'auf'], 0)
  ] },

'b2-final': { level: 'B2', kind: 'level', title: 'Großer Test: B2', sub: '28 questions across all of B2. 60% and all of B2 counts as passed; then it is exam training.',
  ex: [
    mc('___ er viel gelernt hatte, war er nervös.', ['Obwohl', 'Weil', 'Damit'], 0),
    mc('Auch ___ es teuer ist, kaufen wir die neue Anlage.', ['wenn', 'als', 'ob'], 0),
    mc('Ich nehme ein Taxi, ___ es stark regnet.', ['zumal', 'trotzdem', 'sodass'], 0),
    mc('Er sprach so leise, ___ niemand ihn verstand.', ['dass', 'sodass', 'damit'], 0),
    mc('Man spart Strom, ___ man LED-Lampen benutzt.', ['indem', 'damit', 'ohne'], 0),
    gap('Er ging, ohne sich ___ ___. (verabschieden)', ['zu', 'verabschieden']),
    mc('Wenn ich das gewusst ___, wäre ich gekommen.', ['hätte', 'wäre', 'würde'], 0),
    mc('Wir hätten früher anfangen ___.', ['sollen', 'gesollt', 'sollten'], 0),
    mc('Er tut so, als ob er alles ___.', ['wüsste', 'weiß', 'gewusst'], 0),
    mc('Die Sprecherin sagte, die Firma ___ neue Stellen.', ['schaffe', 'schafft gehabt', 'geschafft'], 0),
    mc('„Kommen Sie bitte pünktlich!“ → Sie sagt, wir ___ pünktlich kommen.', ['sollen', 'sollten gehabt', 'gesollt'], 0, 'Reported commands use sollen (or sollten).'),
    mc('Die Daten müssen täglich gesichert ___.', ['werden', 'worden', 'wird'], 0),
    mc('Das Problem ___ sich leicht lösen.', ['lässt', 'ist', 'wird'], 0),
    gap('Die Anträge sind bis Montag ___. (einreichen)', 'einzureichen'),
    mc('Keine Sorge, die Tür ___ schon abgeschlossen.', ['ist', 'wird', 'hat'], 0),
    mc('Die Maschine ist gestern repariert ___.', ['worden', 'geworden', 'gewesen'], 0),
    mc('die seit Jahren ___ Preise', ['steigenden', 'gestiegen', 'steigend'], 0),
    mc('„das noch zu lösende Problem“ =', ['das Problem, das noch gelöst werden muss', 'das Problem, das gelöst wurde', 'das Problem, das etwas löst'], 0),
    mc('Nachdem die Anlage repariert worden war, … → ___ der Reparatur …', ['Nach', 'Vor', 'Bei'], 0),
    gap('Die ___ der Ware erfolgt am Montag. (liefern)', 'Lieferung'),
    mc('Wir sollten auch diese Lösung in Betracht ___.', ['ziehen', 'nehmen', 'stellen'], 0),
    mc('Für die Stelle kommen nur zwei Bewerber in ___.', ['Frage', 'Kraft', 'Betrieb'], 0),
    mc('Sie antwortet nicht. Sie ___ im Meeting sein. (probably)', ['dürfte', 'darf', 'sollte gehabt'], 0),
    gap('Er wird die E-Mail nicht gelesen ___.', 'haben'),
    mc('Das ist der Kunde, ___ Bestellung fehlt.', ['dessen', 'deren', 'der'], 0),
    mc('Es gibt nichts, ___ sie nicht organisieren kann.', ['was', 'das', 'wer'], 0),
    mc('___ der hohen Kosten wurde das Projekt gestoppt.', ['Angesichts', 'Anlässlich', 'Mithilfe'], 0),
    mc('Ich bin verantwortlich ___ die Planung.', ['für', 'an', 'von'], 0)
  ] }
});
