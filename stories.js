/* Home-page parts for the stories: today's story, bookmarks, learning paths, and questions that come back.
   The paths are in sahaba/paths.js. The stories are in sahaba/stories/. Loaded before app.js, which draws the pages. */
'use strict';
const PATHS = window.SAHABA_PATHS || [];
const pathOf = id => PATHS.find(p => p.id === id);
const readStories = () => load('sahabaRead', {}) || {};
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
// A story opened from here comes back here when it is closed (see closeStory in sahaba/timeline.js)
const storyLink = (p, from) => `/sahaba/?from=${from}#${p.slug}`;

let people = null;   // [{ id, slug, name, ar, q: number of quiz questions }]
async function loadPeople() {
  if (!people) { const r = await fetch('/sahaba/people.json'); if (!r.ok) throw new Error(r.status); people = await r.json(); }
  return people;
}
const storyJobs = {};
const loadStoryFile = id => storyJobs[id] ??= fetch(`/sahaba/stories/${id}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { delete storyJobs[id]; throw e; });
let artJob = null;
const loadPictures = () => artJob ??= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = '/sahaba/art.js'; s.onload = () => ok(window.SAHABA_ART); s.onerror = () => { artJob = null; s.remove(); no(new Error('art')); };
  document.head.append(s);
});

// ---------- today's story ----------
// sahabaToday: the story picked for today, so it stays the same all day. sahabaDays: the stories finished on each day.
const storyDays = () => { const d = load('sahabaDays', {}); return d && typeof d === 'object' ? d : {}; };
const readOn = d => { const l = storyDays()[d]; return Array.isArray(l) ? l : []; };
function storyStreak() {
  let n = 0, i = readOn(dayStr()).length ? 0 : 1;
  while (readOn(daysAgo(i)).length) { n++; i++; }
  return n;
}
function pickToday() {
  const day = dayStr(), was = load('sahabaToday', null);
  const same = was?.day === day && people.find(p => p.id === was.id);
  if (same) return same;
  const R = readStories(), left = people.filter(p => R[p.id] !== 1), from = left.length ? left : people;
  const n = Math.floor(new Date(day + 'T12:00').getTime() / 864e5), p = from[(n * 37) % from.length];
  store('sahabaToday', { day, id: p.id });
  return p;
}
const dayCard = () => `<a class="card day" id="pick" href="/sahaba/">
    <span class="pic" aria-hidden="true"></span>
    <span class="txt"><span class="eyebrow">Today’s story</span><span class="t">A new story every day</span><span class="n"></span><span class="foot"></span></span></a>`;
const readLevel = () => { try { return localStorage.getItem('sahabaLevel'); } catch { return null; } };   // saved as plain text, not JSON
function teaser(text) {
  const all = text.replace(/[^.!?]*[:,]\s*\{q\}/g, ' ').replace(/\s*\{q\}\s*/g, ' ').replace(/<[^>]+>/g, '').trim().split(/(?<=[.!?])\s+/);
  let out = '';
  for (const s of all) { if (out && (out + s).length > 150) break; out += (out ? ' ' : '') + s; }
  return out;
}
async function paintDay() {
  try {
    await loadPeople();
    const el = $('pick'); if (!el) return;
    const p = pickToday(), done = readOn(dayStr()).includes(p.id), s = storyStreak(), put = (q, t) => { el.querySelector(q).textContent = t; };
    el.href = storyLink(p, 'today'); el.classList.toggle('done', done);
    put('.t', p.name);
    el.querySelector('.foot').innerHTML = `<span class="go">${done ? icon('check') + 'Read today, mashaAllah!' : icon('book') + 'Read the story'}</span>${s > 1 ? `<span class="fire">${icon('flame')}${plural(s, 'day')} in a row</span>` : ''}`;
    const d = await loadStoryFile(p.id);
    if (!el.isConnected) return;
    put('.n', done ? 'A new story will be here tomorrow, in sha Allah.' : teaser(readLevel() === 'adult' ? d.cover.adult : d.cover.kid));
    const art = await loadPictures();
    if (el.isConnected) el.querySelector('.pic').innerHTML = art[d.cover.art || 'cover']();
  } catch {}
}

// ---------- bookmarks ----------
// sahabaMarks: [{ id, slug, name, page, title, at }], saved with the bookmark button in a story (sahaba/timeline.js)
const bookmarks = () => { const m = load('sahabaMarks', []); return Array.isArray(m) ? m.filter(x => x && /^[a-z0-9-]+$/.test(x.slug || '') && Number.isInteger(x.page)) : []; };
const markRow = m => `<li><a class="sec" href="/sahaba/?from=bookmarks&page=${m.page}#${m.slug}"><span class="num">${icon('bookmark')}</span>
    <span><span class="t">${esc(m.title || 'Page ' + (m.page + 1))}</span><span class="n">${esc(m.name || '')}</span></span></a><button type="button" class="iconbtn" data-unmark="${esc(m.id + '|' + m.page + '|' + m.title)}" aria-label="Remove the bookmark: ${esc(m.title || '')}">${icon('close')}</button></li>`;
function homeMarks() {
  const m = bookmarks();
  return m.length ? `<h2 class="label">Your bookmarks</h2><ul class="marks">${m.slice(0, 3).map(markRow).join('')}</ul>${m.length > 3 ? `<p class="allmarks"><a class="btn quiet" href="#bookmarks">${icon('bookmark')}See all ${m.length} bookmarks</a></p>` : ''}` : '';
}
function renderMarks() {
  const m = bookmarks();
  page(`<a class="backlink" href="#">${icon('left')}Home</a>
    <div class="pagehead"><h1>Your bookmarks</h1></div>
    ${m.length ? `<ul class="marks">${m.map(markRow).join('')}</ul>` : `<section class="box ask end"><h2>No bookmarks yet</h2><p>When you read a story, tap the bookmark at the top to keep your place.</p><div class="actions"><a class="btn" href="/sahaba/">Choose a story</a></div></section>`}`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-unmark]'); if (!b) return;
  store('sahabaMarks', bookmarks().filter(m => m.id + '|' + m.page + '|' + m.title !== b.dataset.unmark));
  toast('Bookmark removed'); refresh(); $('app').focus({ preventScroll: true });
});

// ---------- learning paths ----------
// sahabaPath: the path opened last. What is finished comes from the stories marked as read.
const pathDone = p => { const R = readStories(); return p.who.filter(id => R[id] === 1).length; };
const pathColor = p => color(PATHS.indexOf(p));
const barHtml = (n, of) => `<span class="bar"><i style="width:${100 * n / of}%"></i></span>`;
function pathCard() {
  const last = pathOf(load('sahabaPath', null)), n = last ? pathDone(last) : 0, on = last && n < last.who.length, full = PATHS.filter(p => pathDone(p) === p.who.length).length;
  return `<a class="card wide" href="${on ? `#path-${last.id}` : '#paths'}" style="--c:var(--rose)"><span class="ic">${icon('path')}</span>
    <span><span class="t">${on ? esc(last.title) : 'Learning paths'}</span><span class="n">${on ? `Learning path · ${n} of ${last.who.length} stories read` : `Short sets of stories to read in order${full ? ` · ${full} of ${PATHS.length} finished` : ''}`}</span>${on ? barHtml(n, last.who.length) : ''}</span>${icon('right')}</a>`;
}
function renderPaths() {
  page(`<a class="backlink" href="#">${icon('left')}Home</a>
    <div class="pagehead"><h1>Learning paths</h1><p>Each path is a short set of stories to read one after another. Not sure where to begin? Try the first one.</p></div>
    <div class="sections paths">${PATHS.map((p, i) => {
      const n = pathDone(p), all = p.who.length;
      return `<a class="sec" href="#path-${p.id}" style="--c:${pathColor(p)}"><span class="num">${n === all ? icon('check') : i + 1}</span>
        <span><span class="t">${esc(p.title)}</span><span class="n">${esc(p.about)}</span><span class="n"><b>${n === all ? 'Finished, mashaAllah!' : n ? `${n} of ${all} stories read` : plural(all, 'story', 'stories')}</b></span>${barHtml(n, all)}</span></a>`;
    }).join('')}</div>`, false);
}
function renderPath(p) {
  const R = readStories(), n = pathDone(p), all = p.who.length, nextId = p.who.find(id => R[id] !== 1);
  store('sahabaPath', p.id);
  page(`<a class="backlink" href="#paths">${icon('left')}Learning paths</a>
    <div class="pagehead"><h1>${esc(p.title)}</h1><p>${esc(p.about)}</p></div>
    <div class="pathbar" style="--c:${pathColor(p)}">${barHtml(n, all)}<b>${n} of ${all} stories read</b></div>
    ${n === all ? `<div class="box done">MashaAllah! You have read every story in this path.</div>` : ''}
    <ol class="steps" id="steps" style="--c:${pathColor(p)}"></ol>`);
  const paint = () => {
    const box = $('steps'); if (!box) return;
    box.innerHTML = p.who.map((id, i) => {
      const q = people.find(x => x.id === id); if (!q) return '';
      const read = R[id] === 1, now = id === nextId;
      return `<li><a class="sec ${read ? 'read' : now ? 'now' : ''}" href="${storyLink(q, 'path-' + p.id)}"><span class="num">${read ? icon('check') : i + 1}</span>
        <span><span class="t">${esc(q.name)}</span><span class="n">${read ? 'Read' : now ? (n ? 'Read this one next' : 'Begin with this one') : 'Not read yet'}</span></span>${q.ar ? `<span class="ar" lang="ar" dir="rtl">${esc(q.ar)}</span>` : ''}</a></li>`;
    }).join('');
  };
  if (people) paint();
  else loadPeople().then(paint, () => { if ($('steps')) $('steps').innerHTML = '<li class="note">The stories could not be loaded. Please check your connection.</li>'; });
}

// ---------- questions that come back ----------
/* sahabaQuiz: { q: { "bilal:0": [step, "2027-01-05"] }, day, n }
   Each question from a story you have read comes back after a few days. A right answer makes the wait longer, and a wrong one
   brings it back the next day. `day` and `n` count how many were answered today. */
const WAIT = [1, 3, 7, 16, 35, 90], PER_DAY = 5;
const inDays = n => daysAgo(-n);
function quizData() {
  const d = load('sahabaQuiz', {}) || {};
  const q = d.q && typeof d.q === 'object' ? d.q : {};
  return { q, day: dayStr(), n: d.day === dayStr() && d.n > 0 ? d.n : 0 };
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Questions ready now: first those whose day has come, then new ones. A story finished today waits until tomorrow.
function readyQuestions() {
  const R = readStories(), today = dayStr(), fresh = new Set(readOn(today)), D = quizData(), due = [], unseen = [];
  for (const p of people) {
    if (R[p.id] !== 1) continue;
    for (let i = 0; i < (p.q ?? 3); i++) {
      const k = `${p.id}:${i}`, s = D.q[k];
      if (Array.isArray(s)) { if (s[1] <= today) due.push([s[1], k]); } else if (!fresh.has(p.id)) unseen.push(k);
    }
  }
  due.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  return { due: due.map(x => x[1]), unseen };
}
// One question from each story before a second from any of them
function mixed(keys) {
  const by = {};
  shuffle(keys).forEach(k => { (by[k.split(':')[0]] ??= []).push(k); });
  const lists = shuffle(Object.values(by)), out = [];
  while (lists.some(l => l.length)) lists.forEach(l => { if (l.length) out.push(l.pop()); });
  return out;
}
const questionCard = () => `<a class="card" id="ask" href="#questions" style="--c:var(--orange)"><span class="ic">${icon('practice')}</span>
    <span><span class="t">Do you remember?</span><span class="n">Questions from the stories you have read</span></span>${icon('right')}</a>`;
async function paintAsk() {
  try {
    await loadPeople();
    const el = $('ask'); if (!el) return;
    const any = Object.values(readStories()).includes(1), { due, unseen } = readyQuestions(), n = quizData().n, more = Math.min(PER_DAY - n, due.length + unseen.length);
    el.querySelector('.n').textContent = !any ? 'Read a story, and its questions will come back here to help you remember it'
      : n >= PER_DAY ? 'Done for today. More tomorrow, in sha Allah'
      : more ? `${plural(more, 'question')} from stories you have read`
      : n ? 'Done for today' : 'Nothing to go over today';
    el.querySelector('.ic').innerHTML = icon(n && !(more > 0) ? 'check' : 'practice');
  } catch {}
}

let ask = null;   // the questions being asked now: { keys, at, right, item, order, picked }
async function startAsk(extra) {
  ask = null;
  await loadPeople();
  const room = extra ? PER_DAY : Math.max(0, PER_DAY - quizData().n), { due, unseen } = readyQuestions();
  ask = { keys: [...due, ...mixed(unseen)].slice(0, room), at: 0, right: 0, done: 0 };
  await loadAsk();
}
async function loadAsk() {
  const a = ask;
  a.item = null; a.picked = undefined;
  while (a.at < a.keys.length) {
    const [id, i] = a.keys[a.at].split(':');
    try {
      const d = await loadStoryFile(id), q = d.quiz?.[+i];
      if (q) { a.item = { id, name: d.name, q }; a.order = shuffle(q.o.map((_, n) => n)); return; }
    } catch { a.failed = true; }
    a.keys.splice(a.at, 1);   // the story could not be opened, or no longer has this question
  }
}
function answer(o) {
  const a = ask, k = a.keys[a.at], ok = o === a.item.q.a, D = quizData(), step = Array.isArray(D.q[k]) ? D.q[k][0] : 0;
  a.picked = o; a.done++; if (ok) a.right++;
  const now = ok ? Math.min(step + 1, WAIT.length - 1) : 0;
  D.q[k] = [now, inDays(WAIT[now])]; D.n++;
  store('sahabaQuiz', D);
}
const askHead = () => `<a class="backlink" href="#">${icon('left')}Home</a><div class="pagehead"><h1>Do you remember?</h1></div>`;
function renderQuestions() {
  if (ask?.day !== dayStr() || !ask.item) {
    page(`${askHead()}<p class="note" role="status">Getting your questions…</p>`);
    beginAsk(false);
    return;
  }
  drawAsk();
}
async function beginAsk(extra) {
  try { await startAsk(extra); ask.day = dayStr(); } catch { ask = { day: dayStr(), keys: [], at: 0, right: 0, done: 0, failed: true }; }
  if (location.hash === '#questions') drawAsk();
}
function drawAsk() {
  const a = ask;
  if (!a.item) return drawAskEnd();
  const { q, name, id } = a.item, told = a.picked !== undefined, ok = a.picked === q.a, p = people.find(x => x.id === id);
  page(`${askHead()}
    <div class="pathbar" style="--c:var(--gold)">${barHtml(a.at + (told ? 1 : 0), a.keys.length)}<b>${a.at + 1} of ${a.keys.length}</b></div>
    <section class="box ask" aria-labelledby="askQ">
      <p class="eyebrow">From the story of ${esc(name)}</p>
      <h2 id="askQ" tabindex="-1">${q.q}</h2>
      <div class="opts">${a.order.map(o => {
        const cls = !told ? '' : o === q.a ? 'right' : o === a.picked ? 'wrong' : 'off';
        return `<button type="button" class="opt ${cls}" data-o="${o}" ${told ? 'disabled' : ''}><span>${q.o[o]}</span>${cls === 'right' ? icon('check') : cls === 'wrong' ? icon('close') : ''}</button>`;
      }).join('')}</div>
      <div role="status" id="askSay">${told ? `<p class="say"><b>${ok ? 'Yes, that’s right!' : `Not this time. The answer is: ${q.o[q.a]}.`}</b> ${q.why || ''}</p>` : ''}</div>
      ${told ? `<div class="actions"><button class="btn" id="askNext" type="button">${a.at + 1 < a.keys.length ? 'Next question' : 'Finish'}${icon('right')}</button>${ok ? '' : `<a class="btn quiet" href="${storyLink(p, 'questions')}">${icon('book')}Read the story again</a>`}</div>` : ''}
    </section>`);
  $('app').querySelectorAll('[data-o]').forEach(b => b.onclick = () => { answer(+b.dataset.o); drawAsk(); $('askNext').focus({ preventScroll: true }); $('askNext').scrollIntoView({ block: 'nearest' }); });
  if (told) $('askNext').onclick = async () => { a.at++; await loadAsk(); if (ask !== a || location.hash !== '#questions') return; drawAsk(); scrollTo(0, 0); ($('askQ') || $('app')).focus({ preventScroll: true }); };
}
function drawAskEnd() {
  const a = ask, any = Object.values(readStories()).includes(1), ready = people ? readyQuestions() : { due: [], unseen: [] }, more = ready.due.length + ready.unseen.length;
  const say = a.done ? [`You remembered ${a.right} of ${a.done}${a.right === a.done ? ', mashaAllah!' : '.'}`, a.right === a.done ? 'These will come back in a few days or more.' : 'The ones you missed will come back tomorrow. The others will wait longer.']
    : a.failed ? ['The questions could not be loaded', 'Please check your connection and try again.']
    : !any ? ['Read a story first', 'When you have read a story, its questions come back here from the next day. They help you remember it.']
    : quizData().n ? ['Done for today', 'More questions will be ready tomorrow, in sha Allah.']
    : readOn(dayStr()).length ? ['Ready tomorrow', 'The questions from the story you read today will be here tomorrow, in sha Allah.']
    : ['Nothing to go over today', 'You are up to date. Read another story to get more questions.'];
  page(`${askHead()}<section class="box ask end"><h2>${say[0]}</h2><p>${say[1]}</p>
    <div class="actions">${more && any && !a.failed ? `<button class="btn quiet" id="askMore" type="button">${icon('repeat')}Ask me more</button>` : ''}<a class="btn" href="${any ? '#' : '#paths'}">${any ? 'Back to home' : 'Choose a story'}</a></div></section>`);
  if ($('askMore')) $('askMore').onclick = () => beginAsk(true);
}
