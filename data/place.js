/* Einstufungstest — placement test, A1 to B2. Each question is tagged with its level. */
(function () {
  const P = (lv, q) => Object.assign(q, { lv: lv });
  TESTS['place'] = { level: 'A1', kind: 'place', title: 'Einstufungstest', sub: '28 Fragen von A1 bis B2, etwa 20 Minuten. Rate nicht wild — lass eine Frage lieber leer, wenn du die Antwort nicht weißt. So passt das Ergebnis besser.',
    ex: [
      P('A1', mc('Wie ___ du? — Ich heiße Ana.', ['heißt', 'heißen', 'heiße'], 0)),
      P('A1', mc('Ich komme ___ Indien.', ['aus', 'von', 'in'], 0)),
      P('A1', mc('Wir ___ heute keine Zeit.', ['haben', 'hat', 'habt'], 0)),
      P('A1', mc('Das ist ___ Tisch.', ['ein', 'eine', 'einen'], 0)),
      P('A1', mc('Ich trinke gern ___ Kaffee.', ['einen', 'ein', 'eine'], 0, 'der Kaffee → Akkusativ: einen.')),
      P('A1', mc('Am Wochenende ___ ich lange.', ['schlafe', 'schläfst', 'schlaft'], 0)),
      P('A2', mc('Gestern ___ ich ins Kino gegangen.', ['bin', 'habe', 'war'], 0, 'gehen → Perfekt mit sein.')),
      P('A2', mc('Ich gebe ___ Kollegin das Buch.', ['der', 'die', 'den'], 0, 'geben + Dativ: der Kollegin.')),
      P('A2', mc('Ich kann nicht kommen, ___ ich krank bin.', ['weil', 'denn', 'deshalb'], 0, 'Verb at the end → weil.')),
      P('A2', mc('Das Hemd ist schön, aber die Hose gefällt mir ___.', ['besser', 'gut', 'am besten'], 0)),
      P('A2', mc('Wir treffen uns ___ dem Bahnhof.', ['vor', 'zu', 'nach'], 0)),
      P('A2', gap('Ich interessiere ___ für Musik.', 'mich')),
      P('A2', mc('Kannst du mir sagen, wo ___?', ['der Bahnhof ist', 'ist der Bahnhof', 'der Bahnhof'], 0, 'Indirect question: verb at the end.')),
      P('B1', mc('Wenn ich reich ___, würde ich um die Welt reisen.', ['wäre', 'bin', 'war'], 0)),
      P('B1', mc('Das Haus ___ 1990 gebaut.', ['wurde', 'ist', 'hatte'], 0, 'Passiv Präteritum: wurde + Partizip II.')),
      P('B1', mc('Ich freue mich schon ___ den Urlaub nächste Woche.', ['auf', 'über', 'für'], 0, 'Something in the future → sich freuen auf.')),
      P('B1', mc('Nachdem er gegessen ___, ging er spazieren.', ['hatte', 'hat', 'war'], 0, 'nachdem + Plusquamperfekt.')),
      P('B1', gap('Ich habe vergessen, dich ___. (anrufen)', 'anzurufen')),
      P('B1', gap('___ mehr du übst, ___ besser wirst du.', ['Je', 'desto/umso'])),
      P('B1', mc('Das ist die Kollegin, mit ___ ich das Projekt mache.', ['der', 'die', 'dem'], 0, 'mit + Dativ, feminine → der.')),
      P('B2', mc('___ er sich beeilt hatte, verpasste er den Zug.', ['Obwohl', 'Weil', 'Damit'], 0)),
      P('B2', mc('Er hätte früher kommen ___.', ['sollen', 'gesollt', 'soll'], 0, 'Double infinitive: hätte … kommen sollen.')),
      P('B2', mc('Die Sprecherin sagte, das Unternehmen ___ keine Stellen ab.', ['baue', 'gebaut', 'abbaue'], 0, 'Reported speech: Konjunktiv I.')),
      P('B2', mc('Er tut so, als ___ er alles verstanden.', ['hätte', 'ob', 'wäre'], 0)),
      P('B2', mc('Die ___ Lösung überzeugte alle.', ['vorgeschlagene', 'vorschlagende', 'vorgeschlagen'], 0, 'Partizip II as adjective: the solution that was proposed.')),
      P('B2', mc('Wir müssen auch diese Möglichkeit ___ Betracht ziehen.', ['in', 'zu', 'auf'], 0, 'Fixed phrase: in Betracht ziehen.')),
      P('B2', mc('___ der hohen Kosten wurde das Projekt gestoppt.', ['Aufgrund', 'Obwohl', 'Da'], 0)),
      P('B2', mc('Man spart Zeit, ___ man Routineaufgaben automatisiert.', ['indem', 'damit', 'ohne'], 0))
    ] };
})();
