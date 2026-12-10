/* B2 — original lessons, aimed at the Deutsch-Test für den Beruf B2.
   Book references name the matching topic in "Die Gelbe"; look it up in its table of contents. */
Object.assign(LESSONS, {

'b2-01': { level: 'B2', title: 'obwohl, trotzdem, zwar … aber', sub: 'Saying that something happens against expectation',
  book: { dg: 'Konzessive Nebensätze (obwohl) und trotz + Genitiv' },
  concept: `<p>Something happens <b>although</b> you would expect the opposite. German has four tools, and each one has its own word order.</p>
  ${T(['Tool|Type|Word order|Example', '<b>obwohl</b>|subordinating|verb at the end|Obwohl die Anlage neu ist, <b>fällt</b> sie oft aus.', '<b>trotzdem</b>|adverb|verb right after it|Die Anlage ist neu. Trotzdem <b>fällt</b> sie oft aus.', '<b>zwar … aber</b>|two main clauses|normal|Die Anlage ist zwar neu, aber sie fällt oft aus.', '<b>trotz</b> + Genitiv|preposition|noun phrase|Trotz <b>der</b> neuen Anlage gibt es Ausfälle.'])}
  <div class="rule"><b>obwohl</b> goes with the reason that <i>should</i> have stopped it. <b>trotzdem</b> goes with the surprising result. Mix them up and your sentence says the opposite.</div>
  <p class="ex">Obwohl wir die [[Wartung|maintenance|die Wartung]] gemacht haben, ist die Pumpe [[ausgefallen|failed, broke down|ausfallen (fällt aus, ist ausgefallen)]].</p>
  <p>In formal emails, <b>dennoch</b> means the same as trotzdem.</p>`,
  ex: [
    mc('___ der Zug Verspätung hatte, kam ich pünktlich.', ['Obwohl', 'Trotzdem', 'Zwar'], 0, 'The verb (hatte) is at the end → subordinating obwohl.'),
    mc('Der Zug hatte Verspätung. ___ kam ich pünktlich.', ['Trotzdem', 'Obwohl', 'Weil'], 0, 'The verb comes right after the word → adverb trotzdem.'),
    gap('Die Software ist ___ teuer, ___ sie spart viel Zeit.', ['zwar', 'aber']),
    ord('Obwohl er krank war, ging er zur Arbeit.', 'The obwohl-clause comes first, so the main clause starts with its verb.'),
    ord('Er war krank, trotzdem ging er zur Arbeit.', 'trotzdem takes position 1 → verb right after it.', ['Er war krank, er ging trotzdem zur Arbeit.']),
    mc('___ des schlechten Wetters fand das Firmenfest draußen statt.', ['Trotz', 'Obwohl', 'Wegen'], 0, 'Preposition + Genitiv (des Wetters) → trotz.'),
    gap('Ich habe viel gelernt. ___ habe ich die Prüfung nicht bestanden.', 'Trotzdem/Dennoch'),
    wr('Join with „obwohl“: <i>Es war spät. Wir arbeiteten weiter.</i>', 'Obwohl es spät war, arbeiteten wir weiter||Wir arbeiteten weiter, obwohl es spät war', 'Two correct orders: obwohl-clause first (then verb first) or second.')
  ] },

'b2-02': { level: 'B2', title: 'auch wenn, dagegen, allerdings', sub: 'Contrasts that sound like B2, not A2',
  book: { dg: 'Konzessive Nebensätze (auch wenn, selbst wenn); Konnektoren' },
  concept: `<p>At B2, examiners want more than <i>aber</i>. These connectors do the same job with more precision:</p>
  ${T(['Connector|Meaning|Word order', '<b>auch wenn / selbst wenn</b>|even if|verb at the end', '<b>während</b>|whereas (contrast)|verb at the end', '<b>dagegen / hingegen</b>|on the other hand|position 1 or after the verb', '<b>allerdings</b>|however, but (softer)|position 1 or after the verb', '<b>dennoch</b>|nevertheless (formal trotzdem)|position 1 or after the verb'])}
  <p class="ex">Auch wenn das [[Angebot|offer, quote|das Angebot]] günstig ist, ist die [[Lieferzeit|delivery time|die Lieferzeit]] zu lang.</p>
  <p class="ex">In München sind die Mieten hoch. In Leipzig sind sie <b>dagegen</b> deutlich niedriger.</p>
  <div class="warn"><b>während</b> can mean <i>while</i> (time) or <i>whereas</i> (contrast). In exam texts it is often the contrast.</div>`,
  ex: [
    mc('___ wir sofort anfangen, schaffen wir es nicht bis Freitag.', ['Selbst wenn', 'Trotzdem', 'Dennoch'], 0, 'Verb at the end → selbst wenn / auch wenn.'),
    mc('Das Angebot ist günstig. ___ ist die Lieferzeit sehr lang.', ['Allerdings', 'Obwohl', 'Auch wenn'], 0),
    mc('Mein Kollege arbeitet gern im Büro, ___ ich lieber zu Hause arbeite.', ['während', 'trotzdem', 'dennoch'], 0, 'Verb at the end and a contrast → während.'),
    gap('Die Lage ist schwierig. ___ sind wir optimistisch. (formal)', 'Dennoch/Trotzdem'),
    mc('In München sind die Mieten hoch. In Leipzig ___ sind sie deutlich niedriger.', ['dagegen', 'obwohl', 'zwar'], 0),
    ord('Auch wenn es regnet, fahre ich mit dem Rad.', 'The auch wenn-clause comes first → main verb right after the comma.'),
    gap('___ wenn du recht hast, solltest du höflich bleiben.', 'Auch/Selbst'),
    wr('Auf Deutsch: <i>Even if the meeting is short, I need the documents.</i>', 'Auch wenn die Besprechung kurz ist, brauche ich die Unterlagen||Selbst wenn die Besprechung kurz ist, brauche ich die Unterlagen||Auch wenn das Meeting kurz ist, brauche ich die Unterlagen||Selbst wenn das Meeting kurz ist, brauche ich die Unterlagen')
  ] },

'b2-03': { level: 'B2', title: 'da, denn, nämlich, zumal, aufgrund', sub: 'Giving reasons in five different ways',
  book: { dg: 'Kausale Nebensätze (weil, da); Präpositionen mit Genitiv (wegen, aufgrund)' },
  concept: `${T(['Tool|Word order|Use', '<b>weil / da</b>|verb at the end|<b>da</b> = a reason the reader already knows; often at the start, formal', '<b>denn</b>|normal (position 0)|second clause only: …, denn es ist günstig.', '<b>nämlich</b>|after the verb|second sentence: Ich komme später. Ich habe <b>nämlich</b> einen Termin.', '<b>zumal</b>|verb at the end|an extra reason: all the more since', '<b>wegen / aufgrund</b> + Gen|noun phrase|formal, nominal style'])}
  <p class="ex">Da der Server [[ausgefallen|went down|ausfallen]] ist, können wir keine Bestellungen bearbeiten.</p>
  <p class="ex"><b>Aufgrund</b> eines technischen Problems fällt der Zug aus.</p>
  <div class="rule">Exam tip: turning <i>weil + verb</i> into <i>wegen + noun</i> is classic B2 style.<br><span class="ex">Weil es stark regnete … → <b>Wegen des starken Regens</b> …</span></div>`,
  ex: [
    mc('___ der Server ausgefallen ist, können wir heute keine Bestellungen bearbeiten.', ['Da', 'Denn', 'Nämlich'], 0, 'Verb at the end and the clause comes first → da.'),
    mc('Ich komme heute später. Ich habe ___ einen Arzttermin.', ['nämlich', 'denn', 'da'], 0, 'nämlich sits after the verb in the second sentence.'),
    mc('Wir nehmen das Angebot an, ___ es ist das günstigste.', ['denn', 'weil', 'da'], 0, 'Normal word order (verb in position 2) → denn.'),
    gap('Ich nehme ein Taxi, ___ es stark regnet. (all the more since)', 'zumal'),
    mc('___ eines technischen Problems fällt der Zug aus.', ['Aufgrund', 'Da', 'Denn'], 0, 'Genitiv noun phrase → aufgrund / wegen.'),
    gap('Wegen ___ Streiks kommen viele Kollegen zu spät. (der Streik)', 'des'),
    ord('Da die Lieferung nicht kam, mussten wir die Produktion stoppen.', 'The da-clause comes first → main verb right after the comma.'),
    wr('Nominal style: <i>Weil es stark regnete, wurde das Fest abgesagt.</i> → Wegen …', 'Wegen des starken Regens wurde das Fest abgesagt||Aufgrund des starken Regens wurde das Fest abgesagt')
  ] },

'b2-04': { level: 'B2', title: 'sodass, so … dass, folglich', sub: 'What happened as a result',
  book: { dg: 'Konsekutive Nebensätze (sodass, so … dass)' },
  concept: `${T(['Tool|Word order|Example', '<b>sodass</b>|verb at the end|Es regnete stark, <b>sodass</b> das Fest ausfiel.', '<b>so</b> + adjective <b>…, dass</b>|verb at the end|Der Vortrag war <b>so</b> lang, <b>dass</b> viele einschliefen.', '<b>folglich / deshalb / daher / infolgedessen</b>|verb right after it|Die Maschine war defekt. <b>Folglich</b> stoppten wir die Produktion.', '<b>zu</b> + adjective, <b>um … zu</b>|infinitive|Der Text ist <b>zu</b> schwer, <b>um</b> ihn schnell <b>zu</b> lesen.'])}
  <p class="ex">Die Lieferung kam zu spät, sodass wir den [[Termin verschieben|to postpone the deadline|einen Termin verschieben]] mussten.</p>
  <div class="warn"><b>zu … um zu</b> means the result does <b>not</b> happen: zu müde, um zu arbeiten = too tired to work.</div>`,
  ex: [
    mc('Es regnete stark, ___ das Fest abgesagt wurde.', ['sodass', 'folglich', 'deshalb'], 0, 'Verb at the end → sodass.'),
    mc('Der Vortrag war ___ lang, dass viele eingeschlafen sind.', ['so', 'sodass', 'zu'], 0),
    mc('Die Maschine war defekt. ___ mussten wir die Produktion stoppen.', ['Folglich', 'Sodass', 'Dass'], 0, 'Verb right after it → adverb folglich.'),
    gap('Er sprach so leise, ___ niemand ihn verstand.', 'dass'),
    mc('Der Text ist ___ schwierig, um ihn ohne Wörterbuch zu verstehen.', ['zu', 'so', 'sehr'], 0, 'zu … um zu: the result does not happen.'),
    ord('Die Lieferung kam zu spät, sodass wir den Termin verschieben mussten.', 'sodass sends the verb to the end: modal verb last.'),
    gap('Die Preise sind gestiegen. ___ kaufen weniger Kunden bei uns ein. (formal: as a result)', 'Infolgedessen/Folglich/Deshalb/Daher'),
    wr('Join with „so … dass“: <i>Ich war sehr müde. Ich bin im Zug eingeschlafen.</i>', 'Ich war so müde, dass ich im Zug eingeschlafen bin||Ich war so müde, dass ich im Zug einschlief')
  ] },

'b2-05': { level: 'B2', title: 'indem und dadurch, dass', sub: 'How? — By doing something',
  book: { dg: 'Modale Nebensätze (indem, dadurch dass)' },
  concept: `<p>To say <b>how</b> something works or <b>by what means</b>, use <b>indem</b> (verb at the end). It answers the question <i>Wie?</i></p>
  <p class="ex">Man spart Energie, <b>indem</b> man die Heizung nachts [[herunterdreht|turns down|herunterdrehen]].</p>
  <p><b>dadurch, dass</b> means the same but stresses the method. <b>dadurch</b> sits in the main clause:</p>
  <p class="ex">Wir haben die Kosten <b>dadurch</b> gesenkt, <b>dass</b> wir die Prozesse [[automatisiert|automated|automatisieren]] haben.</p>
  <p>Nominal style: <b>durch</b> + Akkusativ: <span class="ex">Durch regelmäßiges Üben wird man sicherer.</span></p>
  <div class="warn"><b>indem</b> = method (how). <b>damit</b> = goal (what for). „Ich schreibe eine Liste, <b>damit</b> ich nichts vergesse.“</div>`,
  ex: [
    mc('Man spart Energie, ___ man die Heizung nachts herunterdreht.', ['indem', 'damit', 'sodass'], 0),
    gap('Wie kann ich meine Aussprache verbessern? — ___ du jeden Tag laut liest.', 'Indem'),
    mc('Wir haben die Kosten gesenkt, ___ dass wir die Prozesse automatisiert haben.', ['dadurch', 'indem', 'damit'], 0),
    ord('Er hat Deutsch gelernt, indem er viele Podcasts gehört hat.', 'indem sends the verbs to the end: Partizip, then hat.'),
    gap('___ regelmäßiges Üben wirst du sicherer.', 'Durch'),
    mc('Die Firma gewinnt neue Kunden dadurch, ___ sie schneller liefert.', ['dass', 'indem', 'weil'], 0),
    mc('Ich schreibe eine Liste, ___ ich nichts vergesse.', ['damit', 'indem'], 0, 'This is the goal, not the method → damit.'),
    wr('Answer with „indem“: <i>Wie haben Sie den Fehler gefunden? (die Protokolle prüfen)</i>', 'Indem ich die Protokolle geprüft habe||Ich habe den Fehler gefunden, indem ich die Protokolle geprüft habe||Indem ich die Protokolle prüfte')
  ] },

'b2-06': { level: 'B2', title: 'ohne … zu, statt … zu', sub: 'Without doing it, instead of doing it',
  book: { dg: 'Infinitivkonstruktionen (ohne zu, anstatt zu); ohne dass, anstatt dass' },
  concept: `${T(['Same subject|Different subject', 'Er ging, <b>ohne</b> sich <b>zu</b> verabschieden.|Er ging, <b>ohne dass</b> ich es merkte.', '<b>Statt</b> zu warten, rief sie an.|<b>Statt dass</b> er hilft, trinkt er Kaffee.'])}
  <div class="rule">Same person in both parts → <b>zu</b> + infinitive. Different people → <b>dass</b> + verb at the end.</div>
  <p><b>anstatt</b> and <b>statt</b> mean the same. The zu goes before the infinitive; with separable verbs, it goes inside: <i>ohne an<b>zu</b>rufen</i>.</p>
  <p class="ex">Sie hat den [[Vertrag|contract|der Vertrag]] unterschrieben, ohne ihn genau zu lesen.</p>`,
  ex: [
    mc('Er ging nach Hause, ___ sich zu verabschieden.', ['ohne', 'damit', 'indem'], 0),
    gap('Sie hat das Formular unterschrieben, ohne es ___ ___. (lesen)', ['zu', 'lesen']),
    mc('Der Kollege hat den Fehler korrigiert, ohne ___ der Chef es gemerkt hat.', ['dass', 'zu', 'um'], 0, 'Different subject (der Chef) → ohne dass.'),
    mc('___ mit dem Auto zu fahren, nehme ich die S-Bahn.', ['Statt', 'Ohne', 'Damit'], 0),
    gap('Anstatt mir zu helfen, ___ er nur Kaffee. (trinken, Präteritum)', 'trank'),
    ord('Statt zu warten, rief sie direkt den Kunden an.', 'The statt-zu part comes first → verb right after the comma.'),
    gap('Er ist gegangen, ohne vorher ___. (anrufen)', 'anzurufen', 'Separable verb: zu goes between prefix and stem.'),
    wr('Join with „ohne … zu“: <i>Er hat gekündigt. Er hat nicht mit seinem Team gesprochen.</i>', 'Er hat gekündigt, ohne mit seinem Team zu sprechen||Er hat gekündigt, ohne mit seinem Team gesprochen zu haben')
  ] },

'b2-07': { level: 'B2', title: 'Konjunktiv II der Vergangenheit', sub: 'Wenn ich das gewusst hätte … — things that did not happen',
  book: { dg: 'Konjunktiv II der Vergangenheit; irreale Bedingungssätze' },
  concept: `<div class="rule"><b>hätte / wäre</b> + Partizip II. Same haben/sein choice as the Perfekt.</div>
  ${T(['Real past (Perfekt)|Unreal past (KII)', 'Ich <b>habe</b> es nicht <b>gewusst</b>.|Wenn ich es <b>gewusst hätte</b>, …', 'Er <b>ist</b> zu spät <b>gekommen</b>.|Wenn er pünktlich <b>gekommen wäre</b>, …', 'Wir <b>haben</b> den Fehler <b>gefunden</b>.|Ohne dich <b>hätten</b> wir ihn nie <b>gefunden</b>.'])}
  <p>Uses: unreal conditions, regret (<i>Hätte ich doch …!</i>), and <i>fast</i> (it almost happened: <i>Ich hätte fast den Zug verpasst.</i>).</p>
  <p class="ex">Wenn der Techniker früher gekommen wäre, wäre die Anlage nicht [[ausgefallen|failed|ausfallen]].</p>
  <div class="warn">Without wenn, the verb goes first: <i><b>Hätte</b> ich das gewusst, wäre ich nicht gekommen.</i></div>`,
  ex: [
    mc('Wenn ich früher losgefahren ___, wäre ich pünktlich gewesen.', ['wäre', 'hätte', 'würde'], 0, 'losfahren → sein.'),
    gap('Wenn du mich gefragt ___, ___ ich dir geholfen.', ['hättest', 'hätte']),
    mc('Ich ___ fast den Zug verpasst.', ['hätte', 'wäre', 'würde'], 0, 'fast + KII der Vergangenheit: it almost happened.'),
    gap('Ohne deine Hilfe ___ ich das nie ___. (schaffen)', ['hätte', 'geschafft']),
    mc('Wäre der Techniker früher gekommen, ___ die Anlage nicht ausgefallen.', ['wäre', 'hätte', 'würde'], 0, 'ausfallen → sein.'),
    ord('Wenn ich das gewusst hätte, wäre ich nicht gekommen.', 'Wenn-clause: Partizip, then hätte. Main clause starts with wäre.'),
    gap('Wir ___ gern gekommen, aber wir hatten keine Zeit. (sein)', 'wären'),
    wr('Regret: <i>Ich habe nicht genug gelernt.</i> → Hätte ich doch …', 'Hätte ich doch mehr gelernt||Hätte ich nur mehr gelernt||Hätte ich doch genug gelernt||Hätte ich nur genug gelernt')
  ] },

'b2-08': { level: 'B2', title: 'hätte … machen sollen', sub: 'What we should have done — the key phrase for problem-solving',
  book: { dg: 'Konjunktiv II der Vergangenheit mit Modalverben (doppelter Infinitiv)' },
  concept: `<p>With a modal verb, the Konjunktiv II past uses <b>hätte + infinitive + modal infinitive</b>. No Partizip for the modal:</p>
  ${T(['Meaning|German', 'should have …|Wir <b>hätten</b> früher <b>testen sollen</b>.', 'could have …|Sie <b>hätten</b> uns <b>informieren können</b>.', 'would have had to …|Man <b>hätte</b> die Kunden <b>warnen müssen</b>.'])}
  <div class="rule">In a subordinate clause, <b>hätte</b> jumps <b>in front of</b> the two infinitives: <i>…, dass wir früher <b>hätte</b>n testen sollen.</i></div>
  <p>This is exactly what you need in the exam when you discuss a problem: <span class="ex">Man hätte die [[Lieferanten|suppliers|der Lieferant, -en]] früher kontaktieren sollen.</span></p>`,
  ex: [
    mc('Du ___ mich anrufen sollen.', ['hättest', 'wärst', 'hast'], 0),
    gap('Wir hätten das Problem früher ___ ___. (erkennen, müssen)', ['erkennen', 'müssen']),
    mc('Man hätte die Kunden informieren ___.', ['müssen', 'gemusst', 'muss'], 0, 'With another infinitive the modal stays an infinitive: müssen, not gemusst.'),
    ord('Wir hätten früher mit dem Test anfangen sollen.', 'hätten in position 2, two infinitives at the end.'),
    gap('Ich weiß, dass ich mehr ___ ___ ___. (üben, sollen)', ['hätte', 'üben', 'sollen'], 'Subordinate clause: hätte comes before the two infinitives.'),
    mc('Er hätte den Termin absagen ___, aber er hat es vergessen.', ['können', 'gekonnt', 'konnte'], 0),
    wr('Reproach: <i>Du hast den Bericht nicht geschickt. (sollen)</i>', 'Du hättest den Bericht schicken sollen||Du hättest den Bericht abschicken sollen'),
    wr('Auf Deutsch: <i>We could have saved a lot of time.</i>', 'Wir hätten viel Zeit sparen können')
  ] },

'b2-09': { level: 'B2', title: 'als ob, als wenn, als', sub: 'Er tut so, als ob er alles wüsste',
  book: { dg: 'Irreale Vergleichssätze (als ob, als wenn, als)' },
  concept: `<p>An <b>unreal comparison</b>: it looks or sounds like something that is not true. The verb is in the <b>Konjunktiv II</b>.</p>
  ${T(['Form|Word order|Example', '<b>als ob / als wenn</b>|verb at the end|Er tut so, <b>als ob</b> er alles <b>wüsste</b>.', '<b>als</b>|verb right after als|Er tut so, <b>als wüsste</b> er alles.'])}
  <p>Past: <i>Sie sieht aus, <b>als hätte</b> sie nicht <b>geschlafen</b>.</i> Typical verbs: <i>so tun, aussehen, klingen, sich anfühlen, wirken</i>.</p>
  <p class="ex">Es klingt, als ob die Maschine gleich [[kaputtgehen|to break|kaputtgehen]] würde.</p>`,
  ex: [
    mc('Er tut so, als ob er alles ___.', ['wüsste', 'weiß', 'gewusst'], 0),
    mc('Sie sieht aus, als ___ sie die ganze Nacht nicht geschlafen.', ['hätte', 'ob', 'wäre'], 0, 'als + verb directly after it; schlafen → haben.'),
    gap('Du redest, als ___ du der Chef. (sein)', 'wärst'),
    mc('Es klingt, als ob die Maschine gleich kaputtgehen ___.', ['würde', 'wird', 'hat'], 0),
    ord('Er tut so, als ob er krank wäre.', 'als ob sends the verb to the end.'),
    gap('Sie spricht Deutsch, als ___ sie in Deutschland aufgewachsen ___.', ['ob/wenn', 'wäre']),
    mc('„Er tut so, als hätte er keine Zeit.“ — Where is the verb?', ['right after „als“', 'at the end'], 0),
    wr('Auf Deutsch: <i>He acts as if he hadn\'t heard anything.</i>', 'Er tut so, als ob er nichts gehört hätte||Er tut so, als hätte er nichts gehört||Er tut so, als wenn er nichts gehört hätte')
  ] },

'b2-10': { level: 'B2', title: 'Höflich im Beruf', sub: 'Requests, suggestions and advice with the Konjunktiv II',
  book: { dg: 'Konjunktiv II: höfliche Bitte, Rat, Vorschlag' },
  concept: `<p>In German workplaces, direct imperatives sound rude. The Konjunktiv II makes the same request polite:</p>
  ${T(['Purpose|Phrase', 'Request|<b>Könnten</b> Sie mir bitte … schicken? · <b>Würden</b> Sie bitte …? · <b>Wären</b> Sie so nett, … zu …?', 'Ask for time|<b>Hätten</b> Sie morgen kurz Zeit?', 'Suggestion|Ich <b>würde</b> vorschlagen, dass … · <b>Wie wäre es</b> mit …? · Wir <b>könnten</b> …', 'Advice|An Ihrer Stelle <b>würde</b> ich … · Sie <b>sollten</b> … · Es <b>wäre</b> gut, wenn …', 'Asking permission|<b>Würde</b> es Ihnen etwas ausmachen, … zu …?'])}
  <p class="ex">Wären Sie so nett, mir die [[Unterlagen|documents|die Unterlagen (Pl.)]] bis Freitag zu schicken?</p>`,
  ex: [
    mc('___ Sie so freundlich, mir die Unterlagen zu schicken?', ['Wären', 'Würden', 'Hätten'], 0),
    mc('An Ihrer Stelle ___ ich den Kunden sofort anrufen.', ['würde', 'wäre', 'hätte'], 0),
    gap('Es ___ gut, wenn wir das Meeting verschieben könnten. (sein)', 'wäre'),
    mc('Which is the most polite?', ['Könnten Sie mir bitte kurz helfen?', 'Helfen Sie mir!', 'Sie müssen mir helfen.'], 0),
    gap('Ich ___ vorschlagen, dass wir morgen weitermachen.', 'würde'),
    mc('___ es Ihnen etwas ausmachen, das Fenster zu schließen?', ['Würde', 'Wäre', 'Hätte'], 0),
    ord('Hätten Sie morgen Vormittag kurz Zeit für mich?', 'Question: verb first.'),
    wr('Make it polite: <i>Schicken Sie mir den Bericht!</i>', 'Könnten Sie mir bitte den Bericht schicken||Würden Sie mir bitte den Bericht schicken||Könnten Sie mir den Bericht bitte schicken||Würden Sie mir den Bericht bitte schicken||Könnten Sie mir den Bericht schicken||Würden Sie mir den Bericht schicken')
  ] },

'b2-11': { level: 'B2', title: 'Konjunktiv I: Formen', sub: 'Er sagt, er sei krank — reported speech in reports and news',
  book: { dg: 'Konjunktiv I; indirekte Rede' },
  concept: `<p>Reports, minutes and the news use the <b>Konjunktiv I</b> to show: <i>this is what someone said</i>, not what I claim. You mostly need the 3rd person.</p>
  ${T(['Infinitive|er / sie / es|sie (Plural)', 'sein|<b>sei</b>|<b>seien</b>', 'haben|<b>habe</b>|haben → <b>hätten</b>', 'können|<b>könne</b>|können → <b>könnten</b>', 'werden|<b>werde</b>|werden → <b>würden</b>', 'kommen|<b>komme</b>|kommen → <b>kämen</b> / würden kommen'])}
  <div class="rule">Form: stem + <b>-e</b> (er komm<b>e</b>, er hab<b>e</b>). If the Konjunktiv I looks the same as the normal present (sie haben), use the <b>Konjunktiv II</b> instead (sie hätten).</div>
  <p>Past: <b>sei / habe</b> + Partizip II. <span class="ex">Er sagt, er <b>sei</b> gestern krank <b>gewesen</b>.</span></p>
  <p class="ex">Der Techniker meint, die [[Reparatur|repair|die Reparatur]] werde zwei Tage dauern.</p>`,
  ex: [
    mc('Der Chef sagt, er ___ heute im Homeoffice.', ['sei', 'seien', 'sein'], 0),
    gap('Sie sagt, sie ___ keine Zeit. (haben)', 'habe'),
    gap('Er behauptet, er ___ das Problem allein lösen. (können)', 'könne'),
    mc('Die Kunden sagen, sie ___ zufrieden.', ['seien', 'sei', 'sein'], 0),
    mc('Die Kollegen sagen, sie ___ keine Zeit.', ['hätten', 'habe', 'hat'], 0, 'sie haben (Konj. I) = sie haben (normal present) → use Konj. II: hätten.'),
    gap('Der Techniker meint, die Reparatur ___ zwei Tage dauern. (werden)', 'werde'),
    mc('Er sagte, er ___ gestern krank gewesen.', ['sei', 'habe', 'ist'], 0, 'krank sein → past with sei + gewesen.'),
    wr('Indirekte Rede: <i>Frau Weber: „Ich komme morgen später.“</i> → Frau Weber sagt, …', 'Frau Weber sagt, sie komme morgen später||Frau Weber sagt, dass sie morgen später komme||sie komme morgen später||dass sie morgen später komme')
  ] },

'b2-12': { level: 'B2', title: 'Indirekte Rede im Bericht', sub: 'Questions, requests and the past in reported speech',
  book: { dg: 'Indirekte Rede: Fragen, Aufforderungen, Vergangenheit' },
  concept: `${T(['Direct|Reported', '„Können Sie morgen kommen?“|Er fragt, <b>ob</b> ich morgen kommen <b>könne</b>.', '„Wann beginnt das Meeting?“|Sie fragt, <b>wann</b> das Meeting <b>beginne</b>.', '„Rufen Sie mich zurück!“|Er sagt, ich <b>solle</b> ihn zurückrufen.', '„Wir haben die Ware geschickt.“|Sie sagen, sie <b>hätten</b> die Ware geschickt.', '„Mein Chef ist im Urlaub.“|Sie sagt, <b>ihr</b> Chef <b>sei</b> im Urlaub.'])}
  <div class="rule">Three steps: (1) change the pronouns to the reporter's view, (2) yes/no questions → <b>ob</b>, W-questions keep the W-word, commands → <b>sollen</b>, (3) put the verb in Konjunktiv I (or II if I looks normal).</div>
  <p>In everyday speech many Germans just use <i>dass</i> + normal present. In written reports and the exam, the Konjunktiv I shows your level.</p>`,
  ex: [
    mc('„Können Sie morgen kommen?“ → Er fragt, ___ ich morgen kommen könne.', ['ob', 'dass', 'wenn'], 0),
    mc('„Wann beginnt das Meeting?“ → Sie fragt, wann das Meeting ___.', ['beginne', 'begann', 'beginnen'], 0),
    mc('„Rufen Sie mich zurück!“ → Er sagt, ich ___ ihn zurückrufen.', ['solle', 'sei', 'habe'], 0, 'Commands are reported with sollen.'),
    gap('„Wir haben die Ware gestern geschickt.“ → Sie sagen, sie ___ die Ware gestern ___.', ['hätten', 'geschickt'], 'sie haben looks like the normal present → hätten.'),
    mc('„Ich bin gestern in Berlin gewesen.“ → Er sagt, er ___ gestern in Berlin gewesen.', ['sei', 'ist', 'war'], 0),
    gap('„Mein Chef ist im Urlaub.“ → Sie sagt, ___ Chef sei im Urlaub.', 'ihr'),
    ord('Der Kunde fragt, ob wir auch am Samstag liefern.', 'ob sends the verb to the end.'),
    wr('Report: <i>Herr Klein: „Ich habe die Rechnung noch nicht bekommen.“</i> → Herr Klein sagt, …', 'Herr Klein sagt, er habe die Rechnung noch nicht bekommen||er habe die Rechnung noch nicht bekommen||Herr Klein sagt, dass er die Rechnung noch nicht bekommen habe||dass er die Rechnung noch nicht bekommen habe')
  ] }
});

Object.assign(TESTS, {

'b1-final': { level: 'B1', kind: 'level', title: 'Großer Test: B1', sub: '24 questions across all of B1. 60% opens B2; 80% and all of B1 counts as done.',
  ex: [
    mc('Als ich ins Büro ___, war die Besprechung schon vorbei.', ['kam', 'komme', 'gekommen'], 0),
    gap('Nachdem er den Vertrag ___ ___, rief er den Kunden an. (unterschreiben)', ['unterschrieben', 'hatte'], 'Plusquamperfekt in the nachdem-clause.'),
    mc('Ich interessiere mich sehr ___ erneuerbare Energien.', ['für', 'an', 'über'], 0),
    mc('___ wartest du? — Auf den Techniker.', ['Worauf', 'Wofür', 'Woran'], 0),
    mc('Wenn ich mehr Zeit ___, würde ich öfter Sport machen.', ['hätte', 'habe', 'hatte'], 0),
    gap('___ Sie mir bitte helfen? (können, höflich)', 'Könnten'),
    mc('Die Anlage ___ jedes Jahr gewartet.', ['wird', 'ist', 'hat'], 0, 'Vorgangspassiv: werden + Partizip II.'),
    gap('Der Bericht ___ gestern ___. (schreiben, Passiv, Präteritum)', ['wurde', 'geschrieben']),
    mc('Ich ___ mein Fahrrad morgen reparieren.', ['lasse', 'lässt', 'lassen'], 0),
    mc('Das ist das Büro ___ Chefs.', ['des', 'dem', 'den'], 0),
    mc('Kennst du schon den neuen ___?', ['Kollegen', 'Kollege', 'Kollegens'], 0, 'n-Deklination: den Kollegen.'),
    ord('Können Sie mir sagen, wann der Zug ankommt?', 'Indirect question: verb at the end.'),
    mc('Ich weiß nicht, ___ er heute kommt.', ['ob', 'wenn', 'als'], 0),
    gap('Es ist wichtig, pünktlich ___ ___. (kommen)', ['zu', 'kommen']),
    mc('Der Kollege, ___ ich gestern geholfen habe, ist neu.', ['dem', 'den', 'der'], 0, 'helfen + Dativ → dem.'),
    mc('Das ist die Firma, ___ ich mich beworben habe.', ['bei der', 'bei dem', 'in die'], 0),
    mc('___ ich ein Kind war, wohnte ich in Chennai.', ['Als', 'Wenn', 'Wann'], 0, 'One time in the past → als.'),
    mc('Ich lerne jeden Tag, ___ ich die Prüfung bestehe.', ['damit', 'um', 'zu'], 0),
    mc('Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', ['um', 'damit', 'für'], 0),
    mc('Je mehr man übt, ___ sicherer wird man.', ['desto', 'als', 'so'], 0),
    gap('Bei der Hitze trinken alle gern kalt___ Wasser.', 'es', 'No article, neuter Akkusativ → -es.'),
    mc('Das ___ Problem wurde schnell gelöst.', ['gemeldete', 'meldende', 'gemeldet'], 0, 'Partizip II as adjective: the problem that was reported.'),
    mc('Sowohl der Chef ___ die Kollegen waren zufrieden.', ['als auch', 'noch', 'oder'], 0),
    wr('Wish in Konjunktiv II: <i>Ich habe keine Zeit.</i>', 'Wenn ich doch Zeit hätte||Wenn ich nur Zeit hätte||Hätte ich doch Zeit||Hätte ich nur Zeit||Ich wünschte, ich hätte Zeit', 'Wunsch: wenn … doch/nur + KII, or verb first.')
  ] },

'b2-u1': { level: 'B2', kind: 'unit', title: 'Kurztest: Sätze verbinden B2', sub: 'obwohl, auch wenn, da, sodass, indem, ohne … zu',
  ex: [
    mc('___ die Heizung neu ist, funktioniert sie nicht richtig.', ['Obwohl', 'Trotzdem', 'Deshalb'], 0),
    mc('Die Heizung ist neu. ___ funktioniert sie nicht richtig.', ['Trotzdem', 'Obwohl', 'Indem'], 0),
    gap('Das Hotel war ___ schön, ___ das Essen war schlecht.', ['zwar', 'aber']),
    mc('In Hamburg regnet es oft. In München ___ scheint öfter die Sonne.', ['dagegen', 'obwohl', 'sodass'], 0),
    mc('___ des Streiks fielen viele Züge aus.', ['Wegen', 'Da', 'Denn'], 0),
    mc('Ich muss los. Mein Zug fährt ___ in zehn Minuten.', ['nämlich', 'denn', 'da'], 0),
    mc('Er hat so viel gearbeitet, ___ er krank wurde.', ['dass', 'sodass', 'damit'], 0, 'so … dass.'),
    mc('Die Lieferung kam zu spät, ___ wir die Produktion stoppen mussten.', ['sodass', 'folglich', 'deshalb'], 0),
    mc('Sie hat ihr Deutsch verbessert, ___ sie jeden Tag Nachrichten gehört hat.', ['indem', 'damit', 'ohne'], 0),
    gap('Er ist gegangen, ohne ein Wort ___ ___. (sagen)', ['zu', 'sagen']),
    mc('___ mich anzurufen, hat er mir eine E-Mail geschrieben.', ['Statt', 'Ohne', 'Damit'], 0),
    wr('Nominal style: <i>Weil die Nachfrage hoch ist, steigen die Preise.</i> → Wegen …', 'Wegen der hohen Nachfrage steigen die Preise||Aufgrund der hohen Nachfrage steigen die Preise')
  ] },

'b2-u2': { level: 'B2', kind: 'unit', title: 'Kurztest: Konjunktiv B2', sub: 'KII der Vergangenheit, hätte … sollen, als ob, höfliche Bitten, indirekte Rede',
  ex: [
    mc('Wenn ich den Fehler früher bemerkt ___, hätte ich ihn korrigiert.', ['hätte', 'wäre', 'würde'], 0),
    mc('Wenn der Bus pünktlich gekommen ___, wäre ich nicht zu spät gewesen.', ['wäre', 'hätte', 'würde'], 0),
    gap('Wir hätten den Kunden früher ___ ___. (informieren, sollen)', ['informieren', 'sollen']),
    mc('Im Nachhinein ist klar, dass wir mehr Personal ___ einstellen müssen.', ['hätten', 'wären', 'würden'], 0, 'Subordinate clause: hätten before the two infinitives.'),
    mc('Er tut so, als ob er krank ___.', ['wäre', 'ist', 'sei gewesen'], 0),
    gap('Sie sieht aus, als ___ sie im Urlaub gewesen.', 'wäre'),
    mc('___ Sie mir bitte sagen, wo der Besprechungsraum ist?', ['Könnten', 'Hätten', 'Wären'], 0),
    mc('An Ihrer Stelle ___ ich das Angebot annehmen.', ['würde', 'hätte', 'wäre'], 0),
    mc('Der Kunde sagt, die Ware ___ beschädigt.', ['sei', 'seien', 'sein'], 0),
    mc('„Kommen Sie bitte um neun!“ → Sie sagt, ich ___ um neun kommen.', ['solle', 'sei', 'werde'], 0),
    gap('„Haben Sie die Rechnung bekommen?“ → Er fragt, ___ ich die Rechnung bekommen habe.', 'ob'),
    wr('Reproach: <i>Ihr habt das Problem nicht gemeldet. (sollen)</i>', 'Ihr hättet das Problem melden sollen')
  ] },

/* listening practice for the B2 days — read aloud by the browser */
'b2-hoer1': { level: 'B2', kind: 'listen', title: 'Hören: Nachrichten auf der Mailbox', sub: 'Three short voicemails from work. You hear each one twice.',
  ex: [
    aud('Nachricht 1', [['Frau Brandt', 'Guten Morgen, hier ist Petra Brandt aus der Personalabteilung. Es geht um Ihre Schulung nächste Woche. Der Termin am Dienstag fällt leider aus, weil der Trainer krank ist. Wir haben einen neuen Termin gefunden: Donnerstag, neun Uhr, im Raum 204. Bitte bestätigen Sie mir kurz per E-Mail, ob das bei Ihnen passt. Danke!']]),
    mc('Warum fällt die Schulung am Dienstag aus?', ['Der Trainer ist krank.', 'Der Raum ist besetzt.', 'Es gibt zu wenige Teilnehmer.'], 0),
    mc('Was soll der Mitarbeiter tun?', ['Per E-Mail bestätigen, ob Donnerstag passt.', 'Frau Brandt zurückrufen.', 'Einen neuen Termin vorschlagen.'], 0),
    aud('Nachricht 2', [['Herr Yilmaz', 'Hallo, Yilmaz hier von der Firma Elektro-Huber. Sie hatten bei uns zwanzig Kabeltrommeln bestellt. Leider können wir im Moment nur zwölf liefern, die restlichen acht kommen erst Ende des Monats. Wenn Sie die zwölf trotzdem schon morgen haben möchten, rufen Sie mich bitte bis heute um sechzehn Uhr an. Meine Nummer ist null acht neun, vier fünf sechs, sieben null.']]),
    mc('Wie viele Kabeltrommeln kann die Firma sofort liefern?', ['zwölf', 'acht', 'zwanzig'], 0),
    mc('Bis wann soll man Herrn Yilmaz anrufen?', ['heute bis 16 Uhr', 'morgen früh', 'Ende des Monats'], 0),
    aud('Nachricht 3', [['Jonas', 'Hey, hier ist Jonas. Kurze Info zum Teammeeting morgen: Wir treffen uns nicht im Besprechungsraum, sondern online, weil im Gebäude die Heizung repariert wird. Den Link schicke ich heute Abend. Und bring bitte die Zahlen vom letzten Quartal mit, die brauchen wir für die Präsentation.']]),
    mc('Wo findet das Meeting statt?', ['online', 'im Besprechungsraum', 'in der Kantine'], 0),
    mc('Was soll man mitbringen?', ['die Zahlen vom letzten Quartal', 'den Link zum Meeting', 'die Präsentation'], 0)
  ] },

'b2-hoer2': { level: 'B2', kind: 'listen', title: 'Hören: Gespräch über ein Problem im Projekt', sub: 'Two colleagues talk about a delay. You hear it twice. Richtig oder falsch?',
  ex: [
    aud('Im Büro', [
      ['Sara', 'Tobias, hast du kurz Zeit? Wir haben ein Problem mit dem Projekt in Augsburg.'],
      ['Tobias', 'Klar. Was ist los?'],
      ['Sara', 'Der Lieferant hat gerade angerufen. Die Wechselrichter kommen erst in drei Wochen, nicht nächste Woche.'],
      ['Tobias', 'Drei Wochen? Dann schaffen wir die Inbetriebnahme Ende Januar nicht.'],
      ['Sara', 'Genau. Ehrlich gesagt hätten wir das früher merken können. Die Lieferzeiten waren schon im Herbst lang.'],
      ['Tobias', 'Stimmt. Was machen wir jetzt? Sollen wir einen anderen Lieferanten fragen?'],
      ['Sara', 'Das habe ich schon versucht. Der andere ist zwar schneller, aber zwanzig Prozent teurer.'],
      ['Tobias', 'Hm. Ich würde vorschlagen, dass wir zuerst mit dem Kunden sprechen. Vielleicht ist ihm der Termin wichtiger als der Preis.'],
      ['Sara', 'Gute Idee. Rufst du ihn an? Du kennst ihn besser.'],
      ['Tobias', 'Ja, mache ich. Und du schreibst bitte eine kurze Zusammenfassung für die Chefin, okay?']
    ]),
    mc('Die Wechselrichter kommen nächste Woche.', ['richtig', 'falsch'], 1),
    mc('Ohne die Lieferung ist die Inbetriebnahme Ende Januar nicht möglich.', ['richtig', 'falsch'], 0),
    mc('Sara meint, man hätte das Problem früher erkennen können.', ['richtig', 'falsch'], 0),
    mc('Der andere Lieferant ist schneller und billiger.', ['richtig', 'falsch'], 1),
    mc('Tobias ruft den Kunden an.', ['richtig', 'falsch'], 0),
    mc('Sara soll die Chefin anrufen.', ['richtig', 'falsch'], 1)
  ] },

'b2-hoer3': { level: 'B2', kind: 'listen', title: 'Hören: Ein Kunde ruft an', sub: 'A customer call. You hear it twice. Then report what he said.',
  ex: [
    aud('Am Telefon', [
      ['Kundenservice', 'Solartechnik Bauer, Sie sprechen mit Frau Kaya. Was kann ich für Sie tun?'],
      ['Herr Lang', 'Guten Tag, Lang ist mein Name. Ich habe vor zwei Monaten eine Photovoltaikanlage bei Ihnen gekauft. Seit Montag zeigt die App keine Daten mehr an.'],
      ['Kundenservice', 'Das tut mir leid. Haben Sie den Router schon neu gestartet?'],
      ['Herr Lang', 'Ja, zweimal. Das hat nichts geändert. Die Anlage produziert offenbar Strom, aber ich kann nichts kontrollieren.'],
      ['Kundenservice', 'Verstehe. Dann schicken wir Ihnen einen Techniker. Wann wären Sie zu Hause?'],
      ['Herr Lang', 'Am besten am Freitagnachmittag. Vormittags arbeite ich.'],
      ['Kundenservice', 'Freitag ab vierzehn Uhr ist möglich. Der Besuch ist kostenlos, weil die Anlage noch Garantie hat.'],
      ['Herr Lang', 'Sehr gut. Und bitte rufen Sie mich vorher kurz an.']
    ]),
    mc('Was ist das Problem?', ['Die App zeigt keine Daten mehr.', 'Die Anlage produziert keinen Strom.', 'Der Router ist kaputt.'], 0),
    mc('Wann kommt der Techniker?', ['Freitag ab 14 Uhr', 'Freitagvormittag', 'Montag'], 0),
    mc('Warum ist der Besuch kostenlos?', ['Die Anlage hat noch Garantie.', 'Herr Lang ist ein neuer Kunde.', 'Der Fehler liegt beim Router.'], 0),
    mc('Herr Lang sagt, er ___ den Router schon zweimal neu gestartet.', ['habe', 'sei', 'hätten'], 0),
    mc('Er bittet, man ___ ihn vorher kurz anrufen.', ['solle', 'sei', 'habe'], 0),
    wr('Report in indirect speech: <i>Herr Lang: „Vormittags arbeite ich.“</i> → Herr Lang sagt, …', 'Herr Lang sagt, er arbeite vormittags||er arbeite vormittags||Herr Lang sagt, dass er vormittags arbeite||dass er vormittags arbeite||Herr Lang sagt, vormittags arbeite er||vormittags arbeite er')
  ] }
});
