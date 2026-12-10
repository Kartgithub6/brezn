/* Content helpers. All lesson text and exercises in this app are original;
   book references only point to where the same topic is in the companion books. */
window.LESSONS = window.LESSONS || {};
window.TESTS = window.TESTS || {};

/* Table: first string is the header row, cells split by "|". */
window.T = function (rows) {
  var h = rows[0], b = rows.slice(1);
  return '<div class="tbl"><table><thead><tr>' + h.split('|').map(function (c) { return '<th>' + c + '</th>'; }).join('') +
    '</tr></thead><tbody>' + b.map(function (r) { return '<tr>' + r.split('|').map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
    '</tbody></table></div>';
};

/* Exercise constructors
   mc(question, options, correctIndex, explanation)
   gap(question with ___ per gap, answers (one per gap, "a/b" = alternatives), explanation, hint)
   ord(correct sentence; "_" joins words into one tile, explanation, [other correct sentences])
   wr(task, "answer||other answer", explanation, hint) */
window.mc = function (q, o, a, e) { return { t: 'mc', q: q, o: o, a: a, e: e }; };
window.gap = function (q, a, e, h) { return { t: 'gap', q: q, a: Array.isArray(a) ? a : [a], e: e, h: h }; };
window.ord = function (s, e, alts) { return { t: 'order', s: s, e: e, alts: alts || [] }; };
window.wr = function (q, a, e, h) { return { t: 'write', q: q, a: a.split('||'), e: e, h: h }; };
/* txt(title, body): a reading passage shown inside a test, not scored */
window.txt = function (title, body) { return { t: 'text', title: title, body: body }; };
/* aud(title, [[speaker, line], …], plays, note): a listening passage read aloud by the browser; transcript after grading */
window.aud = function (title, lines, plays, note) { return { t: 'text', title: title, audio: lines, plays: plays || 2, body: note || '' }; };
