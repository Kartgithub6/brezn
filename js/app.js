{
'use strict';
const C = window.COURSE, L = window.LESSONS, TS = window.TESTS, V = window.VOCAB, SC = window.SCENES || {}, EX = window.EXAMS || [];
const CFG = window.BREZN_CONFIG || {};
const $app = document.getElementById('app');
const PASS = 60, OUT = 80, SPEAK_PASS = 60, NEW_PER_DAY = 20;
const inClaude = !!(window.claude && typeof window.claude.use === 'function');

/* ---------- helpers ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const now = () => Date.now();
const dayNum = (t) => { const d = new Date(t || Date.now()); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
const words = s => (String(s || '').trim().match(/\S+/g) || []).length;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* [[shown|meaning]] or [[shown|meaning|dictionary form]] → highlighted word */
const hl = html => String(html || '').replace(/\[\[([^\]|]+)\|([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, shown, en, dict) =>
  `<mark class="w" tabindex="0" role="button" data-de="${esc(dict || shown)}" data-en="${esc(en)}">${shown}</mark>`);
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2000); }
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }

/* ---------- state ---------- */
const blank = () => ({ v: 2, scores: {}, flags: {}, notes: {}, writing: {}, words: {}, srs: {}, act: {}, mist: {}, trk: {} });
/* every exercise knows where it comes from, so mistakes can be collected across lessons and tests */
const SRC = new Map();
for (const [id, o] of Object.entries(L).concat(Object.entries(TS))) (o.ex || []).forEach((q, i) => { if (q.t !== 'text') SRC.set(q, id + '#' + i); });
function trackMist(k, ok) {
  st.mist = st.mist || {};
  const m = st.mist[k], live = m && !m.del;
  if (!ok) st.mist[k] = { n: (live ? m.n : 0) + 1, ok: 0, t: now(), first: (live && m.first) || now() };
  else if (live) { const c = (m.ok || 0) + 1; st.mist[k] = Object.assign({}, m, { ok: c, t: now() }, c >= 2 ? { del: true, fixed: now() } : {}); }
}
const liveMist = () => Object.entries(st.mist || {}).filter(([k, m]) => !m.del && srcQ(k));
const fixedMist = () => Object.values(st.mist || {}).filter(m => m.del).length;
function srcQ(k) { const [id, i] = k.split('#'); const o = L[id] || TS[id]; return o && o.ex && o.ex[+i] ? { id, i: +i, o, q: o.ex[+i] } : null; }
const MERGE_KEYS = ['scores', 'flags', 'notes', 'writing', 'words', 'srs', 'act', 'mist', 'trk'];
const Sync = { sb: null, user: null, name: '', isAdmin: false, err: '', timer: null, busy: false, again: false, ready: false, recovery: false };
const Cloud = { ref: null, timer: null, busy: false, again: false };
const localKey = () => Sync.user ? 'brezn-u-' + Sync.user.id : 'brezn-guest';
function readLocal(key) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
let st = blank();
(function boot() {
  let g = readLocal('brezn-guest');
  if (!g) { const old = readLocal('deutsch-taeglich-v1'); if (old) g = old; }
  if (g) st = Object.assign(blank(), g);
})();
function merge(r) {
  if (!r || typeof r !== 'object') return;
  for (const k of MERGE_KEYS) {
    const a = st[k] || (st[k] = {}), b = r[k] || {};
    for (const id in b) {
      const x = a[id], y = b[id];
      if (y == null) continue;
      if (x == null) { a[id] = y; continue; }
      if (k === 'scores') a[id] = { best: Math.max(x.best || 0, y.best || 0), last: ((y.t || 0) > (x.t || 0) ? y : x).last, t: Math.max(x.t || 0, y.t || 0) };
      else if (k === 'act') a[id] = (x || 0) + 0 >= (y || 0) ? x : y;
      else if ((y.t || 0) > (x.t || 0)) a[id] = y;
    }
  }
}
const hasData = s => s && MERGE_KEYS.some(k => s[k] && Object.keys(s[k]).length);
function persist() { try { localStorage.setItem(localKey(), JSON.stringify(st)); } catch (e) { } }
function save() {
  st.act[dayNum()] = (st.act[dayNum()] || 0) + 1;
  try { checkMilestones(); } catch (e) { }
  persist();
  if (Sync.user) { clearTimeout(Sync.timer); Sync.timer = setTimeout(sbPush, 1500); }
  if (Cloud.ref) { clearTimeout(Cloud.timer); Cloud.timer = setTimeout(cloudPush, 1500); }
  updateDue();
}

/* ---------- Supabase login & sync (GitHub site) ---------- */
async function sbInit() {
  if (inClaude || !CFG.supabaseUrl || !CFG.supabaseKey) return;
  try {
    if (!window.supabase) await loadScript('vendor/supabase.js');
    Sync.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    Sync.sb.auth.onAuthStateChange((ev, session) => {
      if (ev === 'PASSWORD_RECOVERY') { Sync.recovery = true; location.hash = '#reset'; route(); }
      if (ev === 'SIGNED_OUT') { Sync.user = null; Sync.isAdmin = false; st = Object.assign(blank(), readLocal('brezn-guest') || {}); route(); }
    });
    const { data } = await Sync.sb.auth.getSession();
    Sync.ready = true;
    if (data && data.session) await onLogin(data.session.user, false); else route();
  } catch (e) { Sync.ready = false; }
}
async function onLogin(user, fresh) {
  const guest = st;
  Sync.user = user;
  st = Object.assign(blank(), readLocal(localKey()) || {});
  let firstTime = false;
  try {
    const { data, error } = await Sync.sb.from('progress').select('state, display_name').eq('user_id', user.id).maybeSingle();
    if (!error) {
      if (data && data.state) merge(data.state); else firstTime = true;
      Sync.name = (data && data.display_name) || (user.user_metadata && user.user_metadata.name) || user.email.split('@')[0];
    }
  } catch (e) { }
  if ((fresh || firstTime) && hasData(guest)) { merge(guest); try { localStorage.removeItem('brezn-guest'); } catch (e) { } if (fresh) toast('Dein bisheriger Fortschritt ist jetzt in deinem Konto.'); }
  persist();
  await sbPush();
  await checkAdmin();
  route();
}
async function checkAdmin() {
  if (!Sync.sb || !Sync.user) return false;
  const was = Sync.isAdmin;
  try {
    const a = await Sync.sb.from('admins').select('user_id').eq('user_id', Sync.user.id).maybeSingle();
    Sync.isAdmin = !!(a && a.data);
    if (a && a.error) Sync.err = 'Admin-Prüfung: ' + a.error.message;
  } catch (e) { }
  return was !== Sync.isAdmin;
}
async function sbPush() {
  if (!Sync.user || !Sync.sb) return;
  if (Sync.busy) { Sync.again = true; return; }
  Sync.busy = true;
  try {
    const { error } = await Sync.sb.from('progress').upsert({ user_id: Sync.user.id, email: Sync.user.email, display_name: Sync.name, state: st, updated_at: new Date().toISOString() });
    Sync.err = error ? 'Speichern auf dem Server: ' + error.message : '';
  } catch (e) { Sync.err = 'Speichern auf dem Server: ' + e.message; }
  Sync.busy = false;
  if (Sync.again) { Sync.again = false; sbPush(); }
}

/* ---------- Claude artifact sync (claude.ai link) ---------- */
async function cloudPush() {
  if (!Cloud.ref) return;
  if (Cloud.busy) { Cloud.again = true; return; }
  Cloud.busy = true;
  try { await Cloud.ref.set({ state: JSON.stringify(st), t: now() }); } catch (e) { }
  Cloud.busy = false;
  if (Cloud.again) { Cloud.again = false; cloudPush(); }
}
async function cloudInit(tries) {
  try {
    if (!inClaude) return;
    const db = await window.claude.use('db'); if (!db) return;
    const user = await window.claude.use('user'); if (!user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.collection('data/users/' + id).doc('progress');
    const snap = await ref.get();
    if (snap.metadata && snap.metadata.fromCache) { if ((tries || 0) < 3) setTimeout(() => cloudInit((tries || 0) + 1), 5000); return; }
    if (snap.exists) { const d = snap.data(); if (d && d.state) { merge(JSON.parse(d.state)); persist(); route(); } }
    Cloud.ref = ref; cloudPush();
  } catch (e) { }
}

/* ---------- course logic ---------- */
const DAYS = C.days;
const itemDay = {};
DAYS.forEach(d => d.items.forEach(it => { itemDay[it] = d.n; }));
const levelOf = id => (L[id] && L[id].level) || (TS[id] && TS[id].level) || '';
const best = id => (st.scores[id] && st.scores[id].best) || 0;
const has = id => !!st.scores[id];
const outLevel = lv => !!(st.flags['out:' + lv] && st.flags['out:' + lv].v);
function itemDone(it) {
  const [k, id] = it.split(':');
  if (k === 'L') return best(id) >= PASS || outLevel(levelOf(id));
  if (k === 'T') return best(id) >= PASS || (TS[id] && TS[id].kind === 'unit' && outLevel(TS[id].level));
  if (k === 'V') return best('v:' + id) >= PASS;
  if (k === 'W') return words(st.writing[id] && st.writing[id].text) >= wMin(id);
  if (k === 'P') return best('p:' + id) >= SPEAK_PASS;
  if (k === 'H') return !!(st.flags['h:' + id] && st.flags['h:' + id].v);
  return false;
}
const wMin = id => { const d = DAYS.find(x => x.n === +id); return (d && d.write && d.write.min) || 30; };
const required = d => d.items.filter(it => !it.startsWith('H:') && !(outLevel(d.level) && /^[VWP]:/.test(it)));
const dayDone = d => required(d).every(itemDone);
const dayPct = d => { const r = required(d); return r.length ? Math.round(100 * r.filter(itemDone).length / r.length) : 0; };
const RANK = { A1: 1, A2: 2, B1: 3, B2: 4 };
const placed = lv => { const p = st.flags.place && st.flags.place.v; return !!(p && RANK[p] >= RANK[lv]); };
const levelPassed = lv => { if (placed(lv)) return true; const l = C.levels.find(x => x.id === lv); return !!(l && l.final && TS[l.final] && (best(l.final) >= PASS || outLevel(lv))); };
const currentDay = () => DAYS.find(d => !dayDone(d) && !levelPassed(d.level) && !gateFor(d)) || DAYS.find(d => !dayDone(d) && !gateFor(d)) || DAYS[DAYS.length - 1];
function streak() {
  let n = 0, d = dayNum();
  if (!st.act[d]) d -= 1;
  while (st.act[d]) { n++; d--; }
  return n;
}
function avgScore() {
  const ids = Object.keys(st.scores).filter(k => L[k] || TS[k]);
  return ids.length ? Math.round(ids.reduce((s, k) => s + best(k), 0) / ids.length) : 0;
}
function itemInfo(it) {
  const [k, id] = it.split(':');
  if (k === 'L') { const l = L[id]; return { href: '#lesson-' + id, t: l.title, s: 'Grammatik · ' + l.level + ' · ' + l.ex.length + ' Übungen', ic: 'G' }; }
  if (k === 'T') { const t = TS[id]; const n = t.ex.filter(q => q.t !== 'text').length; if (t.kind === 'listen') return { href: '#test-' + id, t: t.title, s: 'Hören · ' + n + ' Fragen · Ton an', ic: 'H' }; return { href: '#test-' + id, t: t.title, s: (t.kind === 'level' ? 'Großer Test · ' : 'Kurztest · ') + n + ' Fragen', ic: 'T' }; }
  if (k === 'V') { const v = V[id]; return { href: '#vocab-' + id, t: 'Wortschatz: ' + v.title, s: v.words.length + ' Wörter · Liste, Karten, Quiz', ic: 'W' }; }
  if (k === 'P') { const s = SC[id]; return { href: '#speak-' + id, t: 'Sprechen: ' + s.title, s: s.place + ' · ' + s.turns.length + ' Antworten', ic: 'S' }; }
  if (k === 'W') return { href: '#write-' + id, t: 'Schreiben', s: 'Mindestens ' + wMin(id) + ' Wörter', ic: 'Sch' };
  if (k === 'H') return { href: '#listen-' + id, t: 'Hören (optional)', s: '15 Minuten, langsam gesprochen', ic: 'H' };
  return { href: '#home', t: it, s: '', ic: '?' };
}
function itemScore(it) {
  const [k, id] = it.split(':');
  const key = k === 'V' ? 'v:' + id : k === 'P' ? 'p:' + id : id;
  if ((k === 'L' || k === 'T' || k === 'V' || k === 'P') && has(key)) { const b = best(key); return `<span class="sc${b < (k === 'P' ? SPEAK_PASS : PASS) ? ' low' : ''}">${b}%</span>`; }
  if (k === 'W') { const n = words(st.writing[id] && st.writing[id].text); return n ? `<span class="sc${n < wMin(id) ? ' low' : ''}">${n} W.</span>` : ''; }
  return '';
}
function nextAfter(it) {
  const d = DAYS.find(x => x.n === itemDay[it]); if (!d) return null;
  const i = d.items.indexOf(it);
  const rest = d.items.slice(i + 1).concat(d.items.slice(0, i)).filter(x => !itemDone(x) && x !== it);
  if (rest.length) return rest[0];
  const nd = DAYS.find(x => x.n === d.n + 1);
  return nd ? 'DAY:' + nd.n : null;
}
function nextButton(it) {
  const n = nextAfter(it);
  if (!n) return '<a class="btn ghost" href="#home">Zur Übersicht</a>';
  if (n.startsWith('DAY:')) return `<a class="btn" href="#day-${n.slice(4)}">Weiter zu Tag ${n.slice(4)}</a>`;
  const inf = itemInfo(n);
  return `<a class="btn" href="${inf.href}">Weiter: ${esc(inf.t)}</a>`;
}
function crumbs(it, extra) {
  const n = itemDay[it];
  return `<div class="crumbs"><a href="#home">Heute</a>${n ? ` · <a href="#day-${n}">Tag ${n}</a>` : ''}${extra ? ' · ' + extra : ''}</div>`;
}
const LV = Object.fromEntries(C.levels.map(l => [l.id, l]));
const lvName = lv => LV[lv] ? `${LV[lv].icon} ${LV[lv].name}` : lv;
const lvBadge = lv => `<span class="lv lv-${lv}" title="Niveau ${lv}">${LV[lv] ? `<span aria-hidden="true">${LV[lv].icon}</span> ${LV[lv].name} <small>${lv}</small>` : lv}</span>`;
/* a level opens once the big test of the level before is passed (or that level was tested out) */
function gateFor(d) {
  const i = C.levels.findIndex(l => l.id === d.level); if (i < 1) return null;
  const prev = C.levels[i - 1];
  if (!prev.final || !TS[prev.final] || d.items.includes('T:' + prev.final)) return null;
  if (best(prev.final) >= PASS || outLevel(prev.id) || placed(prev.id)) return null;
  const at = DAYS.find(x => x.items.includes('T:' + prev.final));
  if (at && d.n < at.n) return null;
  return prev;
}
function vLocked(d, prev) {
  return `<div class="crumbs"><a href="#home">Heute</a> · <a href="#plan">Plan</a></div><section class="page locked">
    <div class="spread"><h1>🔒 Tag ${d.n}</h1>${lvBadge(d.level)}</div><h2>${esc(d.title || '')}</h2>
    <p>Dieser Tag öffnet sich, wenn du den <b>großen Test ${lvName(prev.id)} (${prev.id})</b> mit mindestens ${PASS}% bestanden hast.</p>
    <p class="row"><a class="btn red" href="#test-${prev.final}">Zum Test ${esc(prev.id)}</a><a class="btn ghost" href="#home">Zurück</a></p></section>`;
}
/* ---------- Einstufungstest ---------- */
function placeResult(idx) {
  const per = {};
  idx.forEach(i => { const lv = qsLv(i); if (!lv) return; per[lv] = per[lv] || { n: 0, r: 0 }; per[lv].n++; if (placeMarks[i] && placeMarks[i].ok) per[lv].r++; });
  let got = '';
  for (const lv of ['A1', 'A2', 'B1', 'B2']) { const p = per[lv]; if (!p || p.r / p.n < 0.6) break; got = lv; }
  const prev = st.flags.place && st.flags.place.v;
  const keep = prev && (!got || RANK[prev] > RANK[got]) ? prev : got;
  if (keep) st.flags.place = { v: keep, t: now() };
  save();
  const nextLv = C.levels[C.levels.findIndex(l => l.id === got) + 1];
  const start = currentDay();
  const rows = ['A1', 'A2', 'B1', 'B2'].map(lv => { const p = per[lv] || { n: 0, r: 0 }, pc = p.n ? Math.round(100 * p.r / p.n) : 0; return `<tr><td>${lvBadge(lv)}</td><td>${p.r}/${p.n}</td><td><b>${pc}%</b> ${pc >= 60 ? '✓' : ''}</td></tr>`; }).join('');
  return `<div class="page score cheer pass" style="margin-top:18px"><div>
    <h3>${got ? `Dein Niveau: ${lvName(got)} (${got}) geschafft` : 'Am besten startest du bei Tag 1'}</h3>
    <table class="ptbl"><thead><tr><th>Level</th><th>Richtig</th><th>ab 60% ✓</th></tr></thead><tbody>${rows}</tbody></table>
    <p>${got ? (nextLv ? `Du startest mit <b>${lvName(nextLv.id)} (${nextLv.id})</b>. Alle Level darunter bleiben offen — du kannst jederzeit zurück und wiederholen.` : 'Du hast alle Level geschafft — jetzt Prüfungstraining!') : 'Kein Problem: Die ersten Tage gehen schnell, wenn du schon etwas kannst.'}${prev && keep === prev && prev !== got ? ` <span class="small muted">(Dein früheres Ergebnis ${prev} bleibt gespeichert.)</span>` : ''}</p>
    <div class="row"><a class="btn" href="#day-${start.n}">Los geht's: Tag ${start.n}</a><a class="btn ghost" href="#home">Zur Übersicht</a></div></div></div>`;
}
let placeMarks = [], placeQs = [];
const qsLv = i => placeQs[i] && placeQs[i].lv;

/* ---------- exam timer ---------- */
var timerH = null;
function startTimerUi(t) {
  clearInterval(timerH); timerH = null;
  const box = $app.querySelector('[data-timer]'); if (!box) return;
  const clock = box.querySelector('[data-clock]'), go = box.querySelector('[data-timer-go]');
  go.onclick = () => {
    const end = Date.now() + (+box.dataset.timer) * 60000; go.hidden = true; box.classList.add('on');
    const tick = () => {
      const left = Math.max(0, end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      clock.textContent = `${m}:${String(s).padStart(2, '0')}`;
      if (left <= 5 * 60000) box.classList.add('warn');
      if (!left) { clearInterval(timerH); timerH = null; box.classList.add('over'); clock.textContent = 'Zeit ist um!'; toast('⏱ Die Zeit ist um — gib jetzt ab.'); }
    };
    tick(); timerH = setInterval(tick, 1000);
  };
}
function mocksHtml() {
  const ms = Object.entries(TS).filter(([, t]) => t.kind === 'mock');
  if (!ms.length) return '';
  return `<section class="page"><h2 style="margin-top:0">Probeprüfungen</h2><p class="muted small">Jeden Sonntag eine: alle Lese-, Sprachbaustein- und Hörteile am Stück, mit Timer. So trainierst du Tempo und Ausdauer.</p><ul class="items">${ms.map(([id, t]) => `<li><a class="item k-T${best(id) >= PASS ? ' done' : ''}" href="#test-${id}"><span class="ic">${best(id) >= PASS ? '✓' : 'P'}</span><span><span class="t">${esc(t.title)}</span><br><span class="s">${t.ex.filter(q => q.t !== 'text').length} Aufgaben · ca. ${t.time} Min.${st.scores[id] ? ' · zuletzt ' + st.scores[id].last + '%, beste ' + st.scores[id].best + '%' : ''}</span></span></a></li>`).join('')}</ul></section>`;
}
function sundayHtml() {
  if (new Date().getDay() !== 0) return '';
  const lv = levelPassed('B1') || currentDay().level === 'B2' ? 'B2' : levelPassed('A2') || currentDay().level === 'B1' ? 'B1' : '';
  const id = lv && 'mock-' + lv.toLowerCase() + '-1'; if (!id || !TS[id]) return '';
  const doneToday = st.scores[id] && dayNum() === dayNum(st.scores[id].t);
  return doneToday ? '' : `<a class="mile-strip sunday" href="#test-${id}"><span aria-hidden="true">📝</span><b>Sonntag ist Probeprüfungstag: ${esc(TS[id].title)} (${TS[id].time} Min.)</b><span aria-hidden="true">›</span></a>`;
}

/* ---------- explanation language ---------- */
function lang() { return (st.flags.lang && st.flags.lang.v) || 'en'; }
document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (!b) return; st.flags.lang = { v: b.dataset.lang, t: now() }; save(); const y = scrollY; route(); scrollTo(0, y); });

/* ---------- Fehlertrainer ---------- */
function vFehler() {
  const live = liveMist();
  const tabs = `<div class="seg" role="tablist" style="margin-bottom:14px"><button type="button" role="tab" data-ctab="review" aria-selected="false">Wiederholen</button><button type="button" role="tab" data-ctab="words" aria-selected="false">Mein Wörterbuch</button><button type="button" role="tab" data-ctab="fehler" aria-selected="true">Fehler (${live.length})</button></div>`;
  const head = `<div class="crumbs"><a href="#home">Heute</a> · Fehlertrainer</div>${tabs}<section class="page"><div class="spread"><h1 style="margin:0">Fehlertrainer</h1><span class="badge">${live.length} offen · ${fixedMist()} geschafft</span></div>
    <p class="muted">Jede falsche Antwort aus Lektionen und Tests landet hier. Hast du sie <b>zweimal richtig</b>, verschwindet sie. Kurz und oft ist besser als lang und selten.</p>`;
  if (!live.length) return head + `<p class="notice">${fixedMist() ? '🎉 Keine offenen Fehler. Stark!' : 'Noch keine Fehler gesammelt. Mach eine Lektion — falsche Antworten kommen automatisch hierher.'}</p><p class="row"><a class="btn" href="#home">Zur heutigen Aufgabe</a></p></section>`;
  return head + `<div data-ex></div></section>`;
}
function mountFehler() {
  $app.querySelectorAll('[data-ctab]').forEach(b => b.onclick = () => { location.hash = b.dataset.ctab === 'words' ? '#cards-words' : b.dataset.ctab === 'fehler' ? '#fehler' : '#cards'; });
  const root = $app.querySelector('[data-ex]'); if (!root) return;
  const pick = liveMist().sort((x, y) => (y[1].n - x[1].n) || (x[1].t - y[1].t)).slice(0, 12).map(([k]) => srcQ(k));
  const list = [];
  pick.forEach(p => { let j = p.i - 1; const pre = []; while (j >= 0 && p.o.ex[j].t === 'text') { pre.unshift(p.o.ex[j]); j--; } pre.forEach(t => { if (!list.includes(t)) list.push(t); }); list.push(p.q); });
  mountExercises(root, list, '_fehler', { practice: true, trainer: true });
}

/* ---------- legal pages ---------- */
const IMP = CFG.impressum || {};
const impMissing = () => !(IMP.name && IMP.street && IMP.city && IMP.email);
function vImpressum() {
  return `<section class="page legal"><h1>Impressum</h1>
    ${impMissing() ? `<p class="notice red small">Noch nicht vollständig: Für ein Impressum braucht es eine vollständige Anschrift (Straße und Hausnummer). Bitte in <code>config.js</code> ergänzen, bevor die Seite öffentlich geteilt wird.</p>` : ''}
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>${esc(IMP.name || '—')}<br>${esc(IMP.street || 'Straße und Hausnummer fehlen')}<br>${esc(IMP.city || 'PLZ und Ort fehlen')}</p>
    <h2>Kontakt</h2><p>E-Mail: ${IMP.email ? `<a href="mailto:${esc(IMP.email)}">${esc(IMP.email)}</a>` : 'fehlt'}</p>
    <h2>Über dieses Angebot</h2><p>Brezn Deutsch ist ein privates, kostenloses Lernangebot ohne kommerzielle Absichten. Alle Übungen und Texte sind selbst geschrieben. Lehrbücher werden nur als Seitenverweis genannt; es werden keine Inhalte daraus wiedergegeben.</p>
    <h2>Haftung für Inhalte</h2><p>Die Inhalte wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann trotzdem keine Gewähr übernommen werden. Brezn ersetzt keinen Sprachkurs und keine offizielle Prüfungsvorbereitung. Fehler können Sie über „Fehler melden“ oder per E-Mail mitteilen.</p>
    <h2>Haftung für Links</h2><p>Für Inhalte externer Seiten (zum Beispiel Modelltests der Prüfungsanbieter) sind ausschließlich deren Betreiber verantwortlich.</p>
    <p class="small muted">© 2026 Karthik Murugesan · <a href="#datenschutz">Datenschutzerklärung</a></p></section>`;
}
function vDatenschutz() {
  const region = CFG.supabaseRegion ? ` Die Daten werden in der Region <b>${esc(CFG.supabaseRegion)}</b> gespeichert.${/london|eu-west-2|vereinigtes/i.test(CFG.supabaseRegion) ? ' Für das Vereinigte Königreich gilt ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO); das Datenschutzniveau ist damit dem der EU gleichgestellt.' : ''}` : '';
  return `<section class="page legal"><h1>Datenschutzerklärung</h1>
    <p class="small muted">Stand: Dezember 2026. Kurz gesagt: kein Tracking, keine Werbung, keine Analyse-Tools. Ohne Konto bleiben deine Daten in deinem Browser.</p>
    <h2>1. Verantwortlich</h2><p>${esc(IMP.name || 'siehe Impressum')}${IMP.email ? `, <a href="mailto:${esc(IMP.email)}">${esc(IMP.email)}</a>` : ''}. Vollständige Angaben im <a href="#impressum">Impressum</a>.</p>
    <h2>2. Hosting der Website</h2><p>Die Website liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse und Browserdaten, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer Betrieb der Website). Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a>.</p>
    <h2>3. Nutzung ohne Konto</h2><p>Dein Lernfortschritt (Punkte, Karten, Notizen, Texte) wird nur im Speicher deines Browsers (localStorage) abgelegt und nicht an uns übertragen. Das ist für die Funktion der App nötig (§ 25 Abs. 2 TDDDG). Du kannst die Daten jederzeit unter Konto → „Fortschritt zurücksetzen“ oder über die Browsereinstellungen löschen.</p>
    <h2>4. Nutzung mit Konto</h2><p>Für Anmeldung und Synchronisierung nutzen wir Supabase (Supabase Inc.).${region} Gespeichert werden: E-Mail-Adresse, Passwort (nur verschlüsselt), dein Anzeigename und dein Lernfortschritt einschließlich deiner geschriebenen Texte. Zweck ist, dass dein Fortschritt auf allen Geräten verfügbar ist; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Der Betreiber kann Anzeigename, E-Mail-Adresse und Fortschritt sehen, um die App zu betreuen und Lerngruppen zu unterstützen. Die Daten bleiben gespeichert, bis du dein Konto löschen lässt — eine E-Mail an die Adresse im Impressum genügt.</p>
    <h2>5. „Fehler melden“</h2><p>Wenn du einen Fehler meldest, speichern wir deine Nachricht, die betroffene Übung und — falls du angemeldet bist — dein Konto, damit wir nachfragen können.</p>
    <h2>6. Sprechen und Vorlesen</h2><p>Die Spracherkennung ist eine Funktion deines Browsers. Chrome schickt deine Aufnahme dafür an Google, Edge an Microsoft — nur solange du das Mikrofon eingeschaltet hast. Wenn du das nicht möchtest, tipp deine Antworten einfach. Auch das Vorlesen (Hören-Aufgaben) nutzt die Stimmen deines Browsers oder Betriebssystems.</p>
    <h2>7. Schriften und Dienste Dritter</h2><p>Alle Schriften werden von dieser Website geladen, nicht von Google. Es gibt keine eingebetteten Videos, keine Social-Media-Plugins und keine Cookies zu Werbe- oder Analysezwecken. Links zu anderen Seiten (zum Beispiel Modelltests) öffnen erst, wenn du sie anklickst.</p>
    <h2>8. Deine Rechte</h2><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Unter Konto → „Exportieren“ kannst du deinen Fortschritt selbst herunterladen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, in Bayern beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA).</p></section>`;
}

/* ---------- milestones ---------- */
function longestRun() {
  const ds = Object.keys(st.act).map(Number).sort((x, y) => x - y); let run = 0, top = 0, last = null;
  for (const d of ds) { run = last !== null && d === last + 1 ? run + 1 : 1; top = Math.max(top, run); last = d; }
  return top;
}
function milestones() {
  const scoreKeys = Object.keys(st.scores);
  const lessonsPassed = scoreKeys.filter(k => L[k] && best(k) >= PASS).length;
  const talks = scoreKeys.filter(k => k.startsWith('p:') && best(k) >= SPEAK_PASS).length;
  const cards = Object.values(st.srs).filter(c => c.seen && !c.del).length;
  const texts = Object.values(st.writing || {}).filter(w => words(w && w.text) >= 30).length;
  const daysDone = DAYS.filter(dayDone).length, run = longestRun();
  const m = [
    { id: 'first', i: '🎯', t: 'Erste Lektion', s: 'Eine Lektion mit 60% bestanden', ok: lessonsPassed >= 1 },
    { id: 'day1', i: '🌅', t: 'Tag 1 geschafft', s: 'Alle Aufgaben eines Tages', ok: daysDone >= 1 },
    { id: 'perfect', i: '💯', t: 'Fehlerfrei', s: '100% in einer Lektion oder einem Test', ok: scoreKeys.some(k => (L[k] || TS[k]) && best(k) === 100) },
    { id: 'talk1', i: '🗣️', t: 'Erstes Gespräch', s: 'Eine Sprechübung bestanden', ok: talks >= 1 },
    { id: 'text1', i: '✍️', t: 'Erster Text', s: 'Einen Text mit 30 Wörtern geschrieben', ok: texts >= 1 },
    { id: 'run3', i: '🔥', t: '3 Tage in Folge', s: 'Drei Tage hintereinander gelernt', ok: run >= 3 },
    { id: 'run7', i: '🔥', t: 'Eine Woche dran', s: 'Sieben Tage hintereinander', ok: run >= 7 },
    { id: 'cards50', i: '🃏', t: '50 Karten', s: '50 Wörter mit Karten gelernt', ok: cards >= 50 },
    { id: 'cards200', i: '📚', t: '200 Karten', s: '200 Wörter mit Karten gelernt', ok: cards >= 200 },
    { id: 'talk10', i: '🎙️', t: '10 Gespräche', s: 'Zehn Sprechübungen bestanden', ok: talks >= 10 },
    { id: 'fix25', i: '🛠️', t: 'Fehler-Profi', s: '25 Fehler im Fehlertrainer ausgebessert', ok: fixedMist() >= 25 },
    { id: 'mock1', i: '📝', t: 'Probeprüfung bestanden', s: 'Eine ganze Probeprüfung mit 60%', ok: Object.keys(TS).some(k => TS[k].kind === 'mock' && best(k) >= PASS), big: true }
  ];
  for (const lv of C.levels) m.push({ id: 'lv-' + lv.id, i: lv.icon, t: `${lv.name} geschafft`, s: `Großer Test ${lv.id} mit 60% bestanden`, ok: !!((lv.final && (best(lv.final) >= PASS || outLevel(lv.id))) || placed(lv.id)), big: true });
  for (const e of (window.EXAMS || [])) m.push({ id: 'ex-' + (e.id || e.level), i: '🏅', t: `Prüfungsfit ${e.tab || e.level}`, s: `Alle Übungsteile ${e.tab || e.level} ab 60%`, ok: e.parts.every(id => best(id) >= PASS), big: true });
  return m;
}
function milestonesHtml(compact) {
  const m = milestones(), got = m.filter(x => x.ok).length;
  if (compact) return `<a class="mile-strip" href="#plan"><span>${m.filter(x => x.ok).slice(-5).map(x => x.i).join(' ') || '🏅'}</span><b>${got} von ${m.length} Meilensteinen</b><span aria-hidden="true">›</span></a>`;
  return `<section class="page"><h2>Meilensteine <span class="muted small">${got}/${m.length}</span></h2><div class="miles">${m.map(x => `<div class="mile${x.ok ? ' ok' : ''}${x.big ? ' big' : ''}"><span class="mi" aria-hidden="true">${x.i}</span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></div>`).join('')}</div></section>`;
}
function checkMilestones() {
  const fresh = milestones().filter(x => x.ok && !(st.flags['m:' + x.id] && st.flags['m:' + x.id].v));
  if (!fresh.length) return false;
  fresh.forEach(x => { st.flags['m:' + x.id] = { v: true, t: now() }; });
  toast(fresh.length === 1 ? `${fresh[0].i} Meilenstein: ${fresh[0].t}!` : `🏅 ${fresh.length} neue Meilensteine!`);
  return true;
}
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 4200);
}

/* ---------- home & path ---------- */
function vHome() {
  const d = currentDay(), pct = dayPct(d), due = dueCards().length;
  let h = '';
  if (Sync.ready && !Sync.user) h += `<p class="notice gold small">Mit einem Konto wird dein Fortschritt auf allen Geräten gespeichert. <a href="#login">Anmelden oder registrieren</a></p>`;
  if (!Object.keys(st.scores).length && !(st.flags.place && st.flags.place.v)) h += `<section class="page newbie"><h2 style="margin-top:0">Neu hier? 👋</h2><p>Du kannst schon etwas Deutsch? Mach den <b>Einstufungstest</b> (etwa 20 Minuten). Danach startest du direkt auf deinem Niveau — die Level darunter bleiben offen.</p><div class="row"><a class="btn" href="#test-place">Einstufungstest starten</a><a class="btn ghost" href="#day-1">Bei Tag 1 anfangen</a></div></section>`;
  h += `<section class="page">
    <div class="hero"><div><span class="muted">${Sync.user ? 'Hallo ' + esc(Sync.name) + ', heute' : 'Heute'} dran</span><div class="big">Tag ${d.n}</div></div>${lvBadge(d.level)}</div>
    <h2 style="margin-top:10px">${esc(d.title)}</h2>
    <div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Fortschritt heute"><i style="width:${pct}%"></i></div>
    <span class="small muted">${pct}% von Tag ${d.n} erledigt</span>
    <div class="stats">
      <a class="stat gold" href="#cards" style="text-decoration:none;color:inherit"><b>${due}</b><span>Karten fällig</span></a>
      <div class="stat brown"><b>${streak()}</b><span>Tage in Folge</span></div>
      <div class="stat sky"><b>${avgScore() ? avgScore() + '%' : '–'}</b><span>Ø Punktzahl</span></div>
    </div>
    ${milestonesHtml(true)}
    ${sundayHtml()}
    ${liveMist().length ? `<a class="mile-strip fehl" href="#fehler"><span aria-hidden="true">🎯</span><b>Fehlertrainer: ${liveMist().length} ${liveMist().length === 1 ? 'Fehler' : 'Fehler'} wiederholen</b><span aria-hidden="true">›</span></a>` : ''}
    ${itemsList(d)}
  </section>`;
  const open = DAYS.filter(x => x.n < d.n).flatMap(x => x.items.filter(it => it.startsWith('V:') && !itemDone(it)));
  if (open.length) h += `<section class="page"><h3>Wortschatz nachholen</h3><p class="small muted">Diese Wortlisten aus übersprungenen Tagen sind noch offen.</p><div class="row">${open.map(it => { const id = it.slice(2); return `<a class="btn ghost small" href="#vocab-${id}">${esc(V[id].title)}</a>`; }).join('')}</div></section>`;
  return h + pathHtml();
}
function itemsList(d) {
  return '<ul class="items">' + d.items.map(it => {
    const inf = itemInfo(it), done = itemDone(it);
    return `<li><a class="item k-${it[0]}${done ? ' done' : ''}" href="${inf.href}">
      <span class="ic" aria-hidden="true">${done ? '✓' : inf.ic}</span>
      <span><span class="t">${esc(inf.t)}</span><br><span class="s">${esc(inf.s)}</span></span>${itemScore(it)}</a></li>`;
  }).join('') + '</ul>';
}
function pathHtml() {
  const cur = currentDay().n;
  let h = '';
  for (const lv of C.levels) {
    const ds = DAYS.filter(d => d.level === lv.id);
    const soon = (C.roadmap || []).filter(r => r.level === lv.id);
    if (!ds.length && !soon.length) continue;
    const fin = lv.final && TS[lv.final];
    h += `<section class="level" style="--lvc:var(--${lv.id})"><h2>${lvBadge(lv.id)} ${esc(lv.title)}</h2><p class="muted small">${esc(lv.blurb)}</p>`;
    const finDay = fin && DAYS.find(x => x.items.includes('T:' + lv.final));
    if (fin && !outLevel(lv.id) && ds.some(d => !dayDone(d)) && !(finDay && gateFor(finDay)))
      h += `<p class="small">Kannst du ${lv.id} schon? <a href="#test-${lv.final}">Mach den großen Test</a> — ab ${OUT}% überspringst du das ganze Level.</p>`;
    if (outLevel(lv.id)) h += `<p class="small"><span class="badge ok">${esc(lv.name)}: Level übersprungen (${best(lv.final)}%)</span></p>`;
    h += '<div class="path">';
    for (const d of ds) {
      const g = gateFor(d), cls = dayDone(d) ? 'done' : g ? 'locked' : (d.n === cur ? 'now' : '');
      h += `<a class="stop ${cls}" href="#day-${d.n}"><span class="dot">${dayDone(d) ? '✓' : g ? '🔒' : d.n}</span><span class="lbl"><b>Tag ${d.n}: ${esc(d.title)}</b><span>${dayDone(d) ? 'erledigt' : g ? `öffnet nach dem ${g.id}-Test` : dayPct(d) + '% · ' + required(d).length + ' Aufgaben'}</span></span></a>`;
    }
    for (const r of soon) h += `<div class="stop soon"><span class="dot">${r.n}</span><span class="lbl"><b>Tag ${r.n}: ${esc(r.title)}</b><span>Inhalt folgt</span></span></div>`;
    const won = (fin && (best(lv.final) >= PASS || outLevel(lv.id))) || placed(lv.id);
    h += `${fin ? `<a class="stop goal${won ? ' done' : ''}" href="#test-${lv.final}">` : '<div class="stop goal soon">'}<span class="dot">${lv.icon}</span><span class="lbl"><b>${won ? `${esc(lv.name)} geschafft!` : `Ziel: ${esc(lv.name)} (${lv.id})`}</b><span>${won ? (best(lv.final) >= PASS ? `Großer Test ${lv.id}: ${best(lv.final)}%` : 'per Einstufungstest') : `Großer Test ${lv.id} ab ${PASS}% öffnet das nächste Level`}</span></span>${fin ? '</a>' : '</div>'}`;
    h += '</div></section>';
  }
  return h;
}
function vDay(n) {
  const d = DAYS.find(x => x.n === +n); if (!d) return vMissing();
  const g = gateFor(d); if (g) return vLocked(d, g);
  const cur = currentDay().n;
  return `<div class="crumbs"><a href="#home">Heute</a> · <a href="#plan">Plan</a></div><section class="page">
    <div class="spread"><h1>Tag ${d.n}</h1>${lvBadge(d.level)}</div>
    <h2>${esc(d.title)}</h2>
    ${d.n > cur ? `<p class="notice">Tag ${cur} ist noch nicht fertig. Du kannst trotzdem schon reinschauen.</p>` : ''}
    <p class="muted">${esc(d.goal || '')}</p>
    ${itemsList(d)}
    <p class="small muted" style="margin-top:14px">Ein Tag ist fertig, wenn alle Aufgaben außer „Hören“ erledigt sind. Jede Aufgabe zählt ab ${PASS}% — sonst einfach nochmal versuchen.</p>
  </section>`;
}

/* ---------- lessons & tests ---------- */
function bookRef(b) {
  if (!b) return '';
  return `<div class="ref"><span>Im Buch üben:</span>${b.ga ? `<span><b>Grammatik aktiv</b> ${esc(b.ga)}</span>` : ''}${b.dg ? `<span><b>Die Gelbe</b> ${esc(b.dg)}</span>` : ''}</div>`;
}
function vLesson(id) {
  const l = L[id]; if (!l) return vMissing();
  const note = (st.notes[id] && st.notes[id].text) || '';
  return crumbs('L:' + id, l.level) + `<article class="page">
    <div class="spread"><h1 style="margin:0">${esc(l.title)}</h1>${lvBadge(l.level)}</div>
    <p class="muted">${esc(l.sub || '')}</p>
    ${bookRef(l.book)}
    ${l.conceptDe ? `<div class="langsw" role="group" aria-label="Sprache der Erklärung"><button type="button" data-lang="en" aria-pressed="${lang() !== 'de'}">English</button><button type="button" data-lang="de" aria-pressed="${lang() === 'de'}">Deutsch</button></div>` : ''}
    <div class="concept">${hl(l.conceptDe && lang() === 'de' ? l.conceptDe : l.concept)}</div>
    <details class="notes" ${note ? '' : 'open'}><summary>Meine Notizen</summary>
      <p class="small muted">Schreib die Regel in deinen eigenen Worten auf. Das hilft mehr als Lesen.</p>
      <textarea data-note="${esc(id)}" aria-label="Notizen">${esc(note)}</textarea><span class="saved" data-saved="${esc(id)}"></span></details>
  </article>
  <section class="page" id="ex"><h2>Übungen</h2><p class="muted small">Beantworte alle Fragen und klicke auf „Abgeben“. Ab ${PASS}% ist die Lektion erledigt.</p><div data-ex></div></section>`;
}
function vTest(id) {
  const t = TS[id]; if (!t) return vMissing();
  const isLevel = t.kind === 'level', isExam = t.kind === 'exam' || t.kind === 'mock';
  const isPlace = t.kind === 'place';
  return (isExam ? `<div class="crumbs"><a href="#exam">telc-Training</a> · ${esc(t.level)}</div>` : isPlace ? '<div class="crumbs"><a href="#home">Heute</a> · Einstufung</div>' : crumbs('T:' + id, t.level)) + `<section class="page">
    <div class="spread"><h1 style="margin:0">${esc(t.title)}</h1>${isPlace ? '<span class="badge">A1 – B2</span>' : lvBadge(t.level)}</div>
    ${isPlace && st.flags.place && st.flags.place.v ? `<p class="notice small">Dein letztes Ergebnis: <b>${lvName(st.flags.place.v)} (${st.flags.place.v})</b>. Ein schlechteres Ergebnis setzt dich nicht zurück.</p>` : ''}
    <p class="muted">${esc(t.sub || '')}</p>
    ${isLevel ? `<p class="notice">Ab <b>${PASS}%</b> öffnet sich das nächste Level. Ab <b>${OUT}%</b> gilt das ganze Level ${lvName(t.level)} als erledigt — auch Lektionen, die du noch nicht gemacht hast.</p>` : ''}
    ${t.ex.some(q => q.audio) ? `<p class="notice small">🔊 Ton an! Drück bei jedem Hörtext auf „Abspielen“. Das Transkript siehst du nach dem Abgeben.</p>` : ''}
    ${t.time ? `<div class="timer" data-timer="${t.time}"><span>⏱ Zeit wie in der Prüfung: <b data-clock>${t.time}:00</b></span><button type="button" class="btn small" data-timer-go>Timer starten</button></div>` : ''}
    <div data-ex></div></section>`;
}

/* ---------- exercise engine ---------- */
const FUNC = new Set('ich du er sie es wir ihr der die das den dem des ein eine einen einem einer kein keine mein meine dein deine sein seine ihr ihre unser euer heute morgen gestern jetzt dann danach deshalb trotzdem am im um in an auf mit nach von zu bei aus seit wann wo was wie warum wer wen wem woher wohin welche welcher welches hast hat habe ist bist bin sind kann kannst können muss musst will willst darf soll möchte möchtest gehst geht kommst kommt leider hier dort bitte morgens abends nicht kommen gehen hat könnten würden wäre hätte weil wenn dass ob also lass'.split(' '));
function tilesOf(s) {
  return s.replace(/[.!?]+$/, '').split(' ').map((x, i) => {
    let t = x.replace(/_/g, ' ').replace(/,$/, '');
    if (i === 0 && FUNC.has(t.toLowerCase())) t = t.charAt(0).toLowerCase() + t.slice(1);
    return t;
  });
}
const norm = s => String(s || '').normalize('NFC').replace(/[„“"‚‘’'«»]/g, '').replace(/_/g, ' ').replace(/\s*,\s*/g, ' ').replace(/\s+/g, ' ').trim().replace(/[.!?;:]+$/, '').trim();
const ascii = s => norm(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function cmp(given, alts) {
  const g = norm(given);
  if (!g) return { ok: false };
  for (const a of alts) if (g === norm(a)) return { ok: true };
  for (const a of alts) if (g.toLowerCase() === norm(a).toLowerCase()) return { ok: true, note: 'Achte auf Groß- und Kleinschreibung: „' + norm(a) + '“' };
  for (const a of alts) if (ascii(g) === ascii(a)) return { ok: true, note: 'Schreib die Umlaute: „' + norm(a) + '“' };
  return { ok: false };
}
function solution(q) {
  if (q.t === 'mc') return q.o[q.a];
  if (q.t === 'gap') return q.a.map(a => a.split('/')[0]).join(' … ');
  if (q.t === 'order') return q.s.replace(/_/g, ' ');
  if (q.t === 'write') return q.a[0];
}
function mountExercises(root, list, key, opts) {
  opts = opts || {};
  let qs = list, ans = [], marked = null;
  const scored = () => qs.map((q, i) => i).filter(i => qs[i].t !== 'text');
  function draw() {
    ans = qs.map(q => q.t === 'order' ? { pool: shuffleTiles(q), built: [] } : (q.t === 'gap' ? [] : null));
    marked = null;
    root.innerHTML = `<ol class="qs">${qs.map(qHtml).join('')}</ol>
      <div class="row" style="margin-top:16px"><button type="button" class="btn" data-submit>Abgeben</button><span class="small muted" data-left></span></div><div data-result></div>`;
    bind(); left();
  }
  function shuffleTiles(q) {
    const t = tilesOf(q.s); let s = shuffle(t), guard = 0;
    while (t.length > 2 && s.join(' ') === t.join(' ') && guard++ < 6) s = shuffle(t);
    return s;
  }
  function qHtml(q, i) {
    if (q.t === 'text' && q.audio) return `<li class="q txt aud">${q.title ? `<h3>${esc(q.title)}</h3>` : ''}${q.body ? `<p class="small muted">${hl(q.body)}</p>` : ''}
      <div class="row"><button type="button" class="btn sky" data-play="${i}">▶ Abspielen</button><span class="small muted" data-plays="${i}">Du hörst den Text ${q.plays === 1 ? 'einmal' : 'zweimal'}.</span></div>
      <details class="transcript" data-tr="${i}" hidden><summary>Transkript</summary>${q.audio.map(([w, line]) => `<p><b>${esc(w)}:</b> ${esc(line)}</p>`).join('')}</details></li>`;
    if (q.t === 'text') return `<li class="q txt">${q.title ? `<h3>${esc(q.title)}</h3>` : ''}<div class="passage">${hl(q.body)}</div></li>`;
    let body = '';
    if (q.t === 'mc') body = `<p class="qt">${hl(q.q)}</p><div class="opts" role="group">${q.o.map((o, j) => `<button type="button" class="opt" data-i="${i}" data-o="${j}" aria-pressed="false">${hl(o)}</button>`).join('')}</div>`;
    if (q.t === 'gap') {
      let gi = 0;
      body = `<p class="qt">${hl(q.q).replace(/___/g, () => { const k = gi++; return `<input class="gap" data-i="${i}" data-g="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ${k + 1}" size="${Math.max(6, (q.a[k] || '').split('/')[0].length + 2)}">`; })}</p>`;
    }
    if (q.t === 'order') body = `<p class="qt">Bring die Wörter in die richtige Reihenfolge.${q.h ? ' ' + esc(q.h) : ''}</p><div class="built" data-built="${i}" aria-label="Dein Satz"></div><div class="tiles" data-pool="${i}"></div>`;
    if (q.t === 'write') body = `<p class="qt">${hl(q.q)}</p><input class="wline" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deine Antwort">`;
    return `<li class="q" data-q="${i}">${q.h && q.t !== 'order' ? `<p class="hint">${esc(q.h)}</p>` : ''}${body}<span class="mk" aria-hidden="true"></span><div data-fb></div></li>`;
  }
  function drawTiles(i) {
    const a = ans[i];
    const pool = root.querySelector(`[data-pool="${i}"]`), built = root.querySelector(`[data-built="${i}"]`);
    pool.innerHTML = a.pool.map((t, j) => `<button type="button" class="tile" data-i="${i}" data-p="${j}">${esc(t)}</button>`).join('');
    built.innerHTML = a.built.map((t, j) => `<button type="button" class="tile" data-i="${i}" data-b="${j}" aria-label="${esc(t)} entfernen">${esc(t)}</button>`).join('');
  }
  function answered(q, i) {
    if (q.t === 'text') return true;
    if (q.t === 'mc') return ans[i] != null;
    if (q.t === 'gap') return q.a.every((_, k) => (ans[i][k] || '').trim());
    if (q.t === 'order') return ans[i].pool.length === 0;
    if (q.t === 'write') return !!(ans[i] || '').trim();
  }
  function left() {
    const n = qs.filter((q, i) => !answered(q, i)).length;
    const el = root.querySelector('[data-left]'); if (el) el.textContent = n ? n + ' noch offen' : 'Alles beantwortet';
  }
  function bind() {
    root.querySelectorAll('[data-play]').forEach(b => { const q = qs[+b.dataset.play]; let n = 0; b.onclick = () => { if (n >= (q.plays || 2) && !marked) return; n++; playDialog(q.audio); const left = (q.plays || 2) - n; const sp = root.querySelector(`[data-plays="${b.dataset.play}"]`); if (sp && !marked) sp.textContent = left > 0 ? `Noch ${left}× hören.` : 'Fertig gehört — jetzt beantworten.'; if (left <= 0 && !marked) b.disabled = true; }; });
    qs.forEach((q, i) => { if (q.t === 'order') drawTiles(i); });
    root.onclick = e => {
      if (marked) return;
      const o = e.target.closest('.opt');
      if (o) { const i = +o.dataset.i; ans[i] = +o.dataset.o; o.parentNode.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b === o)); left(); return; }
      const t = e.target.closest('.tile');
      if (t) { const i = +t.dataset.i, a = ans[i]; if (t.dataset.p != null) a.built.push(a.pool.splice(+t.dataset.p, 1)[0]); else a.pool.push(a.built.splice(+t.dataset.b, 1)[0]); drawTiles(i); left(); return; }
      if (e.target.closest('[data-submit]')) submit();
    };
    root.oninput = e => {
      const g = e.target.closest('.gap'); if (g) { ans[+g.dataset.i][+g.dataset.g] = g.value; left(); return; }
      const w = e.target.closest('.wline'); if (w) { ans[+w.dataset.i] = w.value; left(); }
    };
  }
  function check(q, i) {
    if (q.t === 'text') return { ok: true, skip: true };
    if (q.t === 'mc') return { ok: ans[i] === q.a };
    if (q.t === 'gap') { const notes = []; const ok = q.a.every((a, k) => { const r = cmp(ans[i][k], a.split('/')); if (r.note) notes.push(r.note); return r.ok; }); return { ok, note: notes.join(' ') }; }
    if (q.t === 'order') { const g = ans[i].built.join(' '); const ok = [q.s].concat(q.alts).some(a => norm(g).toLowerCase() === norm(a).toLowerCase()); return { ok }; }
    if (q.t === 'write') return cmp(ans[i], q.a);
  }
  function submit() {
    const open = qs.filter((q, i) => !answered(q, i)).length;
    if (open && !root.querySelector('[data-confirm]')) {
      root.querySelector('[data-left]').innerHTML = `${open} Fragen sind noch leer. <button type="button" class="override" data-confirm>Trotzdem abgeben</button>`;
      root.querySelector('[data-confirm]').onclick = grade;
      return;
    }
    grade();
  }
  function grade() {
    marked = qs.map(check);
    if (opts.place) { placeMarks = marked; placeQs = qs; }
    qs.forEach((q, i) => { if (q.t !== 'text' && SRC.has(q) && !opts.place) trackMist(SRC.get(q), marked[i].ok); });
    if (opts.practice) save();
    root.classList.add('lock');
    root.querySelectorAll('input').forEach(x => x.readOnly = true);
    const sb = root.querySelector('[data-submit]'); if (sb) { sb.disabled = true; sb.textContent = 'Abgegeben'; }
    const lf = root.querySelector('[data-left]'); if (lf) lf.textContent = '';
    qs.forEach((q, i) => { if (q.t !== 'text') paint(q, i); });
    root.querySelectorAll('[data-tr]').forEach(t => { t.hidden = false; });
    root.querySelectorAll('[data-play]').forEach(b => { b.disabled = false; });
    root.querySelectorAll('[data-plays]').forEach(sp => { sp.textContent = 'Jetzt so oft hören, wie du willst.'; });
    result();
  }
  function paint(q, i) {
    const li = root.querySelector(`[data-q="${i}"]`), r = marked[i];
    li.classList.remove('right', 'wrong'); li.classList.add(r.ok ? 'right' : 'wrong');
    li.querySelector('.mk').textContent = r.ok ? '✓' : '✗';
    let fb = r.ok ? (r.note ? esc(r.note) + ' ' : 'Richtig. ') : `<b>Richtig wäre:</b> ${esc(solution(q))}. `;
    if (q.e) fb += '<br>' + hl(q.e);
    if (!r.ok && q.t === 'write') fb += `<br><button type="button" class="override" data-ov="${i}">Meine Antwort meint dasselbe — als richtig zählen</button>`;
    if (SRC.has(q)) fb += `<br><button type="button" class="override rep" data-report="${esc(SRC.get(q))}">⚑ Fehler in dieser Aufgabe melden</button>`;
    li.querySelector('[data-fb]').innerHTML = `<div class="fb">${fb}</div>`;
    const ov = li.querySelector('[data-ov]');
    if (ov) ov.onclick = () => { marked[i] = { ok: true }; if (SRC.has(q)) { const k = SRC.get(q), m = st.mist[k]; if (m && !m.del) st.mist[k] = Object.assign({}, m, { del: true, fixed: now(), t: now() }); if (opts.practice) save(); } paint(q, i); result(); };
  }
  function result() {
    const idx = scored(), n = idx.length, right = idx.filter(i => marked[i].ok).length, pct = n ? Math.round(100 * right / n) : 0;
    const counts = !opts.practice;
    if (counts) {
      const prev = st.scores[key] || {};
      st.scores[key] = { best: Math.max(prev.best || 0, pct), last: pct, t: now() };
      if (opts.levelOut && pct >= OUT) st.flags['out:' + opts.levelOut] = { v: true, t: now() };
      if (opts.onPass && pct >= PASS) opts.onPass();
      save();
    }
    const pass = pct >= PASS;
    const wrongIdx = idx.filter(i => !marked[i].ok);
    if (opts.place) { root.querySelector('[data-result]').innerHTML = placeResult(idx); return; }
    const msg = pass && (!opts.levelOut || pct >= OUT) ? (opts.levelOut ? `Stark — Level ${opts.levelOut} ist erledigt.` : (pct === 100 ? 'Perfekt! Prost!' : 'Bestanden. Weiter so!')) :
      (opts.levelOut ? (pct >= PASS ? `Bestanden — das nächste Level ist offen! Zum Überspringen von ${opts.levelOut} bräuchtest du ${OUT}%.` : `Noch nicht ${PASS}%. Wiederhole die Fehler und versuch es nochmal — erst dann öffnet sich das nächste Level.`) : `Noch nicht geschafft — du brauchst ${PASS}%. Wiederhole zuerst deine Fehler, dann mach alles nochmal.`);
    root.querySelector('[data-result]').innerHTML = `<div class="page score cheer ${pass ? 'pass' : ''}" style="margin-top:18px">
      <div class="ring" style="--p:${pct}"><div><b>${right}/${n}</b><span>${pct}%</span></div></div>
      <div><h3>${esc(opts.trainer ? (wrongIdx.length ? 'Gut gemacht — weiter üben!' : 'Alles richtig!') : msg)}</h3>${counts ? `<p class="small muted">Beste Punktzahl: ${st.scores[key].best}%</p>` : opts.trainer ? `<p class="small muted">Noch ${liveMist().length} Fehler in deiner Liste. Jede Aufgabe verschwindet, wenn du sie zweimal richtig hast.</p>` : '<p class="small muted">Übungsrunde — zählt nicht für die Punktzahl.</p>'}
      <div class="row">${wrongIdx.length ? '<button type="button" class="btn red" data-retry-wrong>Nur Fehler wiederholen</button>' : ''}<button type="button" class="btn ${pass ? 'ghost' : ''}" data-retry>${pass ? 'Alles nochmal' : 'Nochmal versuchen'}</button>${opts.next || ''}</div></div></div>`;
    const rw = root.querySelector('[data-retry-wrong]');
    const ctx = idx => { const out = []; idx.forEach(i => { let j = i - 1; const pre = []; while (j >= 0 && qs[j].t === 'text') { pre.unshift(qs[j]); j--; } pre.forEach(p => { if (!out.includes(p)) out.push(p); }); out.push(qs[i]); }); return out; };
    if (rw) rw.onclick = () => { mountExercises(root, ctx(wrongIdx), key, Object.assign({}, opts, { practice: true })); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    root.querySelector('[data-retry]').onclick = () => { if (opts.trainer) { route(); scrollTo(0, 0); return; } mountExercises(root, list, key, opts); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  root.classList.remove('lock');
  draw();
}

/* ---------- vocabulary sets ---------- */
const artOf = de => { const m = /^(der|die|das) /.exec(de); return m ? m[1] : ''; };
const artHtml = de => { const a = artOf(de); return a ? `<span class="art-${a}">${a}</span>${esc(de.slice(a.length))}` : esc(de); };
function vocabQuiz(set) {
  const ws = set.words, out = [];
  shuffle(ws).forEach((w, i) => {
    const others = shuffle(ws.filter(x => x !== w)).slice(0, 3).map(x => x[1]);
    const o = shuffle([w[1]].concat(others));
    out.push(mc(`Was bedeutet <b>${esc(w[0])}</b>?`, o.map(esc), o.indexOf(w[1]), w[2] ? esc(w[2]) : ''));
    const a = artOf(w[0]);
    if (a && i % 2 === 0) out.push(mc(`Welcher Artikel? ___ ${esc(w[0].slice(a.length + 1))} (${esc(w[1])})`, ['der', 'die', 'das'], ['der', 'die', 'das'].indexOf(a), w[3] ? 'Plural: ' + esc(w[3]) : ''));
    else if (i % 3 === 1) {
      const bare = w[0].replace(/\s*\+\s*(Akk|Dat)\b.*$/, '').trim();
      out.push(wr(`Auf Deutsch${a ? ' (mit Artikel)' : ''}: <i>${esc(w[1])}</i>`, bare === w[0] ? w[0] : bare + '||' + w[0], w[2] ? esc(w[2]) : ''));
    }
  });
  return out.slice(0, 14);
}
function vVocab(id) {
  const set = V[id]; if (!set) return vMissing();
  return crumbs('V:' + id, 'Wortschatz') + `<section class="page">
    <h1>${esc(set.title)}</h1><p class="muted">${esc(set.sub || '')}</p>
    <div class="seg" role="tablist" aria-label="Ansicht">
      <button type="button" role="tab" data-tab="list" aria-selected="true">Liste</button>
      <button type="button" role="tab" data-tab="cards" aria-selected="false">Karten</button>
      <button type="button" role="tab" data-tab="quiz" aria-selected="false">Quiz</button>
    </div>
    <div data-pane style="margin-top:16px"></div></section>`;
}
function mountVocab(id) {
  const set = V[id], pane = $app.querySelector('[data-pane]'), tabs = $app.querySelectorAll('[data-tab]');
  const added = addSetToSrs(id);
  function show(tab) {
    tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
    if (tab === 'list') {
      pane.innerHTML = `${added ? `<p class="notice gold small">Diese ${added} Wörter sind jetzt in deinen <a href="#cards">Karteikarten</a> und kommen zur Wiederholung zurück.</p>` : ''}
        <p class="small muted">Farbe: <span class="art-der">der</span> · <span class="art-die">die</span> · <span class="art-das">das</span>. „Hören“ liest das Wort vor.</p><div class="vlist">` +
        set.words.map(w => `<div class="vrow"><span><b>${artHtml(w[0])}</b>${w[3] ? `<br><span class="small muted">Pl. ${esc(w[3])}</span>` : ''}</span><span class="en">${esc(w[1])}</span><span class="row" style="gap:6px"><button type="button" class="say" data-say="${esc(w[0])}" aria-label="${esc(w[0])} anhören">Hören</button>${addBtn(w)}</span><span class="ex">${esc(w[2] || '')}</span></div>`).join('') + '</div>';
    }
    if (tab === 'cards') {
      let i = 0, back = false; const ws = shuffle(set.words);
      const draw = () => {
        const w = ws[i];
        pane.innerHTML = `<div class="flash" data-flip tabindex="0" role="button" aria-label="Karte umdrehen">${back ? `<div><div class="en">${esc(w[1])}</div><div class="exs">${esc(w[2] || '')}</div></div>` : `<div class="de">${artHtml(w[0])}</div>`}</div>
          <div class="spread" style="margin-top:14px"><button type="button" class="btn ghost small" data-prev>Zurück</button><span class="muted">${i + 1} / ${ws.length}</span><button type="button" class="btn small" data-next>Nächste</button></div>`;
        const f = pane.querySelector('[data-flip]');
        f.onclick = () => { back = !back; if (!back) speak(w[0]); draw(); };
        f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.onclick(); } };
        pane.querySelector('[data-prev]').onclick = () => { i = (i - 1 + ws.length) % ws.length; back = false; draw(); };
        pane.querySelector('[data-next]').onclick = () => { i = (i + 1) % ws.length; back = false; draw(); };
      };
      draw();
    }
    if (tab === 'quiz') {
      pane.innerHTML = `<p class="small muted">Ab ${PASS}% ist der Wortschatz für heute erledigt.</p><div data-ex></div>`;
      mountExercises(pane.querySelector('[data-ex]'), vocabQuiz(set), 'v:' + id, { next: nextButton('V:' + id) });
    }
  }
  tabs.forEach(b => b.onclick = () => show(b.dataset.tab));
  show('list');
}

/* ---------- spaced repetition (Anki-style) ---------- */
const wkey = de => de.toLowerCase().trim();
function addCard(de, en, ex) {
  const k = wkey(de);
  if (st.srs[k] && !st.srs[k].del) return false;
  st.srs[k] = { de, en, ex: ex || '', iv: 0, ef: 2.5, due: dayNum(), n: 0, seen: 0, t: now() };
  return true;
}
function addSetToSrs(id) {
  let n = 0; V[id].words.forEach(w => { if (addCard(w[0], w[1], w[2])) n++; });
  if (n) save(); return n;
}
function dueCards() {
  const today = dayNum(), all = Object.entries(st.srs || {}).filter(([k, c]) => c && !c.del);
  const due = all.filter(([k, c]) => c.seen && c.due <= today);
  const introducedToday = all.filter(([k, c]) => c.first === today).length;
  const fresh = all.filter(([k, c]) => !c.seen).slice(0, Math.max(0, NEW_PER_DAY - introducedToday));
  return due.concat(fresh);
}
function grade(k, g) {
  const c = Object.assign({}, st.srs[k]), today = dayNum();
  if (!c.seen) c.first = today;
  c.seen = (c.seen || 0) + 1;
  if (g === 1) { c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = today; c.n = 0; }
  else {
    if (g === 2) { c.iv = Math.max(1, Math.round((c.iv || 1) * 1.2)); c.ef = Math.max(1.3, c.ef - 0.15); }
    if (g === 3) { c.iv = c.n === 0 ? 1 : c.n === 1 ? 3 : Math.round(c.iv * c.ef); }
    if (g === 4) { c.iv = c.n === 0 ? 4 : Math.round(Math.max(c.iv, 1) * c.ef * 1.3); c.ef = Math.min(2.8, c.ef + 0.15); }
    c.n = (c.n || 0) + 1; c.due = today + c.iv;
  }
  c.t = now(); st.srs[k] = c; save();
  return c;
}
const ivLabel = d => d <= 0 ? 'heute' : d === 1 ? '1 Tag' : d < 30 ? d + ' Tage' : Math.round(d / 30) + ' Mon.';
function updateDue() { const el = document.querySelector('[data-due]'); if (!el) return; const n = dueCards().length; el.textContent = n; el.hidden = !n; }
function vCards(tab) {
  const all = Object.values(st.srs || {}).filter(c => c && !c.del), learned = all.filter(c => c.iv >= 21).length;
  return `<section class="page"><h1>Karteikarten</h1>
    <p class="muted">Wie Anki: jedes Wort kommt genau dann zurück, wenn du es fast vergessen hättest. ${all.length} Karten · ${learned} sicher gelernt.</p>
    <div class="seg" role="tablist"><button type="button" role="tab" data-ctab="review" aria-selected="${tab !== 'words'}">Wiederholen</button><button type="button" role="tab" data-ctab="words" aria-selected="${tab === 'words'}">Mein Wörterbuch</button><button type="button" role="tab" data-ctab="fehler" aria-selected="false">Fehler${liveMist().length ? ' (' + liveMist().length + ')' : ''}</button></div>
    <div data-cpane style="margin-top:16px"></div></section>`;
}
function mountCards(tab) {
  const pane = $app.querySelector('[data-cpane]');
  $app.querySelectorAll('[data-ctab]').forEach(b => b.onclick = () => { location.hash = b.dataset.ctab === 'words' ? '#cards-words' : b.dataset.ctab === 'fehler' ? '#fehler' : '#cards'; });
  if (tab === 'words') { pane.innerHTML = wordsHtml(); return; }
  let queue = dueCards().map(([k]) => k), back = false, done = 0;
  const draw = () => {
    if (!queue.length) {
      const total = Object.values(st.srs).filter(c => c && !c.del).length;
      pane.innerHTML = total ? `<div class="notice gold cheer"><b>Fertig für heute!</b> ${done ? done + ' Karten wiederholt. ' : ''}Morgen kommen neue.</div>` :
        `<p class="notice">Noch keine Karten. Öffne den <a href="#home">Wortschatz des Tages</a> oder trag Wörter in <a href="#cards-words">dein Wörterbuch</a> ein — sie landen automatisch hier.</p>`;
      updateDue(); return;
    }
    const k = queue[0], c = st.srs[k];
    const pre = d => ivLabel(d);
    const nx = g => { const x = Object.assign({}, c); if (g === 1) return 'heute'; if (g === 2) return pre(Math.max(1, Math.round((x.iv || 1) * 1.2))); if (g === 3) return pre(x.n === 0 ? 1 : x.n === 1 ? 3 : Math.round(x.iv * x.ef)); return pre(x.n === 0 ? 4 : Math.round(Math.max(x.iv, 1) * x.ef * 1.3)); };
    pane.innerHTML = `<div class="spread small muted"><span>Noch ${queue.length}</span><span>${c.seen ? 'Wiederholung' : 'Neue Karte'}</span></div>
      <div class="flash" data-flip tabindex="0" role="button" aria-label="Karte aufdecken" style="margin-top:8px">${back ? `<div><div class="de" style="font-size:22px">${artHtml(c.de)}</div><div class="en" style="margin-top:6px">${esc(c.en)}</div>${c.ex ? `<div class="exs">${esc(c.ex)}</div>` : ''}</div>` : `<div class="de">${artHtml(c.de)}</div>`}</div>
      ${back ? `<div class="grades">
        <button type="button" class="g1" data-g="1">Nochmal<small>${nx(1)}</small></button>
        <button type="button" class="g2" data-g="2">Schwer<small>${nx(2)}</small></button>
        <button type="button" class="g3" data-g="3">Gut<small>${nx(3)}</small></button>
        <button type="button" class="g4" data-g="4">Leicht<small>${nx(4)}</small></button></div>` :
        `<div class="row" style="margin-top:14px;justify-content:center"><button type="button" class="btn" data-show>Aufdecken</button><button type="button" class="say" data-say="${esc(c.de)}">Hören</button></div>`}`;
    const f = pane.querySelector('[data-flip]');
    f.onclick = () => { if (!back) { back = true; speak(c.de); draw(); } };
    f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.onclick(); } };
    const s = pane.querySelector('[data-show]'); if (s) s.onclick = f.onclick;
    pane.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g; grade(k, g); queue.shift(); done++;
      if (g === 1) queue.push(k);
      back = false; draw();
    });
  };
  draw();
}
const inBook = de => { const w = st.words[wkey(de)]; return !!(w && !w.del); };
const addBtn = w => `<button type="button" class="add" data-add="${esc(w[0])}" data-en="${esc(w[1])}" data-ex="${esc(w[2] || '')}" aria-pressed="${inBook(w[0])}">${inBook(w[0]) ? 'Im Wörterbuch' : '+ Wörterbuch'}</button>`;
function toggleWord(de, en, ex) {
  const k = wkey(de);
  if (inBook(de)) { st.words[k] = { del: true, t: now() }; if (st.srs[k] && st.srs[k].mine) st.srs[k] = { del: true, t: now() }; }
  else { st.words[k] = { de, en, ex: ex || '', t: now() }; if (addCard(de, en, ex)) st.srs[k].mine = true; }
  save();
}
function wordsHtml() {
  const list = Object.values(st.words).filter(w => w && !w.del).sort((a, b) => (b.t || 0) - (a.t || 0));
  return `<p class="muted small">Deine eigenen Wörter: tippe in Lektionen auf ein gelb markiertes Wort oder trag sie hier ein. Nomen mit Artikel, Verben mit Präposition (z. B. <i>sich freuen auf + Akk</i>). Jedes Wort wird automatisch eine Karteikarte.</p>
    <form data-addform>
      <div class="field"><label for="nw-de">Deutsch</label><input id="nw-de" required autocomplete="off" placeholder="die Leistung"></div>
      <div class="field"><label for="nw-en">Bedeutung</label><input id="nw-en" required autocomplete="off" placeholder="power, output"></div>
      <div class="field"><label for="nw-ex">Beispielsatz (eigener Satz!)</label><input id="nw-ex" autocomplete="off" placeholder="Die Anlage hat eine Leistung von 5 kW."></div>
      <button class="btn" type="submit">Eintragen</button></form>
    <div class="spread" style="margin-top:18px"><h2 style="margin:0">${list.length} Wörter</h2>${list.length ? '<button type="button" class="btn ghost small" data-copywords>Liste kopieren</button>' : ''}</div>
    <div class="vlist" style="margin-top:10px">${list.map(w => `<div class="vrow"><span><b>${artHtml(w.de)}</b></span><span class="en">${esc(w.en)}</span><button type="button" class="add" data-del="${esc(w.de)}">Entfernen</button>${w.ex ? `<span class="ex">${esc(w.ex)}</span>` : ''}</div>`).join('') || '<p class="muted">Noch leer.</p>'}</div>`;
}

/* ---------- speech ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let deVoice = null;
const voiceScore = v => (/natural|neural|online/i.test(v.name) ? 40 : 0) + (/premium|enhanced/i.test(v.name) ? 30 : 0) + (/google/i.test(v.name) ? 20 : 0) + (/^de(-|_)DE/i.test(v.lang) ? 5 : 0);
const deVoices = () => { try { return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)).sort((x, y) => voiceScore(y) - voiceScore(x)); } catch (e) { return []; } };
function pickVoice() { deVoice = deVoices()[0] || null; }
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { }
function speak(text, rate) {
  try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/\+ (Akk|Dat)/g, '')); u.lang = 'de-DE'; u.rate = rate || 0.95; if (deVoice) u.voice = deVoice; speechSynthesis.speak(u); } catch (e) { }
}
function playDialog(lines) {
  try {
    if (!window.speechSynthesis) { toast('Dein Browser kann keinen Text vorlesen.'); return; }
    speechSynthesis.cancel();
    const vs = deVoices(), who = [];
    lines.forEach(([w, line]) => {
      let k = who.indexOf(w); if (k < 0) { who.push(w); k = who.length - 1; }
      const u = new SpeechSynthesisUtterance(line); u.lang = 'de-DE'; u.rate = 0.95;
      if (vs.length) u.voice = vs[k % vs.length]; else if (deVoice) u.voice = deVoice;
      u.pitch = [1, 0.8, 1.2, 0.95][k % 4];
      speechSynthesis.speak(u);
    });
  } catch (e) { }
}
const fold = s => String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function judge(turn, said) {
  const s = ' ' + fold(said) + ' ';
  return turn.need.map(([label, alts]) => ({ label, ok: alts.split('|').some(a => s.includes(fold(a))) }));
}

/* ---------- speaking scenes ---------- */
var speakTab = 'alltag';
function vSpeakList() {
  const tabs = [['alltag', 'Alltag'], ['beruf', 'Beruf'], ['pruefung', 'Prüfung'], ['alle', 'Alle']];
  const ids = Object.keys(SC).filter(id => speakTab === 'alle' || (SC[id].cat || 'beruf') === speakTab);
  const byLv = ['A1', 'A2', 'B1', 'B2'].map(lv => [lv, ids.filter(id => SC[id].level === lv)]).filter(([, l]) => l.length);
  const row = id => { const s = SC[id], it = 'P:' + id, done = itemDone(it), d = itemDay[it] && DAYS.find(x => x.n === itemDay[it]), lock = d && gateFor(d);
    return `<li><a class="item k-P${done ? ' done' : ''}" href="#speak-${id}"><span class="ic">${done ? '✓' : lock ? '🔒' : s.dialog ? '🎧' : 'S'}</span><span><span class="t">${esc(s.title)}</span><br><span class="s">${esc(s.place)}${s.dialog ? ' · mit Hörbeispiel' : ''}${itemDay[it] ? ' · Tag ' + itemDay[it] : ''}</span></span>${itemScore(it)}</a></li>`; };
  return `<section class="page"><h1>Sprechen</h1>
    <p class="muted">Echte Situationen zum Üben. Bei 🎧 hörst du zuerst ein Beispielgespräch, dann sprichst du selbst. Dein Gegenüber spricht (Ton an!), du antwortest laut — die App prüft, ob du das Wichtige gesagt hast.</p>
    ${SR ? '' : '<p class="notice red small">Dein Browser kann keine Sprache erkennen (z. B. Firefox). Nutze Chrome oder Edge — oder tippe deine Antworten.</p>'}
    <div class="seg" role="tablist" style="margin:12px 0 4px">${tabs.map(([k, t]) => `<button type="button" role="tab" data-sptab="${k}" aria-selected="${speakTab === k}">${t} <span class="muted small">${Object.keys(SC).filter(id => k === 'alle' || (SC[id].cat || 'beruf') === k).length}</span></button>`).join('')}</div>
    ${byLv.map(([lv, l]) => `<h2 class="lvh">${lvBadge(lv)}</h2><ul class="items">${l.map(row).join('')}</ul>`).join('')}</section>`;
}
function vSpeak(id) {
  const s = SC[id]; if (!s) return vMissing();
  return crumbs('P:' + id, 'Sprechen') + `<section class="page">
    <div class="spread"><h1 style="margin:0">${esc(s.title)}</h1>${lvBadge(s.level)}</div>
    <div class="scene"><b>${esc(s.place)}</b> — ${esc(s.setting)}<br><span class="small">Du bist: <b>${esc(s.you)}</b> · Dein Gegenüber: <b>${esc(s.them)}</b></span></div>
    ${s.dialog ? `<div class="listen1"><h2 style="margin-top:0">1. Erst zuhören</h2><p class="small muted">Ein Beispielgespräch in dieser Situation. Hör es so oft, wie du willst — tippe auf einen Satz, um nur ihn zu hören.</p>
      <div class="row"><button type="button" class="btn" data-dlg>▶ Gespräch anhören</button><button type="button" class="btn ghost" data-dlg-stop>■ Stopp</button></div>
      <details class="transcript"><summary>Mitlesen</summary>${s.dialog.map(([w, l]) => `<p><button type="button" class="say tline" data-say="${esc(l)}"><b>${esc(w)}:</b> ${esc(l)}</button></p>`).join('')}</details></div>
      <h2>2. Jetzt du</h2>` : ''}
    ${s.useful ? `<details><summary class="small" style="cursor:pointer;min-height:36px">Nützliche Sätze</summary><ul class="small">${s.useful.map(u => `<li>${hl(u)}</li>`).join('')}</ul></details>` : ''}
    <div class="chat" data-chat></div>
    <div data-turn></div>
  </section>`;
}
function mountSpeak(id) {
  const s = SC[id], chat = $app.querySelector('[data-chat]'), box = $app.querySelector('[data-turn]');
  const dl = $app.querySelector('[data-dlg]'); if (dl) { dl.onclick = () => playDialog(s.dialog); $app.querySelector('[data-dlg-stop]').onclick = () => { try { speechSynthesis.cancel(); } catch (e) { } }; }
  let i = 0; const results = [];
  let rec = null, listening = false, heard = '';
  function bubble(who, text, label) { chat.insertAdjacentHTML('beforeend', `<div class="bub ${who}"><span class="who-l">${esc(label)}</span>${esc(text)}${who === 'them' ? ` <button type="button" class="say" data-say="${esc(text)}" aria-label="Nochmal anhören">Hören</button>` : ''}</div>`); }
  function turn() {
    if (i >= s.turns.length) return finish();
    const t = s.turns[i];
    bubble('them', t.say, s.them);
    speak(t.say);
    heard = '';
    box.innerHTML = `<div class="task"><p style="margin:0 0 8px"><b>Deine Aufgabe (${i + 1}/${s.turns.length}):</b> ${esc(t.task)}</p>
      ${SR ? `<div class="row"><button type="button" class="mic" data-mic aria-label="Aufnahme starten">Sprich</button><div style="flex:1"><div class="heard" data-heard aria-live="polite">Tippe auf „Sprich“ und antworte laut.</div><p class="tiny muted">Die Spracherkennung macht dein Browser — Chrome schickt die Aufnahme dafür an Google. <a href="#datenschutz">Mehr</a></p></div></div>` : ''}
      <div class="field" style="margin-top:10px"><label for="typed" class="small muted">${SR ? 'Oder tippen:' : 'Deine Antwort:'}</label><input id="typed" class="wline" autocomplete="off" spellcheck="false"></div>
      <div class="row"><button type="button" class="btn" data-check>Prüfen</button><button type="button" class="btn ghost small" data-slow>Langsamer anhören</button></div></div>`;
    box.querySelector('[data-slow]').onclick = () => speak(t.say, 0.75);
    box.querySelector('[data-check]').onclick = () => check(t);
    const typed = box.querySelector('#typed');
    typed.onkeydown = e => { if (e.key === 'Enter') check(t); };
    const mic = box.querySelector('[data-mic]');
    if (mic) mic.onclick = () => listening ? stop() : start(mic);
  }
  function start(mic) {
    try {
      speechSynthesis.cancel();
      rec = new SR(); rec.lang = 'de-DE'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      const out = box.querySelector('[data-heard]');
      rec.onresult = e => { let txt = ''; for (let r = 0; r < e.results.length; r++) txt += e.results[r][0].transcript; heard = txt; out.textContent = '„' + txt + '“'; box.querySelector('#typed').value = txt; };
      rec.onerror = e => { out.textContent = e.error === 'not-allowed' ? 'Kein Mikrofon-Zugriff. Erlaube das Mikrofon in der Adressleiste — oder tippe.' : 'Nicht verstanden. Nochmal versuchen oder tippen.'; };
      rec.onend = () => { listening = false; mic.classList.remove('on'); mic.textContent = 'Sprich'; };
      rec.start(); listening = true; mic.classList.add('on'); mic.textContent = 'Stopp'; out.textContent = 'Ich höre zu …';
    } catch (e) { const out = box.querySelector('[data-heard]'); if (out) out.textContent = 'Spracherkennung nicht verfügbar — bitte tippen.'; }
  }
  function stop() { try { rec && rec.stop(); } catch (e) { } }
  function check(t) {
    stop();
    const said = (box.querySelector('#typed').value || heard || '').trim();
    if (!said) { toast('Sag oder tipp zuerst etwas.'); return; }
    bubble('me', said, s.you);
    const r = judge(t, said); results.push(r);
    const ok = r.filter(x => x.ok).length;
    box.innerHTML = `<div class="task"><div class="chk">${r.map(x => `<span class="${x.ok ? 'y' : 'n'}">${x.ok ? '✓' : '✗'} ${esc(x.label)}</span>`).join('')}</div>
      <p style="margin:6px 0"><b>${ok === r.length ? 'Sehr gut!' : ok ? 'Fast.' : 'So könntest du es sagen:'}</b> ${esc(t.model)} <button type="button" class="say" data-say="${esc(t.model)}">Hören</button></p>
      ${t.tip ? `<p class="small muted" style="margin:0 0 8px">${hl(t.tip)}</p>` : ''}
      <div class="row"><button type="button" class="btn" data-next>${i + 1 < s.turns.length ? 'Weiter' : 'Ergebnis'}</button><button type="button" class="btn ghost small" data-again>Nochmal versuchen</button></div></div>`;
    box.querySelector('[data-next]').onclick = () => { i++; turn(); };
    box.querySelector('[data-again]').onclick = () => { results.pop(); chat.lastElementChild.remove(); chat.lastElementChild.remove(); turn(); };
  }
  function finish() {
    const all = results.flat(), right = all.filter(x => x.ok).length, pct = all.length ? Math.round(100 * right / all.length) : 0;
    const key = 'p:' + id, prev = st.scores[key] || {};
    st.scores[key] = { best: Math.max(prev.best || 0, pct), last: pct, t: now() }; save();
    const pass = pct >= SPEAK_PASS;
    box.innerHTML = `<div class="page score cheer ${pass ? 'pass' : ''}"><div class="ring" style="--p:${pct}"><div><b>${pct}%</b><span>${right}/${all.length}</span></div></div>
      <div><h3>${pass ? 'Gut gemacht — das Gespräch hat geklappt!' : 'Nochmal üben: hör dir die Musterantworten an und sprich sie nach.'}</h3><p class="small muted">Beste Punktzahl: ${st.scores[key].best}% · erledigt ab ${SPEAK_PASS}%</p>
      <div class="row"><button type="button" class="btn ghost" data-restart>Nochmal spielen</button>${itemDay['P:' + id] ? nextButton('P:' + id) : '<a class="btn" href="#speak">Andere Szene</a>'}</div></div></div>`;
    box.querySelector('[data-restart]').onclick = () => { chat.innerHTML = ''; i = 0; results.length = 0; turn(); };
  }
  turn();
}

/* ---------- writing, listening, exam ---------- */
function writeTask(key, prompt, check, min, extraTop) {
  const txt = (st.writing[key] && st.writing[key].text) || '';
  return `${extraTop || ''}<p>${hl(prompt)}</p>
    ${check ? `<p class="small muted">Das soll drin sein:</p><ul>${check.map(c => `<li>${hl(c)}</li>`).join('')}</ul>` : ''}
    <textarea data-write="${esc(key)}" data-min="${min}" aria-label="Dein Text" style="min-height:220px">${esc(txt)}</textarea>
    <div class="spread"><span class="small muted" data-wc>${words(txt)} Wörter (mind. ${min})</span><span class="saved" data-saved="w${esc(key)}"></span></div>
    <p class="small muted">Lass den Text korrigieren: kopieren und an deine Lehrerin, einen Tandempartner oder einen KI-Assistenten schicken. Jeden Fehler trägst du in dein Wörterbuch ein.</p>`;
}
function vWrite(n) {
  const d = DAYS.find(x => x.n === +n); if (!d) return vMissing();
  const w = d.write || {};
  return crumbs('W:' + n, 'Schreiben') + `<section class="page"><h1>Schreiben</h1>${writeTask(String(n), w.p || 'Schreib über deinen Tag.', w.check, w.min || 30, w.situation ? `<div class="scene">${hl(w.situation)}</div>` : '')}
    <div class="row"><button type="button" class="btn ghost" data-copy>Text kopieren</button>${nextButton('W:' + n)}</div></section>`;
}
function vListen(n) {
  const d = DAYS.find(x => x.n === +n); if (!d) return vMissing();
  const l = d.listen || C.listen, done = itemDone('H:' + n);
  return crumbs('H:' + n, 'Hören') + `<section class="page">
    <h1>Hören</h1><p>${esc(l.text)}</p>
    <ol>${l.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <div class="row">${l.links.map(x => `<a class="btn ghost small" href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join('')}</div>
    <label class="check" style="margin-top:14px"><input type="checkbox" data-heard="${n}" ${done ? 'checked' : ''}> Heute 15 Minuten gehört</label>
    <div class="row">${nextButton('H:' + n)}</div></section>`;
}
function examTabDefault() { const f = st.flags.extab && st.flags.extab.v; if (f && EX.some(e => e.id === f)) return f; const lv = currentDay().level; return { A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2' }[lv] || 'B1'; }
const trkTime = { A1: 65, A2: 70, B1: 150, TB2: 140, B2: 125 };
function trkList(id) { return Object.entries(st.trk || {}).filter(([, a]) => a && a.exam === id && !a.del).sort((x, y) => y[1].t - x[1].t); }
function vExam() {
  const cur = examTabDefault(), e = EX.find(x => x.id === cur) || EX[0];
  const item = (href, ic, cls, t, s, sc) => `<li><a class="item ${cls}" href="${href}"><span class="ic">${ic}</span><span><span class="t">${esc(t)}</span><br><span class="s">${s}</span></span>${sc || ''}</a></li>`;
  let h = `<section class="page"><h1>telc-Training</h1><p class="muted">Getrennt von deinem Lernpfad und ohne Sperren: Übe jede Prüfung im echten Format. Alle Aufgaben hier sind selbst geschrieben. Die offiziellen Übungstests findest du unten, mit Auswertung.</p>
    <div class="seg extabs" role="tablist">${EX.map(x => `<button type="button" role="tab" data-extab="${esc(x.id)}" aria-selected="${x.id === e.id}">${esc(x.tab || x.level)}</button>`).join('')}</div></section>`;
  h += `<section class="page"><div class="spread"><h2 style="margin:0">${esc(e.title)}</h2>${lvBadge(e.level)}</div><p class="muted small">${esc(e.sub || '')}</p>
    ${e.format ? `<h3>So ist die Prüfung aufgebaut</h3><div class="fmt">${e.format.map(r => `<div class="frow"><div class="spread"><b>${esc(r[0])}</b><span class="small muted">${esc(r[2])}</span></div><div class="small">${esc(r[1])}</div></div>`).join('')}</div><p class="small"><b>${esc(e.pass || '')}</b></p>` : ''}</section>`;
  const mk = e.mock && TS[e.mock];
  if (mk) h += `<section class="page"><h2 style="margin-top:0">Probeprüfung</h2><ul class="items">${item('#test-' + e.mock, best(e.mock) >= PASS ? '✓' : '📝', 'k-T' + (best(e.mock) >= PASS ? ' done' : ''), mk.title, `${mk.ex.filter(q => q.t !== 'text').length} Aufgaben · ca. ${mk.time} Min. mit Timer${st.scores[e.mock] ? ' · zuletzt ' + st.scores[e.mock].last + '%, beste ' + st.scores[e.mock].best + '%' : ''}`)}</ul><p class="small muted">Tipp: jeden Sonntag eine Probeprüfung. Danach Schreiben und Sprechen separat üben.</p></section>`;
  h += `<section class="page"><h2 style="margin-top:0">Üben im Prüfungsformat</h2><ul class="items">` +
    e.parts.map(id => { const t = TS[id]; if (!t) return ''; const ok = best(id) >= PASS; return item('#test-' + id, ok ? '✓' : t.ex.some(q => q.audio) ? '🎧' : 'T', 'k-T' + (ok ? ' done' : ''), t.title, `${t.ex.filter(q => q.t !== 'text').length} Aufgaben · ${t.time || 10} Min.`, itemScore('T:' + id)); }).join('') +
    (e.write ? item('#xwrite-' + e.write.id, words(st.writing[e.write.id] && st.writing[e.write.id].text) >= e.write.min ? '✓' : 'Sch', 'k-W' + (words(st.writing[e.write.id] && st.writing[e.write.id].text) >= e.write.min ? ' done' : ''), e.write.title, `ca. ${e.write.min} Wörter · ${e.write.time} Min.`) : '') +
    (e.speaks || [e.speak]).filter(id => SC[id]).map(id => item('#speak-' + id, 'S', 'k-P', 'Sprechen: ' + SC[id].title, 'Rollenspiel wie in der Prüfung', itemScore('P:' + id))).join('') + '</ul></section>';
  const att = trkList(e.id);
  h += `<section class="page"><h2 style="margin-top:0">Offizielle Übungstests</h2><p class="small muted">Kostenlos bei den Prüfungsanbietern. Mach den Test aus dem PDF mit Timer, prüfe deine Antworten mit dem Lösungsschlüssel im PDF und trag dann ein, wie viele richtig waren — Brezn rechnet und speichert deinen Verlauf.</p>
    <ul class="links">${(e.official || []).map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)} ↗</a></li>`).join('')}</ul>
    <a class="btn" href="#trk-${esc(e.id)}">Ergebnis eintragen</a>
    ${att.length ? `<ul class="hist">${att.slice(0, 5).map(([, a]) => `<li><span>${esc(new Date(a.t).toLocaleDateString('de-DE'))} · ${esc(a.test || 'Übungstest')}</span><b class="${a.pct >= 60 ? 'ok' : 'low'}">${a.pct}%</b></li>`).join('')}</ul>` : ''}</section>`;
  return h;
}
function mountExam() {
  $app.querySelectorAll('[data-extab]').forEach(b => b.onclick = () => { st.flags.extab = { v: b.dataset.extab, t: now() }; persist(); route(); });
}
/* ---------- score tracker for the official practice tests ---------- */
function vTracker(id) {
  const e = EX.find(x => x.id === id); if (!e) return vMissing();
  const att = trkList(id);
  return `<div class="crumbs"><a href="#exam">telc-Training</a> · ${esc(e.tab || e.level)}</div><section class="page"><h1 style="margin-top:0">Übungstest auswerten</h1><p class="muted small">${esc(e.title)}. Trag ein, wie viele Aufgaben pro Teil richtig waren. Die Anzahl der Aufgaben kannst du anpassen, falls dein Übungstest anders aufgebaut ist.</p>
    <label class="fld"><span>Welcher Test?</span><input type="text" data-trk-test list="trk-tests" placeholder="z. B. telc Übungstest 1" value="${esc((e.official && e.official[0] && e.official[0].t) || '')}"><datalist id="trk-tests">${(e.official || []).map(x => `<option value="${esc(x.t)}">`).join('')}</datalist></label>
    <div class="timer" data-timer="${trkTime[id] || 60}"><span>⏱ Zeit für die schriftliche Prüfung: <b data-clock>${trkTime[id] || 60}:00</b></span><button type="button" class="btn small" data-timer-go>Timer starten</button></div>
    <table class="ptbl trk"><thead><tr><th>Teil</th><th>richtig</th><th>von</th>${e.sheet.some(r => r[2]) ? '<th>Punkte</th>' : ''}</tr></thead><tbody>
    ${e.sheet.map((r, i) => `<tr><td>${esc(r[0])}</td><td><input type="number" min="0" max="${r[1]}" inputmode="numeric" data-r="${i}" aria-label="${esc(r[0])}: richtig"></td><td><input type="number" min="1" value="${r[1]}" inputmode="numeric" data-n="${i}" aria-label="${esc(r[0])}: Anzahl"></td>${e.sheet.some(x => x[2]) ? `<td class="small" data-p="${i}">–</td>` : ''}</tr>`).join('')}</tbody></table>
    <div class="row"><b data-trk-sum>–</b><button type="button" class="btn" data-trk-save>Speichern</button></div>
    ${e.sheet.some(r => r[2]) ? '<p class="small muted">Punkte nach der Gewichtung im Übungstest (ungefähr). Schreiben und Sprechen bewertet die Prüfung mit Kriterien — schätze den Schreibteil ehrlich oder lass ihn von deiner Lehrkraft bewerten.</p>' : ''}
    <h2>Dein Verlauf</h2>${att.length ? `<ul class="hist">${att.map(([k, a]) => `<li><span>${esc(new Date(a.t).toLocaleDateString('de-DE'))} · ${esc(a.test || 'Übungstest')}<br><span class="small muted">${a.secs.map(x => esc(x[0]) + ' ' + x[1] + '/' + x[2]).join(' · ')}</span></span><b class="${a.pct >= 60 ? 'ok' : 'low'}">${a.pct}%</b></li>`).join('')}</ul>` : '<p class="small muted">Noch keine Ergebnisse.</p>'}</section>`;
}
function mountTracker(id) {
  const e = EX.find(x => x.id === id); if (!e) return;
  startTimerUi({});
  const calc = () => {
    let got = 0, max = 0; const secs = [];
    e.sheet.forEach((r, i) => {
      const n = Math.max(1, +$app.querySelector(`[data-n="${i}"]`).value || r[1]), raw = $app.querySelector(`[data-r="${i}"]`).value, right = Math.min(n, Math.max(0, +raw || 0));
      const pts = r[2] || n, p = right / n * pts; got += raw === '' ? 0 : p; max += pts;
      const cell = $app.querySelector(`[data-p="${i}"]`); if (cell) cell.textContent = raw === '' ? '–' : `${Math.round(p * 10) / 10} / ${pts}`;
      secs.push([r[0], right, n, raw === '' ? null : Math.round(p * 10) / 10]);
    });
    const pct = max ? Math.round(100 * got / max) : 0;
    $app.querySelector('[data-trk-sum]').textContent = `${pct}% ${pct >= 60 ? '— bestanden ✓' : '— noch nicht 60 %'}`;
    return { secs, pct };
  };
  $app.querySelectorAll('[data-r],[data-n]').forEach(x => x.oninput = calc);
  $app.querySelector('[data-trk-save]').onclick = () => {
    const r = calc(); if (r.secs.every(x => x[3] === null)) { toast('Trag zuerst deine Ergebnisse ein.'); return; }
    st.trk = st.trk || {}; st.trk['a' + Date.now().toString(36)] = { exam: id, test: $app.querySelector('[data-trk-test]').value.trim(), secs: r.secs.filter(x => x[3] !== null).map(x => [x[0], x[1], x[2]]), pct: r.pct, t: now() };
    save(); toast(`Gespeichert: ${r.pct}%`); route();
  };
}
function vXWrite(id) {
  const e = EX.find(x => x.write && x.write.id === id); if (!e) return vMissing();
  const w = e.write;
  return `<div class="crumbs"><a href="#exam">telc-Training</a> · ${esc(e.tab || e.level)}</div><section class="page"><div class="spread"><h1 style="margin:0">${esc(w.title)}</h1>${lvBadge(e.level)}</div>
    <p class="notice gold small">Zeit: ${w.time} Minuten · Länge: ca. ${w.min} Wörter</p>${writeTask(w.id, w.p, w.points, w.min, w.situation ? `<div class="scene">${hl(w.situation)}</div>` : '')}
    <div class="row"><button type="button" class="btn ghost" data-copy>Text kopieren</button><a class="btn" href="#exam">Zurück zum telc-Training</a></div></section>`;
}

/* ---------- plan ---------- */
function vPlan() {
  let h = `<section class="page"><h1>Der Plan</h1><p>${esc(C.planIntro)}</p><p class="small">Kannst du schon mehr? <a href="#test-place">Einstufungstest machen</a>${st.flags.place && st.flags.place.v ? ` · dein Ergebnis: <b>${lvName(st.flags.place.v)} (${st.flags.place.v})</b>` : ''}</p></section>` + milestonesHtml();
  for (const lv of C.levels) {
    h += `<section class="page"><h2>${lvBadge(lv.id)} ${esc(lv.title)}</h2><p class="muted">${esc(lv.blurb)}</p>`;
    for (const u of lv.units || []) {
      h += `<h3 style="margin-top:16px">${esc(u.title)}</h3><ul class="items">` + u.lessons.map(id => {
        const l = L[id]; if (!l) return '';
        const it = 'L:' + id, done = itemDone(it);
        return `<li><a class="item k-L${done ? ' done' : ''}" href="#lesson-${id}"><span class="ic">${done ? '✓' : 'G'}</span><span><span class="t">${esc(l.title)}</span><br><span class="s">${esc(l.book && l.book.ga ? 'Grammatik aktiv ' + l.book.ga : '')}</span></span>${itemScore(it)}</a></li>`;
      }).join('') + (u.test && TS[u.test] ? (() => { const it = 'T:' + u.test, done = itemDone(it); return `<li><a class="item k-T${done ? ' done' : ''}" href="#test-${u.test}"><span class="ic">${done ? '✓' : 'T'}</span><span><span class="t">${esc(TS[u.test].title)}</span></span>${itemScore(it)}</a></li>`; })() : '') + '</ul>';
    }
    if (lv.final && TS[lv.final]) h += `<p style="margin-top:14px"><a class="btn red" href="#test-${lv.final}">${esc(TS[lv.final].title)}</a></p>`;
    h += '</section>';
  }
  return h;
}

/* ---------- account, login, admin ---------- */
function vLogin(mode) {
  if (!Sync.ready) return `<section class="page"><h1>Konto</h1><p>Anmelden ist auf dieser Seite nicht eingerichtet. Dein Fortschritt wird in diesem Browser gespeichert.</p><p><a href="#account">Fortschritt übertragen</a></p></section>`;
  if (Sync.user) return vAccount();
  const signup = mode === 'signup';
  return `<section class="page" style="max-width:520px;margin-inline:auto">
    <div style="text-align:center"><img src="img/logo.svg" alt="" width="84" height="84"><h1>${signup ? 'Konto erstellen' : 'Willkommen zurück'}</h1>
    <p class="muted small">${signup ? 'Dein Fortschritt wird gespeichert — auf jedem Gerät.' : 'Melde dich an, um weiterzulernen.'}</p></div>
    <div class="seg"><button type="button" data-mode="login" aria-selected="${!signup}">Anmelden</button><button type="button" data-mode="signup" aria-selected="${signup}">Registrieren</button></div>
    <form data-auth="${signup ? 'signup' : 'login'}" style="margin-top:16px">
      ${signup ? '<div class="field"><label for="au-name">Dein Name</label><input id="au-name" autocomplete="nickname" required maxlength="40"></div>' : ''}
      <div class="field"><label for="au-mail">E-Mail</label><input id="au-mail" type="email" autocomplete="email" required></div>
      <div class="field"><label for="au-pw">Passwort${signup ? ' (mind. 8 Zeichen)' : ''}</label><input id="au-pw" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" required minlength="${signup ? 8 : 1}"></div>
      ${signup ? '<p class="small muted">Gespeichert werden E-Mail, Name und Lernfortschritt — sonst nichts. Details in der <a href="#datenschutz">Datenschutzerklärung</a>.</p>' : ''}
      <p class="err" data-err role="alert"></p>
      <button class="btn" type="submit" style="width:100%">${signup ? 'Konto erstellen' : 'Anmelden'}</button>
    </form>
    ${signup ? '' : '<p class="small" style="text-align:center"><button type="button" class="override" data-forgot>Passwort vergessen?</button></p>'}
    <p class="small muted" style="text-align:center">Ohne Konto geht es auch — dann bleibt alles nur in diesem Browser. <a href="#home">Weiter ohne Konto</a></p>
  </section>`;
}
function vReset() {
  return `<section class="page" style="max-width:520px;margin-inline:auto"><h1>Neues Passwort</h1>
    <form data-newpw><div class="field"><label for="np">Neues Passwort (mind. 8 Zeichen)</label><input id="np" type="password" minlength="8" required autocomplete="new-password"></div>
    <p class="err" data-err role="alert"></p><button class="btn" type="submit">Speichern</button></form></section>`;
}
function vAccount() {
  let h = '';
  h += `<section class="page"><h2 style="margin-top:0">Erklärungen</h2><p class="small muted">Ab B1 gibt es jede Grammatik-Erklärung auch auf Deutsch — in einfacher Sprache. Du kannst auch auf jeder Lektion umschalten.</p>
    <div class="langsw" role="group" aria-label="Sprache der Erklärungen"><button type="button" data-lang="en" aria-pressed="${lang() !== 'de'}">English</button><button type="button" data-lang="de" aria-pressed="${lang() === 'de'}">Deutsch (ab B1)</button></div></section>`;
  if (Sync.user) h += `<section class="page"><h1>Dein Konto</h1>
    <div class="field"><label for="dn">Name</label><input id="dn" value="${esc(Sync.name)}" maxlength="40"></div>
    <p class="small muted">${esc(Sync.user.email)} · ${Sync.err ? '' : 'Fortschritt wird automatisch gespeichert.'}${Sync.isAdmin ? ' · <b>Admin</b>' : ''}</p>
    ${Sync.err ? `<p class="notice red small"><b>Problem mit dem Server:</b> ${esc(Sync.err)}<br>Dein Fortschritt ist in diesem Browser trotzdem sicher. Führe <code>supabase/setup.sql</code> aus dem GitHub-Repo im Supabase SQL Editor aus.</p>` : ''}
    <div class="row"><button type="button" class="btn small" data-savename>Name speichern</button><button type="button" class="btn ghost small" data-logout>Abmelden</button>${Sync.isAdmin ? '<a class="btn gold small" href="#class">Klasse ansehen</a>' : ''}</div></section>`;
  else if (Sync.ready) h += `<section class="page"><h1>Konto</h1><p>Melde dich an, damit dein Fortschritt auf allen Geräten gespeichert wird.</p><div class="row"><a class="btn" href="#login">Anmelden</a><a class="btn ghost" href="#signup">Konto erstellen</a></div></section>`;
  h += `<section class="page"><h2>So funktioniert's</h2>${C.about}</section>
  <section class="page"><h2>Fortschritt übertragen</h2>
    <p class="small">${Sync.user ? 'Mit Konto passiert das automatisch. ' : ''}Ohne Konto: Code kopieren und auf dem anderen Gerät einfügen.</p>
    <div class="row"><button type="button" class="btn ghost small" data-export>Fortschritt-Code kopieren</button></div>
    <div class="field" style="margin-top:12px"><label for="imp">Code einfügen</label><textarea id="imp" style="min-height:80px"></textarea></div>
    <div class="row"><button type="button" class="btn small" data-import>Übernehmen</button><button type="button" class="btn ghost small" data-reset>Alles zurücksetzen</button></div>
  </section>
  ${installHtml()}
  <section class="page"><h2>Quellen und Dank</h2>${C.credits}<p class="small muted" style="margin-top:14px">© 2026 Karthik Murugesan · Brezn Deutsch. Alle Rechte vorbehalten. · <a href="#impressum">Impressum</a> · <a href="#datenschutz">Datenschutz</a></p></section>`;
  return h;
}
function statsFor(state) {
  const old = st; st = Object.assign(blank(), state || {});
  try {
    const days = DAYS.filter(dayDone).length;
    const lessons = Object.keys(L).filter(id => itemDone('L:' + id)).length;
    const cards = Object.values(st.srs || {}).filter(c => c && !c.del && c.seen).length;
    const speak = Object.keys(SC).filter(id => itemDone('P:' + id)).length;
    return { days, lessons, avg: avgScore(), cards, speak, streak: streak(), today: currentDay().n };
  } finally { st = old; }
}
function vClass() {
  if (!Sync.isAdmin) return `<section class="page"><h1>Klasse</h1><p>Nur für Admins.</p></section>`;
  return `<section class="page"><div class="spread"><h1 style="margin:0">Klasse</h1><button type="button" class="btn ghost small" data-reload-class>Aktualisieren</button></div>
    <p class="muted small">Alle, die sich registriert haben. Sortiert nach letzter Aktivität.</p><div class="scroll" data-class><p class="muted">Lädt …</p></div></section>
    <section class="page"><h2>Gemeldete Fehler</h2><div class="scroll" data-reports><p class="muted">Lädt …</p></div></section>`;
}
async function mountClass() {
  const box = $app.querySelector('[data-class]'); if (!box || !Sync.sb) return;
  mountReports();
  const { data, error } = await Sync.sb.from('progress').select('user_id,email,display_name,state,updated_at').order('updated_at', { ascending: false });
  if (error) { box.innerHTML = `<p class="err">${esc(error.message)}</p>`; return; }
  box.innerHTML = `<table class="adm"><thead><tr><th>Name</th><th>Heute bei</th><th>Tage fertig</th><th>Lektionen</th><th>Ø Punkte</th><th>Karten</th><th>Sprechen</th><th>Serie</th><th>Zuletzt</th></tr></thead><tbody>` +
    (data || []).map(r => { const s = statsFor(r.state); return `<tr><td><b>${esc(r.display_name || '—')}</b><br><span class="small muted">${esc(r.email || '')}</span></td><td class="n">Tag ${s.today}</td><td class="n">${s.days}</td><td class="n">${s.lessons}</td><td class="n">${s.avg ? s.avg + '%' : '–'}</td><td class="n">${s.cards}</td><td class="n">${s.speak}</td><td class="n">${s.streak}</td><td>${esc(new Date(r.updated_at).toLocaleDateString('de-DE'))}</td></tr>`; }).join('') + '</tbody></table>';
}
function vMissing() { return `<section class="page"><h1>Seite nicht gefunden</h1><p><a href="#home">Zurück zu heute</a></p></section>`; }

/* ---------- router ---------- */
function route() {
  const h = (location.hash || '#home').slice(1);
  let m, nav = 'home';
  closePop();
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { }
  clearInterval(timerH); timerH = null;
  const lockKey = (m = /^(lesson|test|vocab|speak|write|listen)-([\w-]+)$/.exec(h)) && ({ lesson: 'L:', test: 'T:', vocab: 'V:', speak: 'P:', write: 'W:', listen: 'H:' }[m[1]] + m[2]);
  const lockDay = lockKey && DAYS.find(x => x.n === itemDay[lockKey]), lockBy = lockDay && gateFor(lockDay);
  if (lockBy) $app.innerHTML = vLocked(lockDay, lockBy);
  else if (h === 'home' || h === '') $app.innerHTML = vHome();
  else if (h === 'fehler') { $app.innerHTML = vFehler(); mountFehler(); nav = 'cards'; }
  else if (h === 'impressum') { $app.innerHTML = vImpressum(); nav = 'account'; }
  else if (h === 'datenschutz') { $app.innerHTML = vDatenschutz(); nav = 'account'; }
  else if ((m = /^day-(\d+)$/.exec(h))) $app.innerHTML = vDay(m[1]);
  else if ((m = /^lesson-([\w-]+)$/.exec(h))) { $app.innerHTML = vLesson(m[1]); if (L[m[1]]) mountExercises($app.querySelector('[data-ex]'), L[m[1]].ex, m[1], { next: nextButton('L:' + m[1]) }); }
  else if ((m = /^test-([\w-]+)$/.exec(h))) {
    $app.innerHTML = vTest(m[1]); const t = TS[m[1]];
    if (t) { nav = t.kind === 'exam' || t.kind === 'mock' ? 'exam' : 'home'; startTimerUi(t); mountExercises($app.querySelector('[data-ex]'), t.ex, m[1], { place: t.kind === 'place', levelOut: t.kind === 'level' ? t.level : null, next: t.kind === 'exam' ? '<a class="btn ghost" href="#exam">Zum Prüfungstraining</a>' : (itemDay['T:' + m[1]] ? nextButton('T:' + m[1]) : '<a class="btn ghost" href="#home">Zur Übersicht</a>') }); }
  }
  else if ((m = /^vocab-([\w-]+)$/.exec(h))) { $app.innerHTML = vVocab(m[1]); if (V[m[1]]) mountVocab(m[1]); }
  else if (h === 'cards' || h === 'cards-words') { const tab = h === 'cards-words' ? 'words' : 'review'; $app.innerHTML = vCards(tab); mountCards(tab); nav = 'cards'; }
  else if (h === 'speak') { $app.innerHTML = vSpeakList(); nav = 'speak'; $app.querySelectorAll('[data-sptab]').forEach(b => b.onclick = () => { speakTab = b.dataset.sptab; route(); }); }
  else if ((m = /^speak-([\w-]+)$/.exec(h))) { $app.innerHTML = vSpeak(m[1]); nav = 'speak'; if (SC[m[1]]) mountSpeak(m[1]); }
  else if ((m = /^write-(\d+)$/.exec(h))) $app.innerHTML = vWrite(m[1]);
  else if ((m = /^listen-(\d+)$/.exec(h))) $app.innerHTML = vListen(m[1]);
  else if (h === 'exam') { $app.innerHTML = vExam(); nav = 'exam'; mountExam(); }
  else if ((m = /^trk-([\w-]+)$/.exec(h))) { $app.innerHTML = vTracker(m[1]); nav = 'exam'; mountTracker(m[1]); }
  else if ((m = /^xwrite-([\w-]+)$/.exec(h))) { $app.innerHTML = vXWrite(m[1]); nav = 'exam'; }
  else if (h === 'plan') { $app.innerHTML = vPlan(); nav = 'plan'; }
  else if (h === 'login' || h === 'signup') { $app.innerHTML = vLogin(h); nav = 'account'; }
  else if (h === 'reset') { $app.innerHTML = vReset(); nav = 'account'; }
  else if (h === 'account' || h === 'about') { $app.innerHTML = vAccount(); nav = 'account'; if (Sync.user) checkAdmin().then(ch => { if ((ch || Sync.err) && /^#(account|about)$/.test(location.hash)) $app.innerHTML = vAccount(); }); }
  else if (h === 'class') { $app.innerHTML = vClass(); nav = 'account'; mountClass(); }
  else $app.innerHTML = vMissing();
  document.querySelectorAll('[data-nav]').forEach(a => { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const who = document.querySelector('[data-who]');
  if (who) { who.textContent = Sync.user ? Sync.name : (Sync.ready ? 'Anmelden' : 'Info'); who.href = Sync.user ? '#account' : (Sync.ready ? '#login' : '#account'); if (nav === 'account') who.setAttribute('aria-current', 'page'); else who.removeAttribute('aria-current'); }
  updateDue();
  window.scrollTo(0, 0);
}

/* ---------- global events ---------- */
const pop = document.getElementById('pop');
function closePop() { pop.hidden = true; }
function openPop(de, en) {
  pop.innerHTML = `<button type="button" class="x" aria-label="Schließen" data-close>×</button><div class="de">${artHtml(de)}</div><div class="muted">${esc(en)}</div>
    <div class="row" style="margin-top:10px"><button type="button" class="say" data-say="${esc(de)}">Hören</button>${addBtn([de, en, ''])}</div>`;
  pop.hidden = false; speak(de);
}
document.addEventListener('click', async e => {
  const m = e.target.closest('mark.w'); if (m) { openPop(m.dataset.de, m.dataset.en); return; }
  if (e.target.closest('[data-close]')) { closePop(); return; }
  const sy = e.target.closest('[data-say]'); if (sy) { e.preventDefault(); e.stopPropagation(); speak(sy.dataset.say); return; }
  const a = e.target.closest('[data-add]');
  if (a) { toggleWord(a.dataset.add, a.dataset.en, a.dataset.ex); const on = inBook(a.dataset.add); document.querySelectorAll(`[data-add="${CSS.escape(a.dataset.add)}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Im Wörterbuch' : '+ Wörterbuch'; }); toast(on ? 'Im Wörterbuch — und als Karteikarte gespeichert' : 'Aus dem Wörterbuch entfernt'); return; }
  const d = e.target.closest('[data-del]'); if (d) { toggleWord(d.dataset.del); route(); return; }
  if (e.target.closest('[data-copy]')) { const t = $app.querySelector('[data-write]'); copy(t ? t.value : ''); return; }
  if (e.target.closest('[data-copywords]')) { copy(Object.values(st.words).filter(w => w && !w.del).map(w => `${w.de} — ${w.en}${w.ex ? ' — ' + w.ex : ''}`).join('\n')); return; }
  if (e.target.closest('[data-export]')) { copy(btoa(unescape(encodeURIComponent(JSON.stringify(st))))); return; }
  if (e.target.closest('[data-import]')) {
    const v = document.getElementById('imp').value.trim();
    try { merge(JSON.parse(decodeURIComponent(escape(atob(v))))); save(); toast('Fortschritt übernommen'); route(); } catch (err) { toast('Der Code ist ungültig'); }
    return;
  }
  const r = e.target.closest('[data-reset]');
  if (r) {
    if (!r.dataset.sure) { r.dataset.sure = 1; r.textContent = 'Wirklich alles löschen? Nochmal klicken'; r.classList.add('red'); return; }
    st = blank(); save(); toast('Zurückgesetzt'); location.hash = '#home'; route(); return;
  }
  const md = e.target.closest('[data-mode]'); if (md) { location.hash = '#' + md.dataset.mode; return; }
  if (e.target.closest('[data-logout]')) { persist(); await Sync.sb.auth.signOut(); location.hash = '#home'; return; }
  if (e.target.closest('[data-savename]')) { const v = document.getElementById('dn').value.trim(); if (v) { Sync.name = v; await sbPush(); toast('Gespeichert'); route(); } return; }
  if (e.target.closest('[data-reload-class]')) { mountClass(); return; }
  if (e.target.closest('[data-forgot]')) {
    const mail = (document.getElementById('au-mail') || {}).value; const err = $app.querySelector('[data-err]');
    if (!mail) { err.textContent = 'Gib zuerst deine E-Mail ein.'; return; }
    const { error } = await Sync.sb.auth.resetPasswordForEmail(mail, { redirectTo: location.origin + location.pathname });
    err.textContent = error ? error.message : 'Wir haben dir einen Link geschickt. Schau in dein Postfach.';
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePop();
  const m = e.target.closest && e.target.closest('mark.w');
  if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPop(m.dataset.de, m.dataset.en); }
});
let saveT = null;
document.addEventListener('input', e => {
  const n = e.target.closest('[data-note]');
  if (n) { st.notes[n.dataset.note] = { text: n.value, t: now() }; clearTimeout(saveT); saveT = setTimeout(() => { save(); const s = $app.querySelector(`[data-saved="${CSS.escape(n.dataset.note)}"]`); if (s) s.textContent = 'Gespeichert'; }, 600); }
  const w = e.target.closest('[data-write]');
  if (w) { const min = +w.dataset.min || 30, n2 = words(w.value); st.writing[w.dataset.write] = { text: w.value, t: now() }; const c = $app.querySelector('[data-wc]'); if (c) c.textContent = n2 + ' Wörter' + (n2 >= min ? ' — erledigt' : ' (mind. ' + min + ')'); clearTimeout(saveT); saveT = setTimeout(save, 600); }
});
document.addEventListener('change', e => {
  const h = e.target.closest('[data-heard]'); if (h && h.type === 'checkbox') { st.flags['h:' + h.dataset.heard] = { v: h.checked, t: now() }; save(); }
});
document.addEventListener('submit', async e => {
  const f = e.target.closest('[data-addform]');
  if (f) {
    e.preventDefault();
    const de = f.querySelector('#nw-de').value.trim(), en = f.querySelector('#nw-en').value.trim(), ex = f.querySelector('#nw-ex').value.trim();
    if (!de || !en) return;
    st.words[wkey(de)] = { de, en, ex, t: now() }; if (addCard(de, en, ex)) st.srs[wkey(de)].mine = true; save(); toast('Eingetragen'); route(); return;
  }
  const au = e.target.closest('[data-auth]');
  if (au) {
    e.preventDefault();
    const err = au.querySelector('[data-err]'), btn = au.querySelector('button[type=submit]');
    const mail = au.querySelector('#au-mail').value.trim(), pw = au.querySelector('#au-pw').value;
    btn.disabled = true; err.textContent = '';
    try {
      if (au.dataset.auth === 'signup') {
        const name = au.querySelector('#au-name').value.trim();
        const { data, error } = await Sync.sb.auth.signUp({ email: mail, password: pw, options: { data: { name } } });
        if (error) throw error;
        Sync.name = name;
        if (data.session) { await onLogin(data.user, true); location.hash = '#home'; }
        else err.textContent = 'Fast geschafft: bestätige deine E-Mail über den Link in deinem Postfach, dann melde dich an.';
      } else {
        const { data, error } = await Sync.sb.auth.signInWithPassword({ email: mail, password: pw });
        if (error) throw error;
        await onLogin(data.user, true); location.hash = '#home';
      }
    } catch (x) { err.textContent = /invalid login/i.test(x.message) ? 'E-Mail oder Passwort stimmt nicht.' : /already registered/i.test(x.message) ? 'Diese E-Mail hat schon ein Konto. Melde dich an.' : x.message; }
    btn.disabled = false; return;
  }
  const np = e.target.closest('[data-newpw]');
  if (np) {
    e.preventDefault(); const err = np.querySelector('[data-err]');
    const { error } = await Sync.sb.auth.updateUser({ password: np.querySelector('#np').value });
    err.textContent = error ? error.message : 'Gespeichert.'; if (!error) { Sync.recovery = false; setTimeout(() => { location.hash = '#home'; }, 800); }
  }
});
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Kopiert'); }
  catch (err) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); toast('Kopiert'); } catch (e2) { toast('Kopieren nicht möglich'); } t.remove(); }
}
/* umlaut keyboard */
const kbd = document.getElementById('kbd'); let lastField = null;
document.addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox]):not([type=password]):not([type=email]):not([type=number]),textarea')) { lastField = e.target; kbd.hidden = false; } });
document.addEventListener('focusout', () => { setTimeout(() => { const a = document.activeElement; if (!a || !a.matches || !a.matches('input:not([type=checkbox]):not([type=password]):not([type=email]):not([type=number]),textarea')) kbd.hidden = true; }, 150); });
kbd.addEventListener('mousedown', e => e.preventDefault());
kbd.addEventListener('click', e => {
  const b = e.target.closest('[data-ch]'); if (!b || !lastField || lastField.readOnly) return;
  const f = lastField, s = f.selectionStart ?? f.value.length, en = f.selectionEnd ?? f.value.length;
  f.value = f.value.slice(0, s) + b.dataset.ch + f.value.slice(en); f.selectionStart = f.selectionEnd = s + 1; f.focus();
  f.dispatchEvent(new Event('input', { bubbles: true }));
});

/* ---------- install as an app (PWA) ---------- */
var installEvt = null;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.top === window) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (/^#(account|about)$/.test(location.hash)) route(); });
function isStandalone() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;}
function installHtml() {
  if (isStandalone()) return '';
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<section class="page"><h2>Brezn als App</h2><p class="small">Leg Brezn auf deinen Startbildschirm: Es öffnet sich wie eine App, und Lektionen funktionieren auch ohne Internet.</p>
    ${installEvt ? '<button type="button" class="btn" data-install>App installieren</button>' : ios ? '<p class="small"><b>iPhone / iPad:</b> In Safari unten auf <b>Teilen</b> tippen → <b>Zum Home-Bildschirm</b>.</p>' : '<p class="small"><b>Android (Chrome):</b> Menü ⋮ → <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>.<br><b>Computer (Chrome / Edge):</b> Symbol rechts in der Adressleiste.</p>'}</section>`;
}
document.addEventListener('click', e => { if (e.target.closest('[data-install]') && installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; route(); }); } });

/* ---------- Fehler melden ---------- */
function reportForm(btn) {
  const item = btn.dataset.report, box = document.createElement('div');
  box.className = 'repbox';
  const canSend = !!(Sync.sb && Sync.user), mail = IMP.email;
  box.innerHTML = `<label class="small" for="rep-${item}"><b>Was stimmt nicht?</b> Zum Beispiel: Eine andere Antwort ist auch richtig, Tippfehler, Erklärung unklar.</label>
    <textarea id="rep-${item}" rows="3" maxlength="1000" placeholder="Deine Nachricht"></textarea>
    <div class="row"><button type="button" class="btn small" data-rep-send>${canSend ? 'Senden' : mail ? 'Per E-Mail senden' : 'Senden'}</button><button type="button" class="btn ghost small" data-rep-cancel>Abbrechen</button><span class="small muted" data-rep-msg></span></div>`;
  btn.replaceWith(box);
  const ta = box.querySelector('textarea'), msg = box.querySelector('[data-rep-msg]'); ta.focus();
  box.querySelector('[data-rep-cancel]').onclick = () => box.replaceWith(btn);
  box.querySelector('[data-rep-send]').onclick = async () => {
    const text = ta.value.trim(); if (text.length < 3) { msg.textContent = 'Bitte kurz beschreiben.'; return; }
    if (canSend) {
      msg.textContent = 'Wird gesendet …';
      const { error } = await Sync.sb.from('reports').insert({ user_id: Sync.user.id, item, message: text, page: location.hash.slice(1) });
      if (error) { msg.textContent = 'Konnte nicht gesendet werden: ' + error.message; return; }
      box.innerHTML = '<p class="small"><b>Danke!</b> Die Meldung ist angekommen.</p>';
    } else if (mail) {
      location.href = `mailto:${mail}?subject=${encodeURIComponent('Brezn: Fehler in ' + item)}&body=${encodeURIComponent(text + '\n\n(Seite: ' + location.hash + ')')}`;
      box.innerHTML = '<p class="small"><b>Danke!</b> Dein E-Mail-Programm öffnet sich.</p>';
    } else msg.innerHTML = 'Bitte <a href="#login">melde dich an</a>, um Fehler zu melden.';
  };
}
document.addEventListener('click', e => { const b = e.target.closest('[data-report]'); if (b) reportForm(b); });
async function mountReports() {
  const box = $app.querySelector('[data-reports]'); if (!box || !Sync.sb) return;
  const { data, error } = await Sync.sb.from('reports').select('id,item,message,page,created_at,done,user_id').order('created_at', { ascending: false }).limit(200);
  if (error) { box.innerHTML = `<p class="small muted">Noch keine Tabelle für Meldungen — führe <code>supabase/setup.sql</code> erneut aus. (${esc(error.message)})</p>`; return; }
  if (!data.length) { box.innerHTML = '<p class="small muted">Noch keine Meldungen.</p>'; return; }
  box.innerHTML = `<table class="adm"><thead><tr><th>Datum</th><th>Aufgabe</th><th>Meldung</th><th></th></tr></thead><tbody>${data.map(r => { const [id, i] = r.item.split('#'); const o = L[id] || TS[id]; const q = o && o.ex[+i];
    return `<tr${r.done ? ' class="muted"' : ''}><td class="small">${esc(new Date(r.created_at).toLocaleDateString('de-DE'))}</td><td class="small"><a href="#${L[id] ? 'lesson' : 'test'}-${esc(id)}">${esc(o ? o.title : id)}</a> · Nr. ${+i + 1}<br><span class="muted">${esc(q ? (q.q || q.s || '').replace(/<[^>]+>/g, '').slice(0, 70) : '')}</span></td><td>${esc(r.message)}</td><td>${r.done ? '✓' : `<button type="button" class="btn ghost small" data-rep-done="${r.id}">Erledigt</button>`}</td></tr>`; }).join('')}</tbody></table>`;
  box.querySelectorAll('[data-rep-done]').forEach(b => b.onclick = async () => { await Sync.sb.from('reports').update({ done: true }).eq('id', +b.dataset.repDone); mountReports(); });
}

window.addEventListener('hashchange', route);
route();
sbInit();
cloudInit(0);
}
