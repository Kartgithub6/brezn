/* B2, part 2 (Days 39–42): passive, participles, nominal style. Original content. */
Object.assign(LESSONS, {

'b2-13': { level: 'B2', title: 'Passiv mit Modalverben', sub: 'Die Pumpe muss repariert werden',
  book: { dg: 'Passiv mit Modalverben' },
  concept: `<p>Instructions, rules and reports at work are full of <b>modal verb + passive</b>: modal verb + Partizip II + <b>werden</b>.</p>
  ${T(['Aktiv|Passiv', 'Man <b>muss</b> die Pumpe <b>reparieren</b>.|Die Pumpe <b>muss</b> repariert <b>werden</b>.', 'Man <b>kann</b> das Problem lösen.|Das Problem <b>kann</b> gelöst <b>werden</b>.', 'Man <b>darf</b> hier nicht rauchen.|Hier <b>darf</b> nicht geraucht <b>werden</b>.', 'Man <b>musste</b> die Halle schließen.|Die Halle <b>musste</b> geschlossen <b>werden</b>.'])}
  <div class="rule">Main clause: modal verb in position 2, <b>Partizip II + werden</b> at the end.<br>Subordinate clause: the modal verb goes to the very end: <i>…, dass die Pumpe repariert werden <b>muss</b>.</i></div>
  <p class="ex">Die Daten müssen täglich [[gesichert|backed up|sichern]] werden.</p>`,
  ex: [
    mc('Die Anlage muss jedes Jahr ___ werden.', ['gewartet', 'warten', 'wartet'], 0),
    gap('Das Formular ___ bis Freitag abgegeben ___. (müssen)', ['muss', 'werden']),
    mc('Ich glaube, dass das Problem schnell gelöst werden ___.', ['kann', 'können', 'gekonnt'], 0, 'Subordinate clause: the modal verb goes to the very end.'),
    ord('Die Daten müssen täglich gesichert werden.', 'Modal in position 2, then Partizip + werden at the end.'),
    gap('Der Fehler ___ gestern nicht gefunden werden. (können, Präteritum)', 'konnte'),
    mc('Hier darf nicht ___ werden.', ['geraucht', 'rauchen', 'raucht'], 0),
    wr('Passiv: <i>Man soll die Tür immer schließen.</i>', 'Die Tür soll immer geschlossen werden'),
    wr('Passiv im Nebensatz: <i>Man muss den Bericht heute schicken.</i> → Der Chef sagt, dass …', 'Der Chef sagt, dass der Bericht heute geschickt werden muss||dass der Bericht heute geschickt werden muss||Der Chef sagt, dass der Bericht heute verschickt werden muss||dass der Bericht heute verschickt werden muss')
  ] },

'b2-14': { level: 'B2', title: 'Passiversatz: sich lassen, -bar, sein + zu', sub: 'Das lässt sich reparieren — four ways to avoid werden',
  book: { dg: 'Passiversatz (sich lassen, sein + zu, -bar)' },
  concept: `<p>Good B2 texts vary the passive. These forms mean <b>can be done</b> or <b>must be done</b>:</p>
  ${T(['Passiv|Ersatz|Meaning', 'Das kann repariert werden.|Das <b>lässt sich</b> reparieren.|can', 'Das kann repariert werden.|Das ist reparier<b>bar</b>.|can', 'Das kann / muss repariert werden.|Das <b>ist</b> zu reparieren.|can or must', 'Das muss bis Freitag erledigt werden.|Das <b>ist</b> bis Freitag <b>zu</b> erledigen.|must'])}
  <div class="warn"><b>sein + zu + Infinitiv</b> means <i>can</i> or <i>must</i> — the context decides. In rules and official letters it is almost always <i>must</i>: <i>Die Anträge sind bis Montag einzureichen.</i></div>
  <p class="ex">Dieser Fehler ist leider nicht [[vermeidbar|avoidable|vermeidbar]]. Das Gerät lässt sich einfach [[bedienen|to operate|bedienen]].</p>`,
  ex: [
    mc('Das Problem ___ sich leicht lösen.', ['lässt', 'ist', 'wird'], 0),
    mc('Der Text ist gut ___.', ['lesbar', 'gelesen', 'lesend'], 0),
    gap('Die Rechnung ist bis zum 30. Juni zu ___. (bezahlen)', 'bezahlen'),
    mc('„Die Anträge sind bis Montag einzureichen.“ means:', ['They must be submitted by Monday.', 'They were submitted on Monday.', 'They cannot be submitted.'], 0),
    mc('Dieser Fehler ist leider nicht ___.', ['vermeidbar', 'vermieden', 'vermeidend'], 0),
    gap('Das Fenster ___ sich nicht öffnen.', 'lässt'),
    wr('Mit „sich lassen“: <i>Das Gerät kann einfach bedient werden.</i>', 'Das Gerät lässt sich einfach bedienen'),
    wr('Mit „sein + zu“: <i>Die Sicherheitsregeln müssen beachtet werden.</i>', 'Die Sicherheitsregeln sind zu beachten')
  ] },

'b2-15': { level: 'B2', title: 'Zustandspassiv', sub: 'Die Tür wird geöffnet — die Tür ist geöffnet',
  book: { dg: 'Zustandspassiv' },
  concept: `${T(['Vorgangspassiv: werden + Partizip II|Zustandspassiv: sein + Partizip II', 'Die Tür <b>wird</b> geöffnet. (someone is opening it)|Die Tür <b>ist</b> geöffnet. (it is open)', 'Das Büro <b>wurde</b> gestern geputzt.|Das Büro <b>war</b> sauber, als ich kam.', 'Der Vertrag <b>wird</b> unterschrieben.|Der Vertrag <b>ist</b> unterschrieben. (it is valid now)'])}
  <div class="rule"><b>werden</b> = the action, the process. <b>sein</b> = the result, the state after the action.</div>
  <p>Typical signs for the state: <i>schon, seit, jetzt, immer noch</i>. Typical signs for the process: <i>gerade, jeden Tag, um 8 Uhr, von …</i></p>
  <p class="ex">Der Raum ist für das Meeting [[reserviert|booked|reservieren]]. Die Heizung ist seit gestern repariert.</p>`,
  ex: [
    mc('Komm rein, die Tür ___ schon geöffnet.', ['ist', 'wird', 'hat'], 0),
    mc('Jeden Morgen um acht ___ das Lager geöffnet.', ['wird', 'ist', 'hat'], 0, 'A regular action → werden.'),
    mc('Keine Sorge, alle Daten ___ schon gespeichert.', ['sind', 'werden', 'haben'], 0, 'schon → the result: sein.'),
    gap('Das Geschäft ___ sonntags geschlossen. (sein)', 'ist'),
    gap('Der Vertrag ___ gestern unterschrieben. Jetzt ___ er unterschrieben.', ['wurde', 'ist']),
    mc('Die Heizung ___ seit gestern repariert — sie funktioniert wieder.', ['ist', 'wird', 'hat'], 0),
    ord('Der Raum ist für das Meeting reserviert.', 'Zustandspassiv: sein + Partizip II.'),
    wr('State, not process: <i>Man hat das Problem gelöst.</i> → Das Problem …', 'Das Problem ist gelöst')
  ] },

'b2-16': { level: 'B2', title: 'Passiv im Perfekt; von oder durch', sub: 'Die Maschine ist repariert worden',
  book: { dg: 'Passiv: Zeitformen; Agens mit von und durch' },
  concept: `<div class="rule">Perfekt Passiv: <b>ist</b> + Partizip II + <b>worden</b>. Not <i>geworden</i>!</div>
  ${T(['Zeit|Passiv', 'Präsens|Die Maschine <b>wird</b> repariert.', 'Präteritum|Die Maschine <b>wurde</b> repariert.', 'Perfekt|Die Maschine <b>ist</b> repariert <b>worden</b>.', 'Plusquamperfekt|Die Maschine <b>war</b> repariert <b>worden</b>.'])}
  <p>Who did it? <b>von</b> + Dativ for a person or organisation. <b>durch</b> + Akkusativ for a cause or a means:</p>
  <p class="ex">Das Projekt wurde <b>von</b> der Chefin geleitet. · Die Halle wurde <b>durch</b> den Sturm beschädigt.</p>
  <p>Subordinate clause: <i>…, dass die E-Mail schon verschickt <b>worden ist</b>.</i></p>`,
  ex: [
    mc('Die Maschine ist gestern repariert ___.', ['worden', 'geworden', 'gewesen'], 0),
    gap('Der Server ___ heute Nacht neu gestartet ___.', ['ist', 'worden']),
    mc('Das Projekt wurde ___ der Chefin geleitet.', ['von', 'durch', 'mit'], 0),
    mc('Die Stadt wurde ___ das Hochwasser schwer beschädigt.', ['durch', 'von', 'mit'], 0, 'A cause → durch.'),
    ord('Die Bewerbung ist noch nicht bearbeitet worden.', 'Perfekt Passiv: ist … Partizip + worden.'),
    mc('Nachdem das Teil ___ worden war, lief die Anlage wieder.', ['ausgetauscht', 'austauschen', 'getauscht aus'], 0),
    gap('Ich glaube, dass die E-Mail schon verschickt ___ ___.', ['worden', 'ist'], 'Subordinate clause: Partizip, worden, ist.'),
    wr('Perfekt Passiv: <i>Man hat den Kunden informiert.</i>', 'Der Kunde ist informiert worden')
  ] },

'b2-17': { level: 'B2', title: 'Partizipien als Attribut', sub: 'die seit Jahren steigenden Preise',
  book: { dg: 'Partizip I und II als Attribut; erweiterte Partizipialattribute' },
  concept: `${T(['Form|Meaning|Example', '<b>Partizip I</b> (-end)|active, happening now|die steigend<b>en</b> Preise = die Preise, die steigen', '<b>Partizip II</b>|passive or finished|die bestellt<b>en</b> Teile = die Teile, die bestellt wurden', '<b>extended</b>|extra words before the participle|die <i>seit Jahren</i> steigend<b>en</b> Preise'])}
  <div class="rule">Participles before a noun get normal <b>adjective endings</b>. In an extended phrase, read from the article to the noun — everything in between describes that noun:<br><span class="ex"><b>die</b> seit Jahren in der Halle stehende <b>Maschine</b></span></div>
  <p class="ex">Die im letzten Jahr [[eingeführte|introduced|einführen]] Software funktioniert gut.</p>`,
  ex: [
    mc('die ___ Kosten (= die Kosten, die steigen)', ['steigenden', 'gestiegenen', 'steigend'], 0),
    mc('die ___ Bestellung (= die Bestellung, die bestätigt wurde)', ['bestätigte', 'bestätigende', 'bestätigt'], 0),
    gap('ein schnell wachsend___ Unternehmen', 'es'),
    mc('die von der Firma ___ Lösung', ['vorgeschlagene', 'vorschlagende', 'vorgeschlagen'], 0),
    mc('„die seit Jahren in der Halle stehende Maschine“ — which noun is described?', ['die Maschine', 'die Halle', 'die Jahre'], 0),
    gap('Die im letzten Jahr eingeführt___ Software funktioniert gut.', 'e'),
    ord('Wir haben die bestellten Ersatzteile heute erhalten.', 'Participle before the noun, with an adjective ending.'),
    wr('Make it a participle: <i>die Preise, die immer weiter steigen</i>', 'die immer weiter steigenden Preise')
  ] },

'b2-18': { level: 'B2', title: 'Partizipialattribute verstehen', sub: 'Turning long noun phrases into relative clauses — and back',
  book: { dg: 'Erweiterte Partizipialattribute und Relativsätze' },
  concept: `<p>Reading texts in the B2 exam are full of long participle phrases. To understand one, turn it into a <b>relative clause</b>:</p>
  ${T(['Participle phrase|Relative clause', 'die vom Techniker reparierte Pumpe|die Pumpe, die vom Techniker repariert <b>wurde</b>', 'die an dem Projekt beteiligten Firmen|die Firmen, die an dem Projekt beteiligt <b>sind</b>', 'der neu im Team arbeitende Kollege|der Kollege, der neu im Team <b>arbeitet</b>', 'das noch <b>zu</b> lösende Problem|das Problem, das noch gelöst werden <b>muss</b>'])}
  <div class="rule"><b>zu</b> + Partizip I = something that <b>must</b> or <b>can</b> be done: <i>die zu bearbeitenden Anträge</i> = the applications that must be processed.</div>`,
  ex: [
    mc('„die vom Kunden reklamierte Ware“ =', ['die Ware, die der Kunde reklamiert hat', 'die Ware, die den Kunden reklamiert', 'der Kunde, der die Ware reklamiert'], 0),
    mc('„das zu lösende Problem“ =', ['das Problem, das gelöst werden muss', 'das Problem, das gelöst wurde', 'das Problem, das etwas löst'], 0),
    mc('„die an dem Projekt beteiligten Firmen“ =', ['die Firmen, die an dem Projekt beteiligt sind', 'die Firmen, die das Projekt beteiligen', 'das Projekt, das die Firmen beteiligt'], 0),
    wr('Relativsatz: <i>die gestern gelieferten Teile</i> → die Teile, …', 'die Teile, die gestern geliefert wurden||die Teile, die gestern geliefert worden sind||die gestern geliefert wurden||die gestern geliefert worden sind'),
    wr('Partizip: <i>der Kollege, der neu im Team arbeitet</i>', 'der neu im Team arbeitende Kollege'),
    gap('Die noch zu bearbeiten___ Anträge liegen auf dem Tisch.', 'den'),
    mc('„Die steigenden Energiepreise belasten viele Haushalte.“ What is rising?', ['die Energiepreise', 'die Haushalte'], 0),
    ord('Die vom Team entwickelte Lösung spart viel Energie.', 'Article … participle phrase … noun.')
  ] },

'b2-19': { level: 'B2', title: 'Nomen aus Verben und Adjektiven', sub: 'liefern → die Lieferung, sicher → die Sicherheit',
  book: { dg: 'Nominalisierung' },
  concept: `${T(['Pattern|Examples', 'verb + <b>-ung</b> (always die)|liefern → die Lieferung · prüfen → die Prüfung · warten → die Wartung', 'infinitive as noun (always das)|das Prüfen · das Rauchen · das Arbeiten', 'verb stem (often der)|beginnen → der Beginn · anrufen → der Anruf · besuchen → der Besuch', 'adjective + <b>-heit / -keit</b> (always die)|sicher → die Sicherheit · möglich → die Möglichkeit · pünktlich → die Pünktlichkeit'])}
  <p>The object of the verb becomes a <b>Genitiv</b>: <span class="ex">Man wartet die Maschine. → die Wartung <b>der</b> Maschine</span></p>
  <p class="ex">Die [[Sicherheit|safety|die Sicherheit]] am Arbeitsplatz hat höchste [[Priorität|priority|die Priorität]].</p>`,
  ex: [
    mc('liefern → ___', ['die Lieferung', 'der Liefer', 'das Lieferung'], 0),
    gap('Die ___ der Anlage dauert zwei Stunden. (prüfen)', 'Prüfung'),
    mc('beginnen → ___', ['der Beginn', 'die Beginnung', 'das Begann'], 0),
    gap('Die ___ am Arbeitsplatz hat höchste Priorität. (sicher)', 'Sicherheit'),
    mc('möglich → ___', ['die Möglichkeit', 'die Möglichheit', 'das Möglich'], 0),
    gap('Nach der ___ der Daten schalten wir das System ab. (sichern)', 'Sicherung'),
    mc('Genitiv: die Reparatur ___ Heizung', ['der', 'die', 'den'], 0),
    wr('Nominal: <i>Man wartet die Maschine.</i> → die …', 'die Wartung der Maschine')
  ] },

'b2-20': { level: 'B2', title: 'Nominalstil und Verbalstil', sub: 'nachdem man repariert hat → nach der Reparatur',
  book: { dg: 'Nominalstil und Verbalstil' },
  concept: `<p>Reports, letters and exam texts prefer the <b>nominal style</b>: one preposition + noun replaces a whole clause.</p>
  ${T(['Verbalstil|Nominalstil', 'wenn / als man prüft|<b>bei</b> der Prüfung', 'nachdem man repariert hat|<b>nach</b> der Reparatur', 'bevor das Meeting beginnt|<b>vor</b> Beginn des Meetings', 'weil es regnet|<b>wegen</b> des Regens', 'obwohl es Probleme gab|<b>trotz</b> der Probleme', 'um Kosten zu senken|<b>zur</b> Senkung der Kosten', 'indem man automatisiert|<b>durch</b> Automatisierung'])}
  <div class="rule">Reading: turn the noun back into a verb to understand it. Writing: use one or two nominal phrases per paragraph — too many make a text hard to read.</div>`,
  ex: [
    mc('Nachdem die Anlage repariert worden war, lief sie wieder. → ___ der Reparatur lief die Anlage wieder.', ['Nach', 'Vor', 'Bei'], 0),
    mc('Wenn man die Daten prüft, muss man genau sein. → ___ der Prüfung der Daten …', ['Bei', 'Nach', 'Seit'], 0),
    gap('Bevor das Meeting beginnt, … → Vor ___ des Meetings …', 'Beginn'),
    mc('Obwohl das Wetter schlecht war, … → ___ des schlechten Wetters …', ['Trotz', 'Wegen', 'Bei'], 0),
    wr('Nominalstil: <i>Weil die Nachfrage steigt, stellen wir neue Mitarbeiter ein.</i>', 'Wegen der steigenden Nachfrage stellen wir neue Mitarbeiter ein||Aufgrund der steigenden Nachfrage stellen wir neue Mitarbeiter ein'),
    wr('Verbalstil: <i>Nach der Prüfung der Unterlagen melden wir uns.</i> → Nachdem wir …', 'Nachdem wir die Unterlagen geprüft haben, melden wir uns'),
    mc('Which sounds like a formal report?', ['Durch die Automatisierung der Prozesse wurden die Kosten gesenkt.', 'Wir haben die Prozesse automatisiert, und dann war es billiger.'], 0),
    gap('Zur ___ der Kosten haben wir die Prozesse automatisiert. (senken)', 'Senkung')
  ] }
});

Object.assign(TESTS, {
'b2-u3': { level: 'B2', kind: 'unit', title: 'Kurztest: Passiv und Nominalstil', sub: 'Passiv mit Modalverben, Passiversatz, Zustandspassiv, Partizipien, Nominalstil',
  ex: [
    mc('Die Unterlagen müssen bis Montag ___ werden.', ['eingereicht', 'einreichen', 'reicht ein'], 0),
    mc('Ich weiß, dass die Heizung repariert werden ___.', ['muss', 'müssen', 'gemusst'], 0),
    mc('Das Problem ___ sich nicht so einfach lösen.', ['lässt', 'ist', 'wird'], 0),
    gap('Die Formulare sind vollständig auszu___. (ausfüllen)', 'füllen'),
    mc('Keine Sorge, das Büro ___ schon abgeschlossen.', ['ist', 'wird', 'hat'], 0),
    mc('Der Kunde ist gestern informiert ___.', ['worden', 'geworden', 'gewesen'], 0),
    mc('Das Dach wurde ___ den Sturm beschädigt.', ['durch', 'von', 'mit'], 0),
    mc('die ___ Mitarbeiter (= die Mitarbeiter, die neu eingestellt wurden)', ['neu eingestellten', 'neu einstellenden', 'neu eingestellt'], 0),
    mc('„die noch zu prüfenden Rechnungen“ =', ['die Rechnungen, die noch geprüft werden müssen', 'die Rechnungen, die schon geprüft wurden', 'die Rechnungen, die prüfen'], 0),
    gap('Die ___ der Ware erfolgt am Montag. (liefern)', 'Lieferung'),
    mc('Bevor die Schicht beginnt, … → ___ Schichtbeginn …', ['Vor', 'Nach', 'Bei'], 0),
    wr('Nominalstil: <i>Weil die Kosten hoch sind, verschieben wir das Projekt.</i>', 'Wegen der hohen Kosten verschieben wir das Projekt||Aufgrund der hohen Kosten verschieben wir das Projekt')
  ] },

'b2-hoer4': { level: 'B2', kind: 'listen', title: 'Hören: Sicherheitseinweisung', sub: 'A safety briefing on your first day. You hear it twice.',
  ex: [
    aud('Erster Arbeitstag', [
      ['Herr Brenner', 'Herzlich willkommen bei uns! Bevor Sie in die Halle gehen, muss ich Ihnen ein paar Sicherheitsregeln erklären.'],
      ['Herr Brenner', 'Erstens: In der Halle müssen immer Sicherheitsschuhe und ein Helm getragen werden. Die Schuhe bekommen Sie heute noch im Lager.'],
      ['Herr Brenner', 'Zweitens: Die Maschinen dürfen nur von geschultem Personal bedient werden. Ihre Schulung ist am Mittwoch, bis dahin schauen Sie bitte nur zu.'],
      ['Herr Brenner', 'Drittens: Wenn ein Alarm ertönt, verlassen Sie die Halle sofort über die grün markierten Notausgänge. Der Sammelplatz ist auf dem Parkplatz vor dem Haupteingang.'],
      ['Herr Brenner', 'Und noch etwas: Unfälle, auch kleine, sind sofort zu melden — bei mir oder bei Ihrer Teamleiterin, Frau Schulz. Gibt es dazu Fragen?']
    ]),
    mc('Was muss man in der Halle immer tragen?', ['Sicherheitsschuhe und einen Helm', 'nur einen Helm', 'Handschuhe und eine Brille'], 0),
    mc('Wo bekommt der neue Mitarbeiter die Schuhe?', ['im Lager', 'bei Frau Schulz', 'am Mittwoch in der Schulung'], 0),
    mc('Was darf er vor Mittwoch tun?', ['nur zuschauen', 'die Maschinen allein bedienen', 'Kollegen schulen'], 0),
    mc('Wo ist der Sammelplatz?', ['auf dem Parkplatz vor dem Haupteingang', 'in der Kantine', 'hinter der Halle'], 0),
    mc('„Unfälle sind sofort zu melden“ bedeutet:', ['Man muss Unfälle sofort melden.', 'Man kann Unfälle später melden.', 'Kleine Unfälle muss man nicht melden.'], 0),
    mc('Bei wem meldet man einen Unfall?', ['bei Herrn Brenner oder Frau Schulz', 'nur beim Betriebsarzt', 'bei der Personalabteilung'], 0)
  ] }
});
