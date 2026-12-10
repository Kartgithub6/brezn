window.COURSE = {
  planIntro: 'Brezn Deutsch: grammar follows the chapter order of “Grammatik aktiv A1–B1” (Cornelsen); B2 topics follow “Die Gelbe” (Hueber). Every day mixes grammar, vocabulary for work and engineering, writing and listening. A1 and A2 move fast because they are review — if you already know a level, take its big test and skip it.',
  levels: [
    { id: 'A1', name: 'Semmel', icon: '🍞', title: 'Grundlagen', blurb: 'Days 1–4 · verbs, questions, articles, cases, first past tense', final: 'a1-final',
      units: [
        { title: 'Verben 1', lessons: ['a1-01', 'a1-02', 'a1-03', 'a1-04', 'a1-05', 'a1-06'], test: 'a1-u1' },
        { title: 'Sätze, Fragen, Nomen', lessons: ['a1-07', 'a1-08', 'a1-09', 'a1-10', 'a1-11'], test: 'a1-u2' },
        { title: 'Akkusativ, Dativ, Pronomen', lessons: ['a1-12', 'a1-13', 'a1-14', 'a1-15', 'a1-16'], test: 'a1-u3' },
        { title: 'Vergangenheit und Präpositionen', lessons: ['a1-17', 'a1-18', 'a1-19', 'a1-20', 'a1-21', 'a1-22'], test: 'a1-u4' }
      ] },
    { id: 'A2', name: 'Brezn', icon: '🥨', title: 'Alltag und Beruf', blurb: 'Days 5–10 · Perfekt with sein, prepositions, adjective endings, subordinate clauses', final: 'a2-final',
      units: [
        { title: 'Satz und Objekte', lessons: ['a2-01', 'a2-02', 'a2-03', 'a2-04'], test: 'a2-u5' },
        { title: 'Verben 2', lessons: ['a2-05', 'a2-06', 'a2-07', 'a2-08', 'a2-09'], test: 'a2-u6' },
        { title: 'Präpositionen: wo, wohin, woher', lessons: ['a2-10', 'a2-11', 'a2-12', 'a2-13', 'a2-14'], test: 'a2-u7' },
        { title: 'Adjektive 1', lessons: ['a2-15', 'a2-16', 'a2-17'], test: 'a2-u8' },
        { title: 'Sätze verbinden und Wörter bauen', lessons: ['a2-18', 'a2-19', 'a2-20', 'a2-21', 'a2-22'], test: 'a2-u9' }
      ] },
    { id: 'B1', name: 'Obatzda', icon: '🧀', title: 'Selbstständig sprechen', blurb: 'From day 11 · the grammar that separates A2 from real fluency', final: 'b1-final',
      units: [
        { title: 'Verben 3 — Teil 1', lessons: ['b1-01', 'b1-02', 'b1-03', 'b1-04', 'b1-05'], test: 'b1-u1' },
        { title: 'Konjunktiv II und Passiv', lessons: ['b1-06', 'b1-07', 'b1-08', 'b1-09'], test: 'b1-u2' },
        { title: 'werden, lassen, Verben, Genitiv', lessons: ['b1-10', 'b1-11', 'b1-12', 'b1-13', 'b1-14'], test: 'b1-u3' }
      ] },
    { id: 'B2', name: 'Maß', icon: '🍺', title: 'Beruf und Prüfung', blurb: 'From day 33 · B2 grammar from Die Gelbe, aimed at the Deutsch-Test für den Beruf B2. Opens when you pass the big B1 test with 60%.', final: 'b2-final',
      units: [
        { title: 'Sätze verbinden B2', lessons: ['b2-01', 'b2-02', 'b2-03', 'b2-04', 'b2-05', 'b2-06'], test: 'b2-u1' },
        { title: 'Konjunktiv B2', lessons: ['b2-07', 'b2-08', 'b2-09', 'b2-10', 'b2-11', 'b2-12'], test: 'b2-u2' },
        { title: 'Passiv und Nominalstil', lessons: ['b2-13', 'b2-14', 'b2-15', 'b2-16', 'b2-17', 'b2-18', 'b2-19', 'b2-20'], test: 'b2-u3' }
      ] }
  ],
  days: [
    { n: 1, level: 'A1', title: 'Verben im Präsens', goal: 'All present-tense verbs: regular, irregular, modal, separable, imperative.',
      items: ['L:a1-01', 'L:a1-02', 'L:a1-03', 'L:a1-04', 'L:a1-05', 'L:a1-06', 'T:a1-u1', 'V:v01', 'P:sc01', 'W:1', 'H:1'],
      write: { p: 'Stell dich vor: Wer bist du, woher kommst du, wo wohnst du, was machst du beruflich? Schreib auch, was du heute noch machen musst.', check: ['ein Modalverb (muss, kann, möchte …)', 'ein trennbares Verb (anrufen, einkaufen …)', 'das Verb immer auf Position 2'] } },
    { n: 2, level: 'A1', title: 'Fragen, Satzbau, Nomen', goal: 'Questions, verb in position 2, plurals, articles and negation.',
      items: ['L:a1-07', 'L:a1-08', 'L:a1-09', 'L:a1-10', 'L:a1-11', 'T:a1-u2', 'V:v02', 'P:sc02', 'W:2', 'H:2'],
      write: { p: 'Beschreib deinen Weg zur Arbeit und deinen Arbeitsplatz. Stell am Ende zwei Fragen an einen neuen Kollegen.', check: ['zwei W-Fragen', 'ein Satz mit „nicht“ und einer mit „kein“', 'ein Satz, der mit einer Zeit beginnt: „Um 8 Uhr …“'] } },
    { n: 3, level: 'A1', title: 'Akkusativ und Dativ', goal: 'Cases, possessives, this/which and pronouns.',
      items: ['L:a1-12', 'L:a1-13', 'L:a1-14', 'L:a1-15', 'L:a1-16', 'T:a1-u3', 'V:v03', 'P:sc03', 'W:3', 'H:3'],
      write: { p: 'Was brauchst du für deine Arbeit? Beschreib deine Werkzeuge, deinen Laptop und die Menschen, mit denen du jeden Tag sprichst.', check: ['Akkusativ: einen, den, keinen', 'mit + Dativ', 'ein Pronomen: ihn, ihm, mir, dich'] } },
    { n: 4, level: 'A1', title: 'Vergangenheit und Präpositionen', goal: 'war/hatte, Perfekt with haben, time and Dativ prepositions.',
      items: ['L:a1-17', 'L:a1-18', 'L:a1-19', 'L:a1-20', 'L:a1-21', 'L:a1-22', 'T:a1-u4', 'V:v04', 'P:sc04', 'W:4', 'H:4'],
      write: { p: 'Was hast du gestern gemacht? Erzähl von morgens bis abends.', check: ['vier Sätze im Perfekt mit haben', 'war oder hatte', 'am, um, nach'] } },
    { n: 5, level: 'A2', title: 'A1-Test und Objekte', goal: 'Close A1 with the big test, then sentence brackets and Dativ/Akkusativ verbs.',
      items: ['T:a1-final', 'L:a2-01', 'L:a2-02', 'L:a2-03', 'L:a2-04', 'T:a2-u5', 'V:v05', 'P:sc05', 'W:5', 'H:5'],
      write: { p: 'Schreib eine kurze E-Mail an eine Kollegin: Du schickst ihr Messdaten und bittest sie um Hilfe.', check: ['ein Verb mit Dativ (helfen, danken, antworten)', 'ein Verb mit Dativ und Akkusativ (schicken, geben, zeigen)', 'Satzklammer: Ich kann dir morgen … schicken.'] } },
    { n: 6, level: 'A2', title: 'Perfekt mit sein, reflexive Verben', goal: 'The haben/sein choice, participles, modal past, reflexive verbs.',
      items: ['L:a2-05', 'L:a2-06', 'L:a2-07', 'L:a2-08', 'L:a2-09', 'T:a2-u6', 'V:v06', 'P:sc06', 'W:6', 'H:6'],
      write: { p: 'Dein letztes Wochenende: Wohin bist du gegangen oder gefahren, was hast du gemacht?', check: ['drei Verben mit sein (gefahren, gegangen, aufgestanden)', 'ein reflexives Verb (sich treffen, sich ausruhen)', 'musste oder konnte'] } },
    { n: 7, level: 'A2', title: 'Wo? Wohin? Woher?', goal: 'Akkusativ prepositions, two-way prepositions, going to / being at / coming from.',
      items: ['L:a2-10', 'L:a2-11', 'L:a2-12', 'L:a2-13', 'L:a2-14', 'T:a2-u7', 'V:v07', 'P:sc07', 'W:7', 'H:7'],
      write: { p: 'Beschreib dein Büro oder dein Zimmer: Wo steht was? Dann räumst du um: Wohin stellst, legst und hängst du die Dinge?', check: ['wo + Dativ', 'wohin + Akkusativ', 'zu, nach, in, bei'] } },
    { n: 8, level: 'A2', title: 'Adjektive', goal: 'Adjective endings after der and ein, comparisons.',
      items: ['L:a2-15', 'L:a2-16', 'L:a2-17', 'T:a2-u8', 'V:v08', 'P:sc08', 'W:8', 'H:8'],
      write: { p: 'Vergleich zwei Städte, in denen du gelebt hast, oder zwei Jobs.', check: ['Komparativ + als', 'so … wie', 'drei Adjektive mit Endung (ein großes Büro, mit dem neuen Laptop)'] } },
    { n: 9, level: 'A2', title: 'Sätze verbinden', goal: 'deshalb/trotzdem, weil/wenn/dass, compound words and particles.',
      items: ['L:a2-18', 'L:a2-19', 'L:a2-20', 'L:a2-21', 'L:a2-22', 'T:a2-u9', 'V:v09', 'P:sc09', 'W:9', 'H:9'],
      write: { p: 'Warum lernst du Deutsch? Schreib über deine Ziele für die nächsten drei Monate.', check: ['weil (Verb am Ende)', 'dass', 'deshalb (Verb auf Position 2)'] } },
    { n: 10, level: 'A2', title: 'Großer Test A2', goal: 'Close A2. Review your weakest unit before the test.',
      items: ['T:a2-final', 'V:v10', 'P:sc10', 'W:10', 'H:10'],
      write: { p: 'Schreib eine E-Mail an eine Firma: Du interessierst dich für eine Stelle und bittest um ein Gespräch.', check: ['Sie-Form (Ihnen, Ihr)', 'weil oder dass', 'ein Satz im Perfekt über deine Erfahrung'] } },
    { n: 11, level: 'B1', title: 'Präteritum und Plusquamperfekt', goal: 'Telling stories in writing; what happened before what.',
      items: ['L:b1-01', 'L:b1-02', 'L:b1-03', 'V:v11', 'P:sc11', 'W:11', 'H:11'],
      write: { p: 'Ein Problem bei der Arbeit oder im Studium: Was ist passiert, und wie habt ihr es gelöst? Erzähl im Präteritum.', check: ['fünf Verben im Präteritum (kam, ging, sagte, musste …)', 'ein Satz mit nachdem + Plusquamperfekt', 'ein Reflexivpronomen im Dativ (ich wasche mir …)'] } },
    { n: 12, level: 'B1', title: 'Verben mit Präpositionen', goal: 'The verb + preposition pairs, and darauf/worauf.',
      items: ['L:b1-04', 'L:b1-05', 'T:b1-u1', 'V:v12', 'P:sc12', 'W:12', 'H:12'],
      write: { p: 'Worauf freust du dich, worüber ärgerst du dich, woran denkst du oft?', check: ['sich freuen auf / über', 'sich ärgern über', 'darauf, darüber, woran'] } },
    { n: 13, level: 'B1', title: 'Konjunktiv II: Formen', goal: 'würde, hätte, wäre, könnte — wishes and polite requests.',
      items: ['L:b1-06', 'V:v23', 'P:sc23', 'W:13', 'H:13'],
      write: { min: 60, p: 'Beschreib deine Traumwohnung oder dein Traumhaus: Wo wäre es, wie sähe es aus, was hätte es? (ca. 60 Wörter)', check: ['drei Formen mit hätte / wäre / könnte', 'zwei Sätze mit würde + Infinitiv', 'ein Grund mit weil'] } },
    { n: 14, level: 'B1', title: 'Konjunktiv II: Wünsche, Bedingungen, Rat', goal: 'If I had …, I would …; giving advice.',
      items: ['L:b1-07', 'V:v24', 'P:sc24', 'W:14', 'H:14'],
      write: { min: 80, situation: 'Eine Freundin schreibt dir: Sie ist neu in München, fühlt sich oft müde und hat keine Freunde hier.', p: 'Antworte ihr mit Tipps (ca. 80 Wörter).', check: ['Anrede und Gruß (Liebe …, Viele Grüße)', 'zwei Ratschläge mit du solltest / an deiner Stelle würde ich', 'ein Satz mit wenn … würde', 'ein Vorschlag für ein Treffen'] } },
    { n: 15, level: 'B1', title: 'Passiv im Präsens', goal: 'Describing how things are made and done.',
      items: ['L:b1-08', 'V:v25', 'P:sc25', 'W:15', 'H:15'],
      write: { min: 80, p: 'Erklär einen Ablauf aus deinem Alltag oder Beruf im Passiv, zum Beispiel: Wie wird in deinem Heimatland Tee oder Kaffee gemacht? Wie wird eine Bestellung bearbeitet? (ca. 80 Wörter)', check: ['fünf Sätze im Passiv (wird / werden + Partizip)', 'zuerst, dann, danach, zum Schluss', 'einmal von + Dativ'] } },
    { n: 16, level: 'B1', title: 'Passiv: Vergangenheit und Modalverben', goal: 'History, inventions and rules in the passive.',
      items: ['L:b1-09', 'T:b1-u2', 'V:v26', 'P:sc26', 'W:16'],
      write: { min: 80, p: 'Stell eine Stadt oder ein Gebäude aus deinem Heimatland vor: Wann wurde es gebaut, was wurde später verändert, was muss heute gemacht werden? (ca. 80 Wörter)', check: ['drei Sätze im Passiv Präteritum (wurde … gebaut)', 'ein Satz mit Modalverb + Passiv (muss … werden)', 'damals und heute'] } },
    { n: 17, level: 'B1', title: 'Futur I und werden', goal: 'Plans, promises, predictions — and the four jobs of werden.',
      items: ['L:b1-10', 'V:v27', 'P:sc27', 'W:17', 'H:17'],
      write: { min: 80, p: 'Wie sieht dein Leben in fünf Jahren aus? Beruf, Wohnort, Sprache, Freizeit. (ca. 80 Wörter)', check: ['drei Sätze im Futur I (ich werde …)', 'einmal wahrscheinlich oder vielleicht', 'ein Satz mit werden als Vollverb (Ich werde … Ingenieur / Es wird …)'] } },
    { n: 18, level: 'B1', title: 'lassen; trennbar oder untrennbar', goal: 'Having things done, and prefixes that split — or don\'t.',
      items: ['L:b1-11', 'L:b1-12', 'V:v28', 'P:sc28', 'W:18', 'H:18'],
      write: { min: 80, situation: 'Du ziehst um. Vieles musst du nicht selbst machen.', p: 'Schreib einer Freundin, was du alles machen lässt und was du selbst machst (ca. 80 Wörter).', check: ['drei Sätze mit lassen', 'zwei trennbare Verben (einpacken, abholen, aufbauen …)', 'ein untrennbares Verb im Perfekt (bestellt, verkauft …)'] } },
    { n: 19, level: 'B1', title: 'stellen/stehen, legen/liegen, setzen/sitzen, hängen', goal: 'Where things are, and where you put them.',
      items: ['L:b1-13', 'V:v29', 'P:sc29', 'W:19', 'H:19'],
      write: { min: 80, p: 'Beschreib dein Zimmer oder deinen Arbeitsplatz: Was steht, liegt und hängt wo? Und was möchtest du umstellen? (ca. 80 Wörter)', check: ['stehen, liegen, hängen mit Dativ', 'stellen, legen, hängen mit Akkusativ', 'neben, zwischen, über, an'] } },
    { n: 20, level: 'B1', title: 'Genitiv und n-Deklination', goal: 'Whose is it? And the nouns that add -n.',
      items: ['L:b1-14', 'T:b1-u3', 'V:v30', 'P:sc30', 'W:20'],
      write: { min: 80, situation: 'Dein Zug ist ausgefallen und du bist zu spät zu einem wichtigen Termin gekommen.', p: 'Schreib eine kurze E-Mail an die Bahn und bitte um Erstattung (ca. 80 Wörter).', check: ['Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen', 'wegen + Genitiv', 'ein Teil des Fahrpreises', 'eine klare Bitte'] } },
    { n: 33, level: 'B2', title: 'obwohl, trotzdem, auch wenn', goal: 'Contrast like a B2 speaker, and talk about your job as in DTB Sprechen Teil 1.',
      items: ['L:b2-01', 'L:b2-02', 'V:v13', 'P:sc13', 'W:33', 'H:33'],
      write: { min: 100, situation: 'Sie sind nächste Woche auf einer Schulung. Ihre Kollegin Frau Becker vertritt Sie.', p: 'Schreiben Sie ihr eine E-Mail (ca. 100 Wörter): Was ist zu tun, was ist dringend, wen kann sie fragen?', check: ['halbformelle Anrede und Gruß (Liebe Frau Becker, … Viele Grüße)', 'ein Satz mit obwohl oder trotzdem', 'ein Satz mit auch wenn', 'eine höfliche Bitte (Könnten Sie …?)'] } },
    { n: 34, level: 'B2', title: 'da, zumal, sodass', goal: 'Reasons and results in five ways; small talk as in DTB Sprechen Teil 2; voicemails.',
      items: ['L:b2-03', 'L:b2-04', 'T:b2-hoer1', 'V:v14', 'P:sc14', 'W:34'],
      write: { min: 120, situation: 'In einem Forum diskutieren Leute: „Homeoffice — Fluch oder Segen?“', p: 'Schreiben Sie Ihre Meinung (ca. 120 Wörter).', check: ['zwei Gründe mit da, denn oder nämlich', 'eine Folge mit sodass oder so … dass', 'ein Gegenargument mit zwar … aber', 'ein Schluss: Meiner Meinung nach …'] } },
    { n: 35, level: 'B2', title: 'indem, ohne … zu, statt … zu', goal: 'Saying how, without and instead; a complaint on the phone and in writing.',
      items: ['L:b2-05', 'L:b2-06', 'T:b2-u1', 'V:v15', 'P:sc15', 'W:35', 'H:35'],
      write: { min: 150, situation: 'Sie haben für Ihre Firma 20 Sensoren bestellt. Fünf kamen beschädigt an, und der Lieferant hat Ihre erste E-Mail nicht beantwortet.', p: 'Schreiben Sie eine formelle Beschwerde (ca. 150 Wörter).', check: ['Betreff, formelle Anrede und Gruß', 'das Problem genau: Bestellnummer, Datum, Menge', 'eine klare Forderung mit Frist', 'ohne … zu oder statt … zu, und eine Bitte im Konjunktiv II'] } },
    { n: 36, level: 'B2', title: 'Konjunktiv II der Vergangenheit', goal: 'What should have happened — the key to DTB Sprechen Teil 3; a colleague conversation.',
      items: ['L:b2-07', 'L:b2-08', 'T:b2-hoer2', 'V:v16', 'P:sc16', 'W:36'],
      write: { min: 120, p: 'Denken Sie an ein Projekt oder eine Situation, die nicht gut gelaufen ist. Was ist passiert, und was hätte man anders machen sollen? (ca. 120 Wörter)', check: ['zwei Sätze mit hätte … sollen / können', 'ein Satz mit wenn … hätte / wäre', 'ein Vorschlag für die Zukunft'] } },
    { n: 37, level: 'B2', title: 'als ob und höfliche Bitten', goal: 'Unreal comparisons and polite workplace language; raising a conflict.',
      items: ['L:b2-09', 'L:b2-10', 'V:v17', 'P:sc17', 'W:37', 'H:37'],
      write: { min: 100, situation: 'Ein Kunde fragt per E-Mail, ob Sie seinen Auftrag eine Woche früher fertigstellen können. Das ist nicht möglich.', p: 'Antworten Sie höflich und machen Sie einen Gegenvorschlag (ca. 100 Wörter).', check: ['Dank für die Anfrage', 'eine freundliche Absage (leider …)', 'ein Gegenvorschlag im Konjunktiv II', 'formeller Gruß'] } },
    { n: 38, level: 'B2', title: 'Konjunktiv I: indirekte Rede', goal: 'Reporting what others said — in minutes, emails and to your boss.',
      items: ['L:b2-11', 'L:b2-12', 'T:b2-u2', 'T:b2-hoer3', 'V:v18', 'P:sc18', 'W:38'],
      write: { min: 100, p: 'Schreiben Sie für Ihre Chefin ein kurzes Protokoll über das Telefonat mit Herrn Lang (Hören, Tag 38). Verwenden Sie die indirekte Rede. (ca. 100 Wörter)', check: ['wer, wann, worum es ging', 'drei Sätze im Konjunktiv I (er sagt, er habe …)', 'nächste Schritte: wer macht was bis wann'] } },
    { n: 39, level: 'B2', title: 'Passiv mit Modalverben, Passiversatz', goal: 'Rules and instructions as they are written at work; explaining a process.',
      items: ['L:b2-13', 'L:b2-14', 'V:v19', 'P:sc19', 'W:39', 'H:39'],
      write: { min: 120, situation: 'Ab nächster Woche arbeitet eine neue Kollegin an der Kaffeemaschine im Büro — oder an einer Maschine aus deinem Beruf.', p: 'Schreiben Sie eine kurze Arbeitsanweisung (ca. 120 Wörter): Was muss gemacht werden, was darf nicht gemacht werden?', check: ['mindestens drei Sätze im Passiv mit Modalverb (muss … werden)', 'einmal sich lassen oder sein + zu', 'eine klare Reihenfolge: zuerst, danach, zum Schluss'] } },
    { n: 40, level: 'B2', title: 'Zustandspassiv; Passiv im Perfekt', goal: 'Process or result? A safety briefing to listen to and one to give.',
      items: ['L:b2-15', 'L:b2-16', 'T:b2-hoer4', 'V:v20', 'P:sc20', 'W:40'],
      write: { min: 120, situation: 'In Ihrer Abteilung ist gestern die Klimaanlage ausgefallen. Inzwischen ist sie repariert.', p: 'Schreiben Sie einen kurzen Bericht an Ihre Chefin (ca. 120 Wörter): Was ist passiert, was ist gemacht worden, was ist jetzt der Stand?', check: ['zwei Sätze im Perfekt Passiv (ist … worden)', 'ein Satz im Zustandspassiv (ist repariert)', 'von oder durch für den Verursacher', 'ein Vorschlag, wie man das in Zukunft vermeidet'] } },
    { n: 41, level: 'B2', title: 'Partizipialattribute', goal: 'Reading and building long noun phrases; presenting a chart.',
      items: ['L:b2-17', 'L:b2-18', 'V:v21', 'P:sc21', 'W:41', 'H:41'],
      write: { min: 120, situation: 'Eine Grafik zeigt: Der Anteil erneuerbarer Energien am Strom in Ihrem Heimatland ist in zehn Jahren von 10 auf 25 Prozent gestiegen.', p: 'Beschreiben Sie die Entwicklung und sagen Sie Ihre Meinung (ca. 120 Wörter).', check: ['Die Grafik zeigt … / Der Anteil ist von … auf … gestiegen', 'zwei Partizipialattribute (die steigenden Kosten …)', 'ein Vergleich mit Deutschland', 'Ihre Meinung mit Begründung'] } },
    { n: 42, level: 'B2', title: 'Nominalstil', goal: 'Writing like a formal letter, and understanding official language.',
      items: ['L:b2-19', 'L:b2-20', 'T:b2-u3', 'V:v22', 'P:sc22', 'W:42'],
      write: { min: 150, situation: 'Sie möchten eine Weiterbildung „Projektmanagement“ machen und bitten Ihren Arbeitgeber, die Kosten zu übernehmen.', p: 'Schreiben Sie einen formellen Antrag an die Personalabteilung (ca. 150 Wörter).', check: ['Betreff, formelle Anrede und Gruß', 'zwei Ausdrücke im Nominalstil (zur Verbesserung …, nach Abschluss …)', 'warum die Weiterbildung auch der Firma hilft', 'eine höfliche Bitte um Rückmeldung bis zu einem Datum'] } }
  ],
  roadmap: [
    { n: 21, level: 'B1', title: 'Adjektive als Nomen' }, { n: 22, level: 'B1', title: 'Indirekte Fragen mit ob und W-Wort' },
    { n: 23, level: 'B1', title: 'Infinitiv mit und ohne zu' }, { n: 24, level: 'B1', title: 'Relativsätze 1' },
    { n: 25, level: 'B1', title: 'Relativsätze 2: mit Präposition, wo, was' }, { n: 26, level: 'B1', title: 'wenn, als, während, bevor, nachdem, seit' },
    { n: 27, level: 'B1', title: 'um … zu und damit' }, { n: 28, level: 'B1', title: 'Doppelkonnektoren und je … desto' },
    { n: 29, level: 'B1', title: 'Präpositionen mit Genitiv; Zeit 2' }, { n: 30, level: 'B1', title: 'Adjektive ohne Artikel; Superlativ' },
    { n: 31, level: 'B1', title: 'Partizip I und II als Adjektiv' }, { n: 32, level: 'B1', title: 'Wiederholung B1' },
    { n: 43, level: 'B2', title: 'Funktionsverbgefüge' }, { n: 44, level: 'B2', title: 'Vermutungen: Modalverben und Futur' },
    { n: 45, level: 'B2', title: 'Relativsätze mit wessen, wer, was' }, { n: 46, level: 'B2', title: 'Präpositionen mit Genitiv' },
    { n: 47, level: 'B2', title: 'Nomen und Adjektive mit Präpositionen' }, { n: 48, level: 'B2', title: 'Großer Test B2' },
    { n: 49, level: 'B2', title: 'Prüfungstraining: E-Mail und Beschwerde' }, { n: 50, level: 'B2', title: 'Prüfungstraining: Forumsbeitrag' },
    { n: 51, level: 'B2', title: 'Prüfungstraining: Präsentation' }, { n: 52, level: 'B2', title: 'Prüfungstraining: Diskussion' }
  ],
  examLinks: [
    { t: 'Goethe-Zertifikat B1: kostenloses Prüfungstraining', u: 'https://www.goethe.de/de/spr/prf/ueb/pb1.html' },
    { t: 'telc: Übungstests zum Download', u: 'https://www.telc.net/lehrmaterialien/downloadbereich/' },
    { t: 'telc Deutsch-Test für den Beruf B1: Übungstest (PDF)', u: 'https://shop.telc.net/media/catalog/product/file//1/0/10000053_20220706_5014-b00-010102_web.pdf' },
    { t: 'telc Deutsch-Test für den Beruf B2: Übungstest (PDF)', u: 'https://shop.telc.net/media/catalog/product/file//1/0/1011431_20220708_5015-b00-010102_web.pdf' }
  ],
  listen: {
    text: 'Listen to 15 minutes of German. Pick something slightly above your level.',
    steps: ['Listen once without text. What is it about?', 'Listen again with the transcript. Mark five new words.', 'Shadow one minute: pause after each sentence and repeat it aloud.', 'Put the useful words into your Wörterbuch.'],
    links: [
      { t: 'DW: Nachrichten, langsam gesprochen', u: 'https://learngerman.dw.com/en/learn-german-with-the-news/s-68307440' },
      { t: 'DW: Nicos Weg (A1–B1)', u: 'https://learngerman.dw.com/en/learn-german/s-9528' },
      { t: 'VHS-Lernportal', u: 'https://www.vhs-lernportal.de' }
    ]
  },
  about: `<p><b>Every day</b> has short grammar lessons, a word list, a spoken role-play, a writing task and optional listening. A day is done when all required tasks are done, each with at least <b>60%</b> — the same pass mark as telc and Goethe. Below 60%, repeat your mistakes and try again.</p>
  <p><b>The four levels</b> are a Bavarian Brotzeit: 🍞 <b>Semmel</b> (A1), 🥨 <b>Brezn</b> (A2), 🧀 <b>Obatzda</b> (B1) and 🍺 <b>Maß</b> (B2). The next level opens when you pass the big test of the one before with 60%.</p>
  <ul><li><b>Lessons:</b> read the rule, write it in your own words under “Meine Notizen”, do the exercises and press <i>Abgeben</i>. You get your score, every correction with an explanation, and you can repeat just the mistakes.</li>
  <li><b>Karten:</b> every word list goes into your flashcards. Like Anki, each card returns just before you would forget it — rate it <i>Nochmal, Schwer, Gut</i> or <i>Leicht</i>. Ten minutes a day is enough.</li>
  <li><b>Sprechen:</b> your partner speaks, you answer out loud (Chrome or Edge, allow the microphone) or type. The app checks the key phrases and plays a model answer.</li>
  <li><b>Tests:</b> a short test after each unit, a big test after each level. 60% opens the next level; 80% and the whole level counts as done, so you can skip what you already know. Under <i>Prüfung</i> you practise in telc/Goethe format.</li>
  <li><b>Books:</b> each lesson names the matching chapter in <i>Grammatik aktiv</i> and <i>Die Gelbe</i>. Do one or two exercises there too.</li>
  <li><b>Yellow words:</b> tap to hear and see the meaning, and add them to your Wörterbuch.</li></ul>
  <p class="small muted">Typing umlauts: a small ä ö ü ß keyboard appears whenever a text field is active.</p>`,
  credits: `<p>All explanations, examples and exercises in this app were written for it. It contains no text or exercises from the books below; it only points to the matching chapters, so you can practise there with your own copy.</p>
  <ul><li><b>Grammatik aktiv A1–B1</b>, Cornelsen — chapter order for A1 to B1.</li>
  <li><b>Lehr- und Übungsbuch der deutschen Grammatik – aktuell</b> (“Die Gelbe”), Dreyer/Schmitt, Hueber — B2 topics and extra practice.</li>
  <li><b>telc</b> and <b>Goethe-Institut</b> — exam formats; their free model tests are linked under Prüfung.</li>
  <li><b>DW Learn German</b> (Deutsche Welle) — Nicos Weg and slowly spoken news, for listening.</li>
  <li><b>VHS-Lernportal</b> (Deutscher Volkshochschul-Verband) — free courses A1 to B1.</li></ul>`
};
