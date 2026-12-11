/* German versions of the B1 and B2 explanations (simple B1 wording). Shown when "Erklärungen auf Deutsch" is on. */
(function () {
  const de = (id, html) => { if (LESSONS[id]) LESSONS[id].conceptDe = html; };

  de('b1-01', `<p>In Berichten, E-Mails über Probleme, Geschichten und Nachrichten benutzt man im Deutschen das <b>Präteritum</b>.</p>
  ${T(['|regelmäßig: machen|unregelmäßig: kommen|gemischt: denken', 'ich|mach<b>te</b>|kam|dach<b>te</b>', 'du|mach<b>test</b>|kam<b>st</b>|dach<b>test</b>', 'er/sie/es|mach<b>te</b>|kam|dach<b>te</b>', 'wir|mach<b>ten</b>|kam<b>en</b>|dach<b>ten</b>', 'ihr|mach<b>tet</b>|kam<b>t</b>|dach<b>tet</b>', 'sie/Sie|mach<b>ten</b>|kam<b>en</b>|dach<b>ten</b>'])}
  <div class="rule">Unregelmäßige Verben: neuer Vokal und <b>keine Endung</b> bei ich und er/sie/es. Lerne sie immer zu dritt:<br>gehen – <b>ging</b> – gegangen · kommen – <b>kam</b> · sehen – <b>sah</b> · sprechen – <b>sprach</b> · nehmen – <b>nahm</b> · fahren – <b>fuhr</b> · finden – <b>fand</b> · laufen – <b>lief</b> · rufen – <b>rief</b> · stehen – <b>stand</b> · werden – <b>wurde</b> · wissen – <b>wusste</b> · bringen – <b>brachte</b></div>
  <p>Trennbare Verben trennt man wie im Präsens: <span class="ex">Plötzlich <b>stürzte</b> das System <b>ab</b>.</span> Endet der Stamm auf -t oder -d, kommt ein e dazu: <span class="ex">arbeit<b>e</b>te, prüft<b>e</b></span>.</p>
  <p class="ex">Der [[Störfall|incident, breakdown|der Störfall, -fälle]] begann um 14 Uhr. Die Techniker fanden die [[Ursache|cause|die Ursache]] erst am Abend.</p>`);

  de('b1-02', `<div class="rule"><b>Plusquamperfekt</b> = <b>hatte / war</b> + Partizip II. Es zeigt, was <b>vorher</b> passiert ist — vor einem anderen Ereignis in der Vergangenheit. haben oder sein: wie beim Perfekt.</div>
  <p class="ex">Als ich am Bahnhof ankam, <b>war</b> der Zug schon <b>abgefahren</b>. (zuerst: Der Zug fährt ab. Dann: Ich komme an.)</p>
  <p><b>nachdem</b> steht beim <b>ersten</b> Ereignis. Seine Zeitform geht einen Schritt weiter zurück:</p>
  ${T(['Hauptsatz|nachdem-Satz', 'Präteritum / Perfekt: …, aßen wir.|Plusquamperfekt: Nachdem wir uns die Hände gewaschen <b>hatten</b>, …', 'Präsens: …, rufe ich dich an.|Perfekt: Nachdem ich die E-Mail gelesen <b>habe</b>, …'])}
  <div class="warn">Tipp: Nummeriere die Ereignisse zuerst — 1 und 2. <b>nachdem</b> gehört immer zu Ereignis 1. Sonst sagt dein Satz das Gegenteil.</div>`);

  de('b1-03', `<div class="rule">Hat der Satz schon ein <b>Akkusativ-Objekt</b>, steht das Reflexivpronomen im <b>Dativ</b>.<br><span class="ex">Ich wasche <b>mich</b>. → Ich wasche <b>mir</b> die Hände.</span></div>
  ${T(['Person|Akkusativ|Dativ', 'ich|mich|<b>mir</b>', 'du|dich|<b>dir</b>', 'er/sie/es|sich|sich', 'wir|uns|uns', 'ihr|euch|euch', 'sie/Sie|sich|sich'])}
  <p>Nur <b>ich</b> und <b>du</b> ändern sich. Verben, die meistens den Dativ haben: <i>sich etwas ansehen, sich etwas vorstellen, sich etwas merken, sich etwas wünschen, sich etwas kaufen, sich etwas überlegen</i>.</p>
  <p class="ex">Ich muss mir den Termin [[merken|to remember, note|sich (Dat) etw. merken]]. Kannst du dir das [[vorstellen|to imagine|sich (Dat) etw. vorstellen]]?</p>`);

  de('b1-04', `<p>Viele Verben haben eine feste Präposition, und diese Präposition bestimmt den Kasus. Logik hilft hier wenig — lerne Verb und Präposition zusammen, so wie ein Nomen mit Artikel.</p>
  ${T(['+ Akkusativ|+ Dativ', 'denken <b>an</b>, sich erinnern <b>an</b>, sich gewöhnen <b>an</b>|teilnehmen <b>an</b>, arbeiten <b>an</b>', 'warten <b>auf</b>, sich freuen <b>auf</b> (Zukunft), sich vorbereiten <b>auf</b>, achten <b>auf</b>|sich fürchten <b>vor</b>, Angst haben <b>vor</b>, warnen <b>vor</b>', 'sich freuen <b>über</b> (jetzt / vorbei), sich ärgern <b>über</b>, sich beschweren <b>über</b>, nachdenken <b>über</b>|sich beschweren <b>bei</b>, sich bewerben <b>bei</b>', 'sich interessieren <b>für</b>, sich bedanken <b>für</b>, sich entscheiden <b>für</b>|anfangen <b>mit</b>, sprechen <b>mit</b>, telefonieren <b>mit</b>', 'bitten <b>um</b>, sich kümmern <b>um</b>, sich bewerben <b>um</b>|fragen <b>nach</b>, abhängen <b>von</b>, träumen <b>von</b>, gehören <b>zu</b>'])}
  <div class="rule">Eine Hilfe: <b>auf</b> und <b>über</b> (abstrakt) → fast immer Akkusativ. <b>vor, mit, von, bei, zu, nach</b> → immer Dativ. <b>an</b> → beides: <i>denken an + Akk</i>, <i>teilnehmen an + Dat</i>.</div>
  <p>Lerne jedes Verb als kurzen Block, den du laut sagen kannst: <span class="ex">sich fürchten vor dem Hund · sich erinnern an den Tag · sich beim Chef über den Lärm beschweren</span>.</p>`);

  de('b1-05', `${T(['|Sachen|Personen', 'Antwort|<b>da(r)</b> + Präposition: dar<b>auf</b>, dar<b>an</b>, da<b>mit</b>, da<b>für</b>|Präposition + Pronomen: auf ihn, an sie, mit ihm', 'Frage|<b>wo(r)</b> + Präposition: wor<b>auf</b>? wor<b>an</b>? wo<b>mit</b>? wo<b>für</b>?|Präposition + wen/wem: auf wen? an wen? mit wem?'])}
  <div class="rule">Beginnt die Präposition mit einem Vokal, kommt ein <b>r</b> dazu: da<b>r</b>auf, wo<b>r</b>über, da<b>r</b>an.</div>
  <p class="ex">Wartest du auf den Bus? — Ja, ich warte <b>darauf</b>. · Wartest du auf Anna? — Ja, ich warte <b>auf sie</b>.</p>
  <p>Das da-Wort kann auch einen ganzen Satz ankündigen: <span class="ex">Ich freue mich <b>darauf</b>, dass du kommst.</span></p>`);

  de('b2-01', `<p>Etwas passiert, <b>obwohl</b> man das Gegenteil erwartet. Dafür gibt es vier Mittel — jedes mit eigener Wortstellung.</p>
  ${T(['Mittel|Art|Wortstellung|Beispiel', '<b>obwohl</b>|Konjunktion (Nebensatz)|Verb am Ende|Obwohl die Anlage neu ist, <b>fällt</b> sie oft aus.', '<b>trotzdem</b>|Adverb|Verb direkt danach|Die Anlage ist neu. Trotzdem <b>fällt</b> sie oft aus.', '<b>zwar … aber</b>|zwei Hauptsätze|normal|Die Anlage ist zwar neu, aber sie fällt oft aus.', '<b>trotz</b> + Genitiv|Präposition|Nomen|Trotz <b>der</b> neuen Anlage gibt es Ausfälle.'])}
  <div class="rule"><b>obwohl</b> steht beim Grund, der es eigentlich verhindern <i>sollte</i>. <b>trotzdem</b> steht beim überraschenden Ergebnis. Verwechselst du sie, sagt dein Satz das Gegenteil.</div>
  <p class="ex">Obwohl wir die [[Wartung|maintenance|die Wartung]] gemacht haben, ist die Pumpe [[ausgefallen|failed, broke down|ausfallen (fällt aus, ist ausgefallen)]].</p>
  <p>In formellen E-Mails bedeutet <b>dennoch</b> dasselbe wie trotzdem.</p>`);

  de('b2-02', `<p>Auf B2-Niveau erwarten die Prüfer mehr als <i>aber</i>. Diese Wörter machen dasselbe — nur genauer:</p>
  ${T(['Wort|Bedeutung|Wortstellung', '<b>auch wenn / selbst wenn</b>|sogar wenn|Verb am Ende', '<b>während</b>|Gegensatz (im Unterschied dazu)|Verb am Ende', '<b>dagegen / hingegen</b>|im Gegensatz dazu|Position 1 oder nach dem Verb', '<b>allerdings</b>|aber (weicher)|Position 1 oder nach dem Verb', '<b>dennoch</b>|trotzdem (formell)|Position 1 oder nach dem Verb'])}
  <p class="ex">Auch wenn das [[Angebot|offer, quote|das Angebot]] günstig ist, ist die [[Lieferzeit|delivery time|die Lieferzeit]] zu lang.</p>
  <p class="ex">In München sind die Mieten hoch. In Leipzig sind sie <b>dagegen</b> deutlich niedriger.</p>
  <div class="warn"><b>während</b> kann Zeit bedeuten (gleichzeitig) oder einen Gegensatz. In Prüfungstexten ist es oft der Gegensatz.</div>`);

  de('b2-03', `${T(['Mittel|Wortstellung|Gebrauch', '<b>weil / da</b>|Verb am Ende|<b>da</b> = ein Grund, den der Leser schon kennt; oft am Satzanfang, formell', '<b>denn</b>|normal (Position 0)|nur im zweiten Satzteil: …, denn es ist günstig.', '<b>nämlich</b>|nach dem Verb|im zweiten Satz: Ich komme später. Ich habe <b>nämlich</b> einen Termin.', '<b>zumal</b>|Verb am Ende|ein zusätzlicher Grund: besonders weil', '<b>wegen / aufgrund</b> + Gen|Nomen|formell, Nominalstil'])}
  <p class="ex">Da der Server [[ausgefallen|went down|ausfallen]] ist, können wir keine Bestellungen bearbeiten.</p>
  <p class="ex"><b>Aufgrund</b> eines technischen Problems fällt der Zug aus.</p>
  <div class="rule">Prüfungstipp: <i>weil + Verb</i> in <i>wegen + Nomen</i> umzuwandeln ist typischer B2-Stil.<br><span class="ex">Weil es stark regnete … → <b>Wegen des starken Regens</b> …</span></div>`);

  de('b2-04', `${T(['Mittel|Wortstellung|Beispiel', '<b>sodass</b>|Verb am Ende|Es regnete stark, <b>sodass</b> das Fest ausfiel.', '<b>so</b> + Adjektiv <b>…, dass</b>|Verb am Ende|Der Vortrag war <b>so</b> lang, <b>dass</b> viele einschliefen.', '<b>folglich / deshalb / daher / infolgedessen</b>|Verb direkt danach|Die Maschine war defekt. <b>Folglich</b> stoppten wir die Produktion.', '<b>zu</b> + Adjektiv, <b>um … zu</b>|Infinitiv|Der Text ist <b>zu</b> schwer, <b>um</b> ihn schnell <b>zu</b> lesen.'])}
  <p class="ex">Die Lieferung kam zu spät, sodass wir den [[Termin verschieben|to postpone the deadline|einen Termin verschieben]] mussten.</p>
  <div class="warn"><b>zu … um zu</b> heißt: Das Ergebnis passiert <b>nicht</b>. zu müde, um zu arbeiten = so müde, dass man nicht arbeiten kann.</div>`);

  de('b2-05', `<p>Wenn du sagen willst, <b>wie</b> etwas funktioniert oder <b>womit</b> man etwas erreicht, nimm <b>indem</b> (Verb am Ende). Es antwortet auf die Frage <i>Wie?</i></p>
  <p class="ex">Man spart Energie, <b>indem</b> man die Heizung nachts [[herunterdreht|turns down|herunterdrehen]].</p>
  <p><b>dadurch, dass</b> bedeutet dasselbe, betont aber die Methode. <b>dadurch</b> steht im Hauptsatz:</p>
  <p class="ex">Wir haben die Kosten <b>dadurch</b> gesenkt, <b>dass</b> wir die Prozesse [[automatisiert|automated|automatisieren]] haben.</p>
  <p>Nominalstil: <b>durch</b> + Akkusativ: <span class="ex">Durch regelmäßiges Üben wird man sicherer.</span></p>
  <div class="warn"><b>indem</b> = Methode (wie?). <b>damit</b> = Ziel (wozu?). „Ich schreibe eine Liste, <b>damit</b> ich nichts vergesse.“</div>`);

  de('b2-06', `${T(['gleiches Subjekt|anderes Subjekt', 'Er ging, <b>ohne</b> sich <b>zu</b> verabschieden.|Er ging, <b>ohne dass</b> ich es merkte.', '<b>Statt</b> zu warten, rief sie an.|<b>Statt dass</b> er hilft, trinkt er Kaffee.'])}
  <div class="rule">Dieselbe Person in beiden Teilen → <b>zu</b> + Infinitiv. Verschiedene Personen → <b>dass</b> + Verb am Ende.</div>
  <p><b>anstatt</b> und <b>statt</b> bedeuten dasselbe. Das zu steht vor dem Infinitiv; bei trennbaren Verben steht es in der Mitte: <i>ohne an<b>zu</b>rufen</i>.</p>
  <p class="ex">Sie hat den [[Vertrag|contract|der Vertrag]] unterschrieben, ohne ihn genau zu lesen.</p>`);

  de('b2-07', `<div class="rule"><b>hätte / wäre</b> + Partizip II. haben oder sein: wie beim Perfekt.</div>
  ${T(['Was wirklich passiert ist (Perfekt)|Was nicht passiert ist (Konjunktiv II)', 'Ich <b>habe</b> es nicht <b>gewusst</b>.|Wenn ich es <b>gewusst hätte</b>, …', 'Er <b>ist</b> zu spät <b>gekommen</b>.|Wenn er pünktlich <b>gekommen wäre</b>, …', 'Wir <b>haben</b> den Fehler <b>gefunden</b>.|Ohne dich <b>hätten</b> wir ihn nie <b>gefunden</b>.'])}
  <p>Gebrauch: irreale Bedingungen, Bedauern (<i>Hätte ich doch …!</i>) und <i>fast</i> (es ist beinahe passiert: <i>Ich hätte fast den Zug verpasst.</i>).</p>
  <p class="ex">Wenn der Techniker früher gekommen wäre, wäre die Anlage nicht [[ausgefallen|failed|ausfallen]].</p>
  <div class="warn">Ohne wenn steht das Verb vorne: <i><b>Hätte</b> ich das gewusst, wäre ich nicht gekommen.</i></div>`);

  de('b2-08', `<p>Mit Modalverb bildet man den Konjunktiv II der Vergangenheit so: <b>hätte + Infinitiv + Modalverb im Infinitiv</b>. Kein Partizip für das Modalverb:</p>
  ${T(['Bedeutung|Deutsch', 'hätte … sollen|Wir <b>hätten</b> früher <b>testen sollen</b>.', 'hätte … können|Sie <b>hätten</b> uns <b>informieren können</b>.', 'hätte … müssen|Man <b>hätte</b> die Kunden <b>warnen müssen</b>.'])}
  <div class="rule">Im Nebensatz steht <b>hätte</b> <b>vor</b> den zwei Infinitiven: <i>…, dass wir früher <b>hätten</b> testen sollen.</i></div>
  <p>Genau das brauchst du in der Prüfung, wenn ihr über ein Problem sprecht: <span class="ex">Man hätte die [[Lieferanten|suppliers|der Lieferant, -en]] früher kontaktieren sollen.</span></p>`);

  de('b2-09', `<p>Ein <b>irrealer Vergleich</b>: Es sieht so aus oder klingt so — aber es stimmt nicht. Das Verb steht im <b>Konjunktiv II</b>.</p>
  ${T(['Form|Wortstellung|Beispiel', '<b>als ob / als wenn</b>|Verb am Ende|Er tut so, <b>als ob</b> er alles <b>wüsste</b>.', '<b>als</b>|Verb direkt nach als|Er tut so, <b>als wüsste</b> er alles.'])}
  <p>Vergangenheit: <i>Sie sieht aus, <b>als hätte</b> sie nicht <b>geschlafen</b>.</i> Typische Verben: <i>so tun, aussehen, klingen, sich anfühlen, wirken</i>.</p>
  <p class="ex">Es klingt, als ob die Maschine gleich [[kaputtgehen|to break|kaputtgehen]] würde.</p>`);

  de('b2-10', `<p>Im Büro klingen direkte Befehle unhöflich. Mit dem Konjunktiv II wird dieselbe Bitte höflich:</p>
  ${T(['Zweck|Wendung', 'Bitte|<b>Könnten</b> Sie mir bitte … schicken? · <b>Würden</b> Sie bitte …? · <b>Wären</b> Sie so nett, … zu …?', 'nach Zeit fragen|<b>Hätten</b> Sie morgen kurz Zeit?', 'Vorschlag|Ich <b>würde</b> vorschlagen, dass … · <b>Wie wäre es</b> mit …? · Wir <b>könnten</b> …', 'Rat|An Ihrer Stelle <b>würde</b> ich … · Sie <b>sollten</b> … · Es <b>wäre</b> gut, wenn …', 'um Erlaubnis bitten|<b>Würde</b> es Ihnen etwas ausmachen, … zu …?'])}
  <p class="ex">Wären Sie so nett, mir die [[Unterlagen|documents|die Unterlagen (Pl.)]] bis Freitag zu schicken?</p>`);

  de('b2-11', `<p>In Berichten, Protokollen und Nachrichten zeigt der <b>Konjunktiv I</b>: <i>Das hat jemand gesagt</i> — nicht ich behaupte es. Meistens brauchst du nur die 3. Person.</p>
  ${T(['Infinitiv|er / sie / es|sie (Plural)', 'sein|<b>sei</b>|<b>seien</b>', 'haben|<b>habe</b>|haben → <b>hätten</b>', 'können|<b>könne</b>|können → <b>könnten</b>', 'werden|<b>werde</b>|werden → <b>würden</b>', 'kommen|<b>komme</b>|kommen → <b>kämen</b> / würden kommen'])}
  <div class="rule">Form: Stamm + <b>-e</b> (er komm<b>e</b>, er hab<b>e</b>). Sieht der Konjunktiv I genauso aus wie das normale Präsens (sie haben), nimm den <b>Konjunktiv II</b> (sie hätten).</div>
  <p>Vergangenheit: <b>sei / habe</b> + Partizip II. <span class="ex">Er sagt, er <b>sei</b> gestern krank <b>gewesen</b>.</span></p>
  <p class="ex">Der Techniker meint, die [[Reparatur|repair|die Reparatur]] werde zwei Tage dauern.</p>`);

  de('b2-12', `${T(['Direkt|Indirekt', '„Können Sie morgen kommen?“|Er fragt, <b>ob</b> ich morgen kommen <b>könne</b>.', '„Wann beginnt das Meeting?“|Sie fragt, <b>wann</b> das Meeting <b>beginne</b>.', '„Rufen Sie mich zurück!“|Er sagt, ich <b>solle</b> ihn zurückrufen.', '„Wir haben die Ware geschickt.“|Sie sagen, sie <b>hätten</b> die Ware geschickt.', '„Mein Chef ist im Urlaub.“|Sie sagt, <b>ihr</b> Chef <b>sei</b> im Urlaub.'])}
  <div class="rule">Drei Schritte: (1) Pronomen anpassen — aus der Sicht dessen, der berichtet. (2) Ja/Nein-Fragen → <b>ob</b>, W-Fragen behalten das W-Wort, Aufforderungen → <b>sollen</b>. (3) Verb in den Konjunktiv I (oder II, wenn I wie das Präsens aussieht).</div>
  <p>Im Alltag sagen viele Deutsche einfach <i>dass</i> + Präsens. In schriftlichen Berichten und in der Prüfung zeigt der Konjunktiv I dein Niveau.</p>`);
  de('b2-13', `<p>Anweisungen, Regeln und Berichte im Beruf sind voll von <b>Modalverb + Passiv</b>: Modalverb + Partizip II + <b>werden</b>.</p>
  ${T(['Aktiv|Passiv', 'Man <b>muss</b> die Pumpe <b>reparieren</b>.|Die Pumpe <b>muss</b> repariert <b>werden</b>.', 'Man <b>kann</b> das Problem lösen.|Das Problem <b>kann</b> gelöst <b>werden</b>.', 'Man <b>darf</b> hier nicht rauchen.|Hier <b>darf</b> nicht geraucht <b>werden</b>.', 'Man <b>musste</b> die Halle schließen.|Die Halle <b>musste</b> geschlossen <b>werden</b>.'])}
  <div class="rule">Hauptsatz: Modalverb auf Position 2, <b>Partizip II + werden</b> am Ende.<br>Nebensatz: Das Modalverb steht ganz am Ende: <i>…, dass die Pumpe repariert werden <b>muss</b>.</i></div>
  <p class="ex">Die Daten müssen täglich [[gesichert|backed up|sichern]] werden.</p>`);

  de('b2-14', `<p>Gute B2-Texte wechseln die Passivformen ab. Diese Formen bedeuten <b>kann gemacht werden</b> oder <b>muss gemacht werden</b>:</p>
  ${T(['Passiv|Ersatz|Bedeutung', 'Das kann repariert werden.|Das <b>lässt sich</b> reparieren.|können', 'Das kann repariert werden.|Das ist reparier<b>bar</b>.|können', 'Das kann / muss repariert werden.|Das <b>ist</b> zu reparieren.|können oder müssen', 'Das muss bis Freitag erledigt werden.|Das <b>ist</b> bis Freitag <b>zu</b> erledigen.|müssen'])}
  <div class="warn"><b>sein + zu + Infinitiv</b> bedeutet <i>können</i> oder <i>müssen</i> — der Kontext entscheidet. In Regeln und Behördenbriefen ist es fast immer <i>müssen</i>: <i>Die Anträge sind bis Montag einzureichen.</i></div>
  <p class="ex">Dieser Fehler ist leider nicht [[vermeidbar|avoidable|vermeidbar]]. Das Gerät lässt sich einfach [[bedienen|to operate|bedienen]].</p>`);

  de('b2-15', `${T(['Vorgangspassiv: werden + Partizip II|Zustandspassiv: sein + Partizip II', 'Die Tür <b>wird</b> geöffnet. (jemand öffnet sie gerade)|Die Tür <b>ist</b> geöffnet. (sie steht offen)', 'Das Büro <b>wurde</b> gestern geputzt.|Das Büro <b>war</b> sauber, als ich kam.', 'Der Vertrag <b>wird</b> unterschrieben.|Der Vertrag <b>ist</b> unterschrieben. (er gilt jetzt)'])}
  <div class="rule"><b>werden</b> = die Handlung, der Prozess. <b>sein</b> = das Ergebnis, der Zustand danach.</div>
  <p>Typische Signale für den Zustand: <i>schon, seit, jetzt, immer noch</i>. Typische Signale für den Vorgang: <i>gerade, jeden Tag, um 8 Uhr, von …</i></p>
  <p class="ex">Der Raum ist für das Meeting [[reserviert|booked|reservieren]]. Die Heizung ist seit gestern repariert.</p>`);

  de('b2-16', `<div class="rule">Perfekt Passiv: <b>ist</b> + Partizip II + <b>worden</b>. Nicht <i>geworden</i>!</div>
  ${T(['Zeit|Passiv', 'Präsens|Die Maschine <b>wird</b> repariert.', 'Präteritum|Die Maschine <b>wurde</b> repariert.', 'Perfekt|Die Maschine <b>ist</b> repariert <b>worden</b>.', 'Plusquamperfekt|Die Maschine <b>war</b> repariert <b>worden</b>.'])}
  <p>Wer hat es gemacht? <b>von</b> + Dativ für eine Person oder Organisation. <b>durch</b> + Akkusativ für eine Ursache oder ein Mittel:</p>
  <p class="ex">Das Projekt wurde <b>von</b> der Chefin geleitet. · Die Halle wurde <b>durch</b> den Sturm beschädigt.</p>
  <p>Nebensatz: <i>…, dass die E-Mail schon verschickt <b>worden ist</b>.</i></p>`);

  de('b2-17', `${T(['Form|Bedeutung|Beispiel', '<b>Partizip I</b> (-end)|aktiv, passiert gerade|die steigend<b>en</b> Preise = die Preise, die steigen', '<b>Partizip II</b>|passiv oder abgeschlossen|die bestellt<b>en</b> Teile = die Teile, die bestellt wurden', '<b>erweitert</b>|zusätzliche Wörter vor dem Partizip|die <i>seit Jahren</i> steigend<b>en</b> Preise'])}
  <div class="rule">Partizipien vor einem Nomen bekommen normale <b>Adjektivendungen</b>. Bei einem langen Ausdruck liest du vom Artikel bis zum Nomen — alles dazwischen beschreibt dieses Nomen:<br><span class="ex"><b>die</b> seit Jahren in der Halle stehende <b>Maschine</b></span></div>
  <p class="ex">Die im letzten Jahr [[eingeführte|introduced|einführen]] Software funktioniert gut.</p>`);

  de('b2-18', `<p>Lesetexte in der B2-Prüfung haben viele lange Partizip-Ausdrücke. Um einen zu verstehen, mach daraus einen <b>Relativsatz</b>:</p>
  ${T(['Partizipialattribut|Relativsatz', 'die vom Techniker reparierte Pumpe|die Pumpe, die vom Techniker repariert <b>wurde</b>', 'die an dem Projekt beteiligten Firmen|die Firmen, die an dem Projekt beteiligt <b>sind</b>', 'der neu im Team arbeitende Kollege|der Kollege, der neu im Team <b>arbeitet</b>', 'das noch <b>zu</b> lösende Problem|das Problem, das noch gelöst werden <b>muss</b>'])}
  <div class="rule"><b>zu</b> + Partizip I = etwas, das gemacht werden <b>muss</b> oder <b>kann</b>: <i>die zu bearbeitenden Anträge</i> = die Anträge, die bearbeitet werden müssen.</div>`);

  de('b2-19', `${T(['Muster|Beispiele', 'Verb + <b>-ung</b> (immer die)|liefern → die Lieferung · prüfen → die Prüfung · warten → die Wartung', 'Infinitiv als Nomen (immer das)|das Prüfen · das Rauchen · das Arbeiten', 'Verbstamm (oft der)|beginnen → der Beginn · anrufen → der Anruf · besuchen → der Besuch', 'Adjektiv + <b>-heit / -keit</b> (immer die)|sicher → die Sicherheit · möglich → die Möglichkeit · pünktlich → die Pünktlichkeit'])}
  <p>Das Objekt des Verbs wird zum <b>Genitiv</b>: <span class="ex">Man wartet die Maschine. → die Wartung <b>der</b> Maschine</span></p>
  <p class="ex">Die [[Sicherheit|safety|die Sicherheit]] am Arbeitsplatz hat höchste [[Priorität|priority|die Priorität]].</p>`);

  de('b2-20', `<p>Berichte, Briefe und Prüfungstexte mögen den <b>Nominalstil</b>: Eine Präposition + Nomen ersetzt einen ganzen Nebensatz.</p>
  ${T(['Verbalstil|Nominalstil', 'wenn / als man prüft|<b>bei</b> der Prüfung', 'nachdem man repariert hat|<b>nach</b> der Reparatur', 'bevor das Meeting beginnt|<b>vor</b> Beginn des Meetings', 'weil es regnet|<b>wegen</b> des Regens', 'obwohl es Probleme gab|<b>trotz</b> der Probleme', 'um Kosten zu senken|<b>zur</b> Senkung der Kosten', 'indem man automatisiert|<b>durch</b> Automatisierung'])}
  <div class="rule">Beim Lesen: Mach aus dem Nomen wieder ein Verb, dann verstehst du den Satz. Beim Schreiben: ein oder zwei Nominal-Ausdrücke pro Absatz — zu viele machen den Text schwer lesbar.</div>`);
  de('b1-06', `<p>Mit dem Konjunktiv II sprichst du über Dinge, die <b>nicht real</b> sind: Wünsche, Ideen, höfliche Bitten. Die meisten Verben benutzen <b>würde + Infinitiv</b>. Ein paar sehr häufige Verben haben eine eigene kurze Form.</p>
  ${T(['|sein|haben|können|alle anderen', 'ich|wäre|hätte|könnte|würde gehen', 'du|wär(e)st|hättest|könntest|würdest gehen', 'er/sie/es|wäre|hätte|könnte|würde gehen', 'wir|wären|hätten|könnten|würden gehen', 'ihr|wär(e)t|hättet|könntet|würdet gehen', 'sie/Sie|wären|hätten|könnten|würden gehen'])}
  <div class="rule">Konjunktiv II = Präteritum + <b>Umlaut</b>: war → w<b>ä</b>re, hatte → h<b>ä</b>tte, konnte → k<b>ö</b>nnte, musste → m<b>ü</b>sste, durfte → d<b>ü</b>rfte, wusste → w<b>ü</b>sste.<br><b>sollte</b> und <b>wollte</b> haben keinen Umlaut.</div>
  <p>Auch häufig: <i>käme, ginge, gäbe, bräuchte</i>. Bei allen anderen Verben ist <b>würde + Infinitiv</b> immer richtig.</p>
  <p class="ex">Ich hätte gern einen Kaffee. Das wäre super! Könnten Sie mir kurz [[helfen|to help|helfen + Dat]]?</p>`);

  de('b1-07', `${T(['Gebrauch|Deutsch', 'Wunsch|Ich <b>hätte</b> gern … · Ich <b>wäre</b> gern … · Wenn ich doch … <b>hätte</b>!', 'irreale Bedingung|Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.', 'Rat|Du <b>solltest</b> … · An deiner Stelle <b>würde</b> ich …', 'höfliche Bitte|<b>Könnten</b> Sie …? · <b>Würden</b> Sie …?'])}
  <div class="rule">Irreale Bedingung: beide Teile im Konjunktiv II. Im wenn-Satz steht das Verb am Ende; steht der wenn-Satz vorne, beginnt der Hauptsatz mit dem Verb:<br><span class="ex">Wenn ich reich <b>wäre</b>, <b>würde</b> ich ein Haus am See kaufen.</span></div>
  <p class="ex">Wenn die [[Miete|rent|die Miete]] nicht so hoch wäre, würde ich in der Stadt wohnen.</p>`);

  de('b1-08', `<p>Das Passiv stellt die <b>Handlung</b> in die Mitte. Wer es macht, ist oft unbekannt oder unwichtig: <b>werden + Partizip II</b>.</p>
  ${T(['Aktiv|Passiv', 'Der Techniker <b>repariert</b> die Heizung.|Die Heizung <b>wird</b> (vom Techniker) <b>repariert</b>.', 'Man <b>produziert</b> hier Solarmodule.|Hier <b>werden</b> Solarmodule <b>produziert</b>.'])}
  <p>werden: ich werde · du wirst · er/sie/es <b>wird</b> · wir werden · ihr werdet · sie/Sie <b>werden</b>.</p>
  <div class="rule">Das Akkusativ-Objekt im Aktiv wird im Passiv zum <b>Subjekt</b> (Nominativ). Die Person, die es macht, kann man mit <b>von + Dativ</b> nennen.</div>
  <p class="ex">In unserer Firma werden [[Wechselrichter|inverters|der Wechselrichter]] getestet.</p>`);

  de('b1-09', `${T(['Form|Beispiel', 'Präteritum|Die Brücke <b>wurde</b> 1990 <b>gebaut</b>.', 'Perfekt|Die Brücke <b>ist</b> 1990 <b>gebaut worden</b>.', 'mit Modalverb|Die Brücke <b>muss</b> repariert <b>werden</b>.'])}
  <div class="rule">In Texten über Geschichte und in Berichten ist das <b>Präteritum</b> im Passiv (wurde) am häufigsten. Im Perfekt heißt es <b>worden</b> — nie geworden.</div>
  <p class="ex">Das Telefon wurde 1876 [[erfunden|invented|erfinden]]. Die Rechnung muss bis Freitag bezahlt werden.</p>`);

  de('b1-10', `${T(['Funktion|Beispiel', '<b>werden</b> als Vollverb|Ich <b>werde</b> Ingenieur. Es <b>wird</b> kalt.', '<b>Futur I</b>: Plan, Versprechen, Vorhersage|Ich <b>werde</b> dich morgen <b>anrufen</b>.', '<b>Vermutung</b> (+ wohl)|Er <b>wird</b> wohl krank <b>sein</b>.', '<b>Passiv</b>|Das Auto <b>wird</b> repariert.'])}
  <div class="rule">Für Pläne benutzen Deutsche meistens das <b>Präsens</b> + ein Zeitwort: <i>Morgen fahre ich nach Berlin.</i> Futur I klingt eher wie ein Versprechen, eine Vorhersage oder eine Vermutung.</div>
  <p class="ex">Keine Sorge, ich werde pünktlich sein. — Sie wird wohl im [[Stau|traffic jam|der Stau]] stehen.</p>`);

  de('b1-11', `${T(['Bedeutung|Beispiel', 'jemand anderes macht es|Ich <b>lasse</b> mein Auto reparieren.', 'erlauben|Meine Eltern <b>lassen</b> mich allein reisen.', 'etwas nicht mitnehmen|Ich habe mein Handy zu Hause <b>gelassen</b>.', 'Vorschlag|<b>Lass</b> uns einen Kaffee trinken!'])}
  <p>Formen: ich lasse · du l<b>ä</b>sst · er/sie/es l<b>ä</b>sst · wir lassen · ihr lasst · sie lassen.</p>
  <div class="rule">Perfekt mit einem zweiten Verb: zwei Infinitive, kein Partizip: <i>Ich habe mein Auto reparieren <b>lassen</b>.</i><br>Allein: <i>Ich habe das Handy zu Hause <b>gelassen</b>.</i></div>
  <p class="ex">Wir lassen die Heizung jedes Jahr [[warten|to service|warten (eine Anlage)]].</p>`);

  de('b1-12', `${T(['Präfix|Präsens|Perfekt', '<b>trennbar</b> (betont): an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-|Ich <b>rufe</b> dich <b>an</b>.|Ich habe dich an<b>ge</b>rufen.', '<b>untrennbar</b>: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-|Ich <b>verstehe</b> das.|Ich habe das verstanden. (kein ge-)', '<b>beides</b>: über-, unter-, um-, durch-, wieder-|Ich <b>wiederhole</b> die Regel.|Ich habe die Regel wiederholt.'])}
  <div class="rule">Trennbar: Präfix am Ende, <b>-ge-</b> in der Mitte des Partizips, <b>zu</b> in der Mitte des Infinitivs (an<b>zu</b>rufen). Untrennbar: nie getrennt, kein ge-.</div>
  <p>Bei über-, unter-, wieder- entscheidet die Bedeutung: <i>übersetzen</i> (in eine andere Sprache, untrennbar) — <i>übersetzen</i> (mit dem Boot ans andere Ufer, trennbar). Im Alltag ist die untrennbare Bedeutung viel häufiger.</p>`);

  de('b1-13', `${T(['Bewegung: wohin? + Akkusativ|Position: wo? + Dativ', '<b>stellen</b> – stellte – hat gestellt|<b>stehen</b> – stand – hat gestanden', '<b>legen</b> – legte – hat gelegt|<b>liegen</b> – lag – hat gelegen', '<b>setzen</b> – setzte – hat gesetzt|<b>sitzen</b> – saß – hat gesessen', '<b>hängen</b> – hängte – hat gehängt|<b>hängen</b> – hing – hat gehangen'])}
  <div class="rule">Bewegungsverben sind <b>regelmäßig</b> und haben den <b>Akkusativ</b>: <i>Ich stelle die Flasche in <b>den</b> Kühlschrank.</i><br>Positionsverben sind <b>unregelmäßig</b> und haben den <b>Dativ</b>: <i>Die Flasche steht in <b>dem</b> (im) Kühlschrank.</i></div>
  <p><b>stehen</b> = senkrecht (eine Flasche, eine Lampe), <b>liegen</b> = flach (ein Buch, ein Handy), <b>hängen</b> = an der Wand oder an einem Haken.</p>`);

  de('b1-14', `${T(['|bestimmt|unbestimmt', 'maskulin|<b>des</b> Mann<b>es</b>|<b>eines</b> Mann<b>es</b>', 'neutral|<b>des</b> Kind<b>es</b>|<b>eines</b> Kind<b>es</b>', 'feminin|<b>der</b> Frau|<b>einer</b> Frau', 'Plural|<b>der</b> Kollegen|—'])}
  <p>Maskuline und neutrale Nomen bekommen im Genitiv <b>-s</b> oder <b>-es</b>. Beim Sprechen sagt man oft <i>von + Dativ</i>: das Büro <b>vom</b> Chef. Beim Schreiben nimmt man den Genitiv: das Büro <b>des</b> Chefs.</p>
  <div class="rule"><b>n-Deklination</b>: Einige maskuline Nomen bekommen in allen Fällen außer Nominativ Singular <b>-(e)n</b>: Nomen auf <b>-e</b> (der Kollege, Kunde, Junge), auf <b>-ent, -ant, -ist</b> (Student, Praktikant, Polizist) und ein paar andere (Herr, Mensch, Nachbar).<br><span class="ex">der Kollege → den Kolleg<b>en</b> → dem Kolleg<b>en</b> → des Kolleg<b>en</b></span></div>`);
  de('b1-15', `<p>Ein Adjektiv kann ein Nomen werden: großer Anfangsbuchstabe, aber es behält die <b>Adjektivendungen</b>.</p>
  ${T(['|mit der/die|mit ein/eine|Plural ohne Artikel', 'maskulin|der Deutsch<b>e</b>|ein Deutsch<b>er</b>|Deutsch<b>e</b>', 'feminin|die Deutsch<b>e</b>|eine Deutsch<b>e</b>|Deutsch<b>e</b>', 'Dativ|dem Deutsch<b>en</b>|einem Deutsch<b>en</b>|Deutsch<b>en</b>'])}
  <p>Häufig: <i>der/die Bekannte, Angestellte, Verwandte, Erwachsene, Jugendliche, Arbeitslose, Kranke</i>.</p>
  <div class="rule">Abstrakte Dinge sind neutral: <b>das Gute</b>, <b>das Neue</b>. Nach <i>etwas, nichts, viel, wenig</i> enden sie auf <b>-es</b>: <i>etwas Neu<b>es</b>, nichts Besonder<b>es</b></i>. Nach <i>alles</i>: <b>-e</b> (alles Gut<b>e</b>!).</div>
  <p class="ex">Ein [[Bekannter|acquaintance|der/die Bekannte]] von mir arbeitet bei Siemens. Alles Gute zum Geburtstag!</p>`);

  de('b1-16', `<p>Indirekte Fragen sind <b>höflich</b> und sehr häufig: <i>Können Sie mir sagen …? Wissen Sie …? Ich weiß nicht … Ich frage mich …</i></p>
  ${T(['Direkt|Indirekt', 'Wann <b>kommt</b> der Zug?|Können Sie mir sagen, <b>wann</b> der Zug <b>kommt</b>?', '<b>Kommt</b> der Zug pünktlich?|Wissen Sie, <b>ob</b> der Zug pünktlich <b>kommt</b>?', 'Wo <b>ist</b> die Toilette?|Ich frage mich, <b>wo</b> die Toilette <b>ist</b>.'])}
  <div class="rule">W-Frage → das W-Wort bleibt. Ja/Nein-Frage → <b>ob</b>. In beiden Fällen steht das Verb am <b>Ende</b>.</div>
  <div class="warn"><b>ob</b> ist nicht <b>wenn</b>. <i>Ich weiß nicht, ob er kommt</i> = Vielleicht kommt er, vielleicht nicht.</div>`);

  de('b1-17', `${T(['ohne zu|mit zu', 'Modalverben: Ich <b>muss</b> arbeiten.|die meisten anderen Verben: Ich <b>versuche</b>, pünktlich <b>zu</b> sein.', '<b>werden, lassen</b>: Ich werde kommen.|<b>anfangen, aufhören, vergessen, vorhaben</b>', '<b>gehen, sehen, hören, bleiben, lernen</b>: Wir gehen essen.|<b>Lust / Zeit / keine Angst haben</b>: Ich habe keine Lust, <b>zu</b> kochen.', '|<b>Es ist</b> wichtig / schön / schwer, … <b>zu</b> …'])}
  <div class="rule">Bei trennbaren Verben steht zu <b>in der Mitte</b>: an<b>zu</b>rufen, auf<b>zu</b>stehen, ein<b>zu</b>kaufen.</div>
  <p class="ex">Vergiss nicht, mich [[anzurufen|to call|anrufen]]! Es ist wichtig, regelmäßig zu üben.</p>`);

  de('b1-18', `${T(['|maskulin|feminin|neutral|Plural', 'Nominativ|der|die|das|die', 'Akkusativ|<b>den</b>|die|das|die', 'Dativ|<b>dem</b>|<b>der</b>|<b>dem</b>|<b>denen</b>'])}
  <div class="rule">Zwei Fragen: (1) Welches Nomen? → Genus und Zahl. (2) Welche Rolle hat es <b>im Relativsatz</b>? → Kasus. Das Verb steht am Ende; Kommas um den Satz.</div>
  <p class="ex">Das ist der Kollege, <b>der</b> mir geholfen hat. (er hat geholfen → Nominativ)<br>Das ist der Kollege, <b>den</b> ich gestern getroffen habe. (ich habe ihn getroffen → Akkusativ)<br>Das ist der Kollege, <b>dem</b> ich die Datei geschickt habe. (ich habe ihm geschickt → Dativ)</p>`);

  de('b1-19', `${T(['Art|Beispiel', 'Präposition + Pronomen|die Firma, <b>bei der</b> ich arbeite · der Kollege, <b>mit dem</b> ich spreche', 'Orte: <b>wo</b>|die Stadt, <b>wo</b> (= in der) ich wohne', '<b>was</b> nach alles, etwas, nichts, das Beste|Das ist alles, <b>was</b> ich weiß.', '<b>was</b> für den ganzen Satz|Er hat bestanden, <b>was</b> mich sehr freut.'])}
  <div class="rule">Die Präposition steht <b>vorne</b> und bestimmt den Kasus: <i>mit</i> + Dativ → mit <b>dem</b>, mit <b>der</b>, mit <b>denen</b>; <i>für</i> + Akkusativ → für <b>den</b>, für <b>die</b>.</div>
  <p class="ex">Das Projekt, an dem wir [[arbeiten|work on|arbeiten an + Dat]], ist spannend.</p>`);

  de('b1-20', `${T(['Konnektor|Bedeutung|Beispiel', '<b>als</b>|einmal in der Vergangenheit|<b>Als</b> ich 18 war, kam ich nach Deutschland.', '<b>wenn</b>|jetzt / Zukunft, oder jedes Mal|<b>Wenn</b> ich nach Hause komme, koche ich Tee.', '<b>während</b>|gleichzeitig|<b>Während</b> ich koche, höre ich Musik.', '<b>bevor</b>|vorher|<b>Bevor</b> du gehst, mach das Licht aus.', '<b>nachdem</b>|nachher (Plusquamperfekt)|<b>Nachdem</b> er gegessen hatte, ging er.', '<b>seit(dem)</b>|seit diesem Zeitpunkt|<b>Seit</b> ich in München wohne, fahre ich Rad.', '<b>bis</b> / <b>sobald</b>|bis zu dem Moment / sofort wenn|Warte, <b>bis</b> ich komme. <b>Sobald</b> ich es weiß, sage ich es dir.'])}
  <div class="rule">Alle schicken das Verb ans <b>Ende</b>. Der häufigste Fehler: <b>als</b> für ein Mal in der Vergangenheit, <b>wenn</b> für Dinge, die sich wiederholen — auch in der Vergangenheit (<i>immer wenn</i>).</div>`);

  de('b1-21', `${T(['gleiches Subjekt|anderes Subjekt', 'Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.|Ich spreche langsam, <b>damit</b> mich alle verstehen.', '(auch möglich: …, damit ich in Deutschland arbeiten kann.)|<b>um … zu</b> geht hier nicht.'])}
  <div class="rule"><b>um … zu</b>: Infinitiv am Ende, kein Subjekt. <b>damit</b>: normaler Nebensatz, Verb am Ende. Die Frage dazu: <b>Wozu?</b> oder <b>Wofür?</b></div>
  <p class="ex">Ich rufe an, um einen Termin zu [[vereinbaren|to arrange|einen Termin vereinbaren]].</p>`);

  de('b1-22', `${T(['Konnektor|Bedeutung|Beispiel', '<b>sowohl … als auch</b>|beides|Ich spreche sowohl Englisch als auch Deutsch.', '<b>weder … noch</b>|keins von beiden|Er trinkt weder Kaffee noch Tee.', '<b>entweder … oder</b>|nur eins von beiden|Entweder fahren wir mit dem Zug oder mit dem Auto.', '<b>nicht nur … sondern auch</b>|das eine und dazu das andere|Die Wohnung ist nicht nur groß, sondern auch günstig.', '<b>einerseits … andererseits</b>|zwei Seiten einer Sache|Einerseits verdient man gut, andererseits hat man wenig Zeit.', '<b>je</b> + Komparativ …, <b>desto / umso</b> + Komparativ|eins hängt vom anderen ab|Je öfter ich spreche, desto sicherer werde ich.'])}
  <div class="rule"><b>je</b>-Satz: Verb am Ende. Dann <b>desto</b> + Komparativ + <b>Verb</b> + Subjekt.</div>`);

  de('b1-23', `${T(['Präposition|Bedeutung|Beispiel', '<b>wegen</b>|Grund|Wegen des Regens bleiben wir hier.', '<b>trotz</b>|Gegengrund|Trotz der Kälte gehen wir spazieren.', '<b>während</b>|in der Zeit von|Während der Arbeit telefoniere ich nicht privat.', '<b>statt</b>|an Stelle von|Statt eines Taxis nehmen wir den Bus.', '<b>innerhalb / außerhalb</b>|in / außerhalb eines Zeitraums|Bitte antworten Sie innerhalb einer Woche.'])}
  <p>Zeit: <b>vor</b> + Dativ = in der Vergangenheit (<i>vor drei Jahren</i>) · <b>seit</b> + Dativ = von damals bis jetzt (<i>seit zwei Jahren</i>) · <b>ab</b> = von … an (<i>ab Montag</i>). Zeit ohne Präposition steht im Akkusativ: <i>jeden Tag, nächste Woche</i>.</p>
  <div class="warn">Beim Sprechen sagen viele <i>wegen</i> + Dativ (<i>wegen dem Regen</i>). Beim Schreiben und in der Prüfung nimm den Genitiv.</div>`);

  de('b1-24', `<p>Steht <b>kein Artikel</b> da, zeigt das Adjektiv selbst den Kasus: Es bekommt die Endung, die der Artikel gehabt hätte.</p>
  ${T(['|maskulin|feminin|neutral|Plural', 'Nominativ|frisch<b>er</b> Kaffee|frisch<b>e</b> Milch|frisch<b>es</b> Brot|frisch<b>e</b> Brötchen', 'Akkusativ|frisch<b>en</b> Kaffee|frisch<b>e</b> Milch|frisch<b>es</b> Brot|frisch<b>e</b> Brötchen', 'Dativ|mit frisch<b>em</b> Kaffee|mit frisch<b>er</b> Milch|mit frisch<b>em</b> Brot|mit frisch<b>en</b> Brötchen'])}
  <p><b>Superlativ</b>: nach dem Verb → <b>am</b> schnell<b>sten</b>. Vor einem Nomen → der / die / das schnell<b>ste</b> …</p>
  <div class="rule">Unregelmäßig: gut – besser – am <b>besten</b> · viel – mehr – am <b>meisten</b> · gern – lieber – am <b>liebsten</b> · hoch – höher – am <b>höchsten</b> · nah – näher – am <b>nächsten</b> · groß – größer – am <b>größten</b></div>`);

  de('b1-25', `${T(['Form|Bedeutung|Beispiel', '<b>Partizip I</b> = Infinitiv + <b>d</b>|aktiv, passiert gleichzeitig|das schlafen<b>d</b>e Kind (= das Kind, das schläft)', '<b>Partizip II</b>|passiv oder abgeschlossen|das reparierte Auto (= das Auto, das repariert wurde)'])}
  <div class="rule">Vor einem Nomen bekommen sie normale <b>Adjektivendungen</b>: der ankommend<b>e</b> Zug, ein gebraucht<b>es</b> Fahrrad, mit gekocht<b>en</b> Kartoffeln.<br>Nach einem Verb beschreibt das Partizip I, wie etwas passiert: <i>Er kam <b>lachend</b> ins Zimmer.</i></div>
  <p class="ex">Achtung, [[kochendes|boiling|kochen → kochend]] Wasser! Ich habe ein gebrauchtes Fahrrad gekauft.</p>`);
  de('b2-21', `<p>In formellen Texten wird ein Verb oft durch <b>Nomen + festes Verb</b> ersetzt. Das Verb hat kaum Bedeutung, das Nomen trägt sie. Man kann das Verb nicht austauschen.</p>
  ${T(['Funktionsverbgefüge|einfaches Verb', 'eine Entscheidung <b>treffen</b>|entscheiden', 'in Betracht <b>ziehen</b>|berücksichtigen, überlegen', 'zur Verfügung <b>stellen</b>|geben, bereitstellen', 'Rücksicht <b>nehmen</b> auf|berücksichtigen', 'Kritik <b>üben</b> an|kritisieren', 'zum Ausdruck <b>bringen</b>|ausdrücken', 'in Anspruch <b>nehmen</b>|nutzen', 'einen Antrag <b>stellen</b>|beantragen'])}
  <div class="warn">„eine Entscheidung machen“ ist ein typischer Fehler. Lerne jede Verbindung als Block, wie ein Wort.</div>`);

  de('b2-22', `<p>Manche festen Verbindungen haben eine <b>passivische</b> Bedeutung oder beschreiben einen Zustand. Sie sind sehr häufig in Nachrichten, Regeln und Meetings.</p>
  ${T(['Verbindung|Bedeutung', 'zur Diskussion <b>stehen</b>|wird diskutiert', 'in Frage <b>kommen</b>|ist möglich', 'zum Einsatz <b>kommen</b>|wird eingesetzt', 'in Kraft <b>treten</b>|gilt ab jetzt', 'zur Sprache <b>kommen</b>|wird besprochen', 'unter Druck <b>stehen</b>|hat viel Stress', 'in Kontakt <b>treten</b> mit|kontaktieren'])}`);

  de('b2-23', `<p>Modalverben können zeigen, <b>wie sicher</b> du bist — nicht, was jemand tun muss oder darf.</p>
  ${T(['Wie sicher?|Modalverb|Beispiel', 'fast sicher|<b>muss</b>|Er <b>muss</b> krank sein.', 'wahrscheinlich|<b>dürfte</b>|Sie <b>dürfte</b> im Stau stehen.', 'möglich|<b>kann / könnte</b>|Er <b>könnte</b> den Termin vergessen haben.', 'fast unmöglich|<b>kann nicht</b>|Das <b>kann nicht</b> stimmen.'])}
  <div class="rule">Über die Vergangenheit: Modalverb + <b>Partizip II + haben / sein</b>: <i>Er muss den Zug verpasst <b>haben</b>.</i></div>
  <div class="warn">Hier bedeutet <b>dürfte</b> „wahrscheinlich“ — nicht „hätte die Erlaubnis“.</div>`);

  de('b2-24', `${T(['Form|Gebrauch|Beispiel', '<b>Futur I</b> + wohl|Vermutung über jetzt|Sie <b>wird</b> wohl noch im Büro <b>sein</b>.', '<b>Futur II</b>: wird + Partizip II + haben/sein|Vermutung über die Vergangenheit|Er <b>wird</b> den Bus <b>verpasst haben</b>.', '<b>Futur II</b>|abgeschlossen bis zu einem Zeitpunkt|Bis Freitag <b>werden</b> wir das Projekt <b>abgeschlossen haben</b>.'])}
  <p>Adverbien: <i>vermutlich, wahrscheinlich, vielleicht, bestimmt, sicher</i> — und <b>angeblich</b> = man sagt es, aber ich bin nicht sicher.</p>`);

  de('b2-25', `${T(['Das Nomen davor ist …|Relativpronomen im Genitiv|Beispiel', 'maskulin oder neutral|<b>dessen</b>|der Kollege, <b>dessen</b> Auto kaputt ist', 'feminin|<b>deren</b>|die Firma, <b>deren</b> Produkte wir verkaufen', 'Plural|<b>deren</b>|die Kunden, <b>deren</b> Bestellungen fehlen'])}
  <div class="rule">dessen / deren ersetzen <i>sein / ihr</i>. Das Nomen danach hat <b>keinen Artikel</b>, ein Adjektiv bekommt die starke Endung: <i>dessen neu<b>es</b> Auto</i>.</div>`);

  de('b2-26', `${T(['Form|Beispiel', '<b>wer</b> … (der)|<b>Wer</b> zu spät kommt, (<b>der</b>) muss warten.', '<b>wem / wen</b> … der|<b>Wem</b> das nicht gefällt, <b>der</b> kann gehen.', '<b>was</b> nach alles, etwas, nichts, das Beste|Das ist alles, <b>was</b> ich weiß.', '<b>was</b> für einen ganzen Satz|Er kündigte, <b>was</b> alle überraschte.', '<b>wo(r)</b> + Präposition statt was|Das ist etwas, <b>worüber</b> ich nachdenken muss.'])}
  <div class="rule"><b>wer</b> = jeder, der … Der zweite Teil kann mit <b>der / den / dem</b> beginnen, je nach Kasus.</div>`);

  de('b2-27', `${T(['Präposition|Bedeutung|Beispiel', '<b>aufgrund / infolge</b>|Grund / Folge|Infolge des Sturms fiel der Strom aus.', '<b>angesichts</b>|wenn man … sieht|Angesichts der hohen Kosten …', '<b>mithilfe</b>|mit Hilfe von|mithilfe einer App', '<b>anlässlich</b>|aus Anlass von|anlässlich seines Geburtstags', '<b>bezüglich / hinsichtlich</b>|was … betrifft|Bezüglich Ihrer Anfrage …', '<b>innerhalb / außerhalb</b>|in / außer einer Zeit oder einem Ort|innerhalb eines Monats', '<b>laut</b>|nach Angabe von|laut Vertrag'])}
  <div class="rule">Ein starker Anfang für formelle E-Mails: <i>Bezüglich Ihrer Anfrage vom 3. März …</i></div>`);

  de('b2-28', `${T(['Verb|Nomen|Adjektiv', 'sich interessieren <b>für</b>|das Interesse <b>an</b>|interessiert <b>an</b>', 'sich freuen <b>auf / über</b>|die Freude <b>auf / über</b>|froh <b>über</b>', 'Angst haben <b>vor</b>|die Angst <b>vor</b>|—', 'abhängen <b>von</b>|die Abhängigkeit <b>von</b>|abhängig <b>von</b>'])}
  <p>Adjektive als Block lernen: <i>verantwortlich <b>für</b>, stolz <b>auf</b>, zufrieden <b>mit</b>, begeistert <b>von</b>, gewöhnt <b>an</b>, bereit <b>zu</b>, bekannt <b>für</b>, überzeugt <b>von</b></i>.</p>
  <div class="warn">Das Nomen kann eine andere Präposition haben als das Verb: sich interessieren <b>für</b> — aber das Interesse <b>an</b>.</div>`);

  de('b2-29', `${T(['Teil|Redemittel', '<b>Betreff</b>|Beschwerde über Ihre Lieferung vom 3. Mai (Bestellnr. 4471)', '<b>Anrede</b>|Sehr geehrte Frau Weber, / Sehr geehrte Damen und Herren,', '<b>Einleitung</b>|ich wende mich an Sie, weil … · Bezüglich Ihrer Anzeige …', '<b>Problem</b>|Leider musste ich feststellen, dass … · Zu meinem Bedauern …', '<b>Folgen</b>|Dadurch konnte ich … nicht … · Das hat zur Folge, dass …', '<b>Forderung</b>|Ich bitte Sie daher, … · Ich erwarte, dass Sie … bis zum …', '<b>Schluss</b>|Für Rückfragen stehe ich gern zur Verfügung. · Ich freue mich auf Ihre Antwort.', '<b>Gruß</b>|Mit freundlichen Grüßen'])}
  <div class="rule">Die Prüfer achten auf: alle Punkte der Aufgabe, klare Struktur, formelles Register (Sie), Konnektoren (deshalb, außerdem, jedoch) und korrekte Grammatik. Ein kurzer, vollständiger Brief ist besser als ein langer, unordentlicher.</div>`);

  de('b2-30', `${T(['Funktion|Redemittel', '<b>Meinung</b>|Meiner Meinung nach … · Ich bin der Ansicht, dass … · Ich halte … für …', '<b>Argument dafür</b>|Ein wichtiges Argument dafür ist … · Dafür spricht, dass …', '<b>Argument dagegen</b>|Dagegen spricht, dass … · Ein Nachteil ist allerdings …', '<b>andere Sicht</b>|Manche sind allerdings der Meinung, dass …', '<b>Beispiel</b>|Aus meiner Erfahrung … · Ein gutes Beispiel dafür ist …', '<b>Schluss</b>|Zusammenfassend lässt sich sagen, dass … · Alles in allem …'])}
  <div class="warn">„Meiner Meinung nach“ steht auf Position 1 — das Verb kommt direkt danach: <i>Meiner Meinung nach <b>ist</b> das gut.</i></div>`);

  de('b2-31', `${T(['Schritt|Redemittel', '<b>Einstieg</b>|In meiner Präsentation geht es um … · Ich möchte Ihnen heute … vorstellen.', '<b>Gliederung</b>|Ich habe meine Präsentation in drei Teile gegliedert: Zuerst … dann … zum Schluss …', '<b>Überleitung</b>|Damit komme ich zum nächsten Punkt. · Kommen wir nun zu …', '<b>Grafik</b>|Wie Sie auf der Grafik sehen, … · Auffällig ist, dass …', '<b>Heimatland</b>|In meinem Heimatland ist das anders: …', '<b>Schluss</b>|Ich fasse kurz zusammen: … · Vielen Dank für Ihre Aufmerksamkeit. Haben Sie Fragen?'])}
  <div class="rule">Wenn du eine Antwort nicht weißt: <i>Das ist eine gute Frage. Dazu habe ich leider keine genauen Zahlen, aber ich denke, …</i></div>`);

  de('b2-32', `${T(['Funktion|Redemittel', '<b>zustimmen</b>|Da stimme ich Ihnen zu. · Das sehe ich genauso.', '<b>höflich widersprechen</b>|Das sehe ich etwas anders, weil … · Da bin ich anderer Meinung.', '<b>vorschlagen</b>|Was halten Sie davon, wenn …? · Wie wäre es, wenn …? · Ich schlage vor, dass …', '<b>reagieren</b>|Gute Idee, aber … · Das ist ein guter Punkt.', '<b>sich einigen</b>|Könnten wir uns darauf einigen, dass …? · Dann machen wir es so: …'])}
  <div class="rule">In der Prüfung gibt es Punkte für <b>Interaktion</b>: Reagiere auf deinen Partner, stelle Fragen und ende mit einer klaren Entscheidung.</div>`);
})();
