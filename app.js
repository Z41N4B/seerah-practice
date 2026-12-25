/* Learn the Seerah: home, the Seerah Song, daily practice and the player.
   The words are in lyrics.js. Settings and offline are in shell.js. */
'use strict';
const $ = id => document.getElementById(id);
const { icon, toast } = window.Seerah;
// One colour per section. White text is readable on every one of them.
const COLORS = ['#b3412e', '#a5560f', '#806000', '#2a7547', '#15706a', '#1f6a9a', '#4b4fa8', '#7a4e96', '#a8456a', '#5c6b1e'];
const color = i => COLORS[i % COLORS.length];
const SECTIONS = window.SECTIONS || [];
const BASE = window.LYRICS || {};
const KAABA = `<svg viewBox="0 0 32 32" aria-label="Kaaba"><path d="M5 10 16 6l11 4v15l-11 4-11-4z" fill="#1c1917"/><path d="M16 6v23" stroke="#44403c" stroke-width="1"/><path d="M5 13.5 16 17.5l11-4v2.6L16 20.1 5 16.1z" fill="#eab308"/><rect x="19" y="20.5" width="4" height="6" rx=".6" transform="skewY(-20)" transform-origin="21 23" fill="#ca8a04"/></svg>`;
const MADINAH = `<svg viewBox="0 0 32 32" aria-label="Madinah green dome"><path d="M16 2.5v4" stroke="#facc15" stroke-width="1.6"/><path d="M17.6 3.2a1.9 1.9 0 1 1-1.4-.9 1.5 1.5 0 1 0 1.4.9z" fill="#facc15"/><path d="M6.5 20c0-7 4.2-12.5 9.5-12.5S25.5 13 25.5 20z" fill="#16a34a"/><path d="M9 11.5c1.5-2.6 4-4 7-4" stroke="#4ade80" stroke-width="1.4" fill="none" stroke-linecap="round"/><rect x="5" y="20" width="22" height="3" rx="1" fill="#15803d"/><rect x="6" y="23" width="20" height="5.5" fill="#f5f5f4"/><path d="M10 28.5v-3a1.5 1.5 0 0 1 3 0v3M19 28.5v-3a1.5 1.5 0 0 1 3 0v3" fill="#a8a29e"/></svg>`;
const CHORUSES = [
  { key: 'chorus', name: 'La-ilaha-ill-Allah', icon: KAABA, file: '/clips/Chorus.mp3' },
  { key: 'salawat', name: 'Salawat', icon: MADINAH, file: '/clips/Salawat.mp3' },
];
// Extra chorus buttons placed inside a section, after a given line
const INSERTS = window.INSERTS || {};
const chorusOf = key => CHORUSES.find(c => c.key === key);
const fileFor = key => chorusOf(key)?.file || `/clips/Trim_Seerah_${key}.mp3`;
const nameFor = key => chorusOf(key)?.name || `Line ${key}`;
const sectionOf = key => SECTIONS.findIndex(s => +key >= s.from && +key <= s.to);

const lyric = key => (BASE[key] ?? '').trim();
const title = i => SECTIONS[i].title;
// Typed-in lyrics from the old grown-up mode are no longer used; tidy them away
try { localStorage.removeItem('seerahEdits'); } catch {}

// Lines the child has marked as learnt (kept in this browser)
let justToggled = null;
const load = (k, fallback) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch { return fallback; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const dayStr = (d = new Date()) => d.toLocaleDateString('en-CA');   // YYYY-MM-DD in the viewer's time zone
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return dayStr(d); };
const OLD_DAY = '2000-01-01';   // lines starred before the tracker existed count as long-learnt

// When each line was learnt: { "12": "2026-11-09", ... }
let learntAt = load('seerahLearntAt', null);
if (!learntAt) {
  learntAt = {};
  load('seerahLearnt', []).forEach(k => { learntAt[k] = OLD_DAY; });
}
let learnt = new Set(Object.keys(learntAt));
const saveLearnt = () => {
  [...learnt].forEach(k => { if (!learntAt[k]) learntAt[k] = dayStr(); });
  Object.keys(learntAt).forEach(k => { if (!learnt.has(k)) delete learntAt[k]; });
  store('seerahLearntAt', learntAt);
  store('seerahLearnt', [...learnt]);
  markNewDone();
};
const lineNumbers = i => { const s = SECTIONS[i], out = []; for (let n = s.from; n <= s.to; n++) out.push(String(n)); return out; };
const learntCount = i => lineNumbers(i).filter(k => learnt.has(k)).length;
const currentSection = () => { const m = location.hash.match(/^#section-(\d+)$/); return m && SECTIONS[+m[1] - 1] ? +m[1] - 1 : -1; };

// ---------- daily practice (like a hifdh tracker) ----------
// Each day: learn a few NEW lines, revise RECENT lines (learnt in the last week),
// and revise one rotating chunk of OLDER lines. Finishing all three keeps the streak going.
const ALL_LINES = SECTIONS.length ? lineNumbersRange(SECTIONS[0].from, SECTIONS[SECTIONS.length - 1].to) : [];
function lineNumbersRange(a, b) { const out = []; for (let n = a; n <= b; n++) out.push(String(n)); return out; }
const RECENT_DAYS = 7, OLD_CHUNK = 10;
let plan = Object.assign({ perDay: 2 }, load('seerahPlan', {}));
let log = load('seerahLog', {});   // { "2026-11-09": { new: true, recent: true, old: true } }
const savePlan = () => store('seerahPlan', plan);
const saveLog = () => store('seerahLog', log);
const TASK = { new: 'New lines', recent: 'Recent revision', old: 'Older revision' };

function todayPlan() {
  const today = dayStr(), weekAgo = daysAgo(RECENT_DAYS);
  const learntToday = ALL_LINES.filter(k => learntAt[k] === today);
  const notYet = ALL_LINES.filter(k => !learnt.has(k));
  const newLines = [...learntToday, ...notYet.slice(0, Math.max(0, plan.perDay - learntToday.length))];
  const recent = ALL_LINES.filter(k => learntAt[k] && learntAt[k] < today && learntAt[k] >= weekAgo);
  const older = ALL_LINES.filter(k => learntAt[k] && learntAt[k] < weekAgo);
  // Rotate through the older lines a chunk at a time: one chunk per day the older revision is done
  const chunks = Math.ceil(older.length / OLD_CHUNK);
  const doneBefore = Object.keys(log).filter(d => d < today && log[d].old).length;
  const c = chunks ? doneBefore % chunks : 0;
  const old = older.slice(c * OLD_CHUNK, c * OLD_CHUNK + OLD_CHUNK);
  const t = log[today] || {};
  return {
    newLines, recent, old,
    done: {
      new: !!t.new || newLines.length === 0,
      recent: !!t.recent || recent.length === 0,
      old: !!t.old || old.length === 0,
    },
    learntToday: learntToday.length,
  };
}
const dayComplete = d => { const t = log[d]; return !!(t && t.new && t.recent && t.old); };
function markTask(task) {
  const today = dayStr();
  log[today] = Object.assign({}, log[today], { [task]: true });
  // A task with nothing in it counts as done, so an empty day can still be completed
  const p = todayPlan();
  ['new', 'recent', 'old'].forEach(k => { if (p.done[k]) log[today][k] = true; });
  saveLog();
}
function markNewDone() {
  const p = todayPlan();
  if (p.newLines.length && p.newLines.every(k => learnt.has(k))) markTask('new');
}
function streak() {
  let n = 0, i = dayComplete(dayStr()) ? 0 : 1;
  while (dayComplete(daysAgo(i))) { n++; i++; }
  return n;
}
function bestStreak() {
  const days = Object.keys(log).filter(dayComplete).sort();
  let best = 0, run = 0, prev = null;
  days.forEach(d => {
    const gap = prev ? Math.round((new Date(d) - new Date(prev)) / 864e5) : 0;
    run = gap === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d;
  });
  return best;
}

// ---------- small helpers ----------
function esc(s) { return String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])); }
const seg = (items, now, attr) => items.map(([v, l]) => `<button type="button" data-${attr}="${v}" aria-pressed="${v === now}">${l}</button>`).join('');

let choosing = false, chosen = [];

// ---------- test yourself: show the words, only first letters, or nothing ----------
const WORDS = [['show', 'Show'], ['first', 'First letters'], ['hide', 'Hide']];
let words = 'show';
let peeked = new Set();   // lines shown for a moment while testing
const firstLetters = l => l.replace(/[\p{L}\p{M}]+(?:['’‘-][\p{L}\p{M}]+)*/gu, w => w[0] + '_'.repeat(Math.min(w.length - 1, 7)));
function wordsHtml(key, plain) {
  const text = lyric(key);
  if (!text) return esc(nameFor(key));
  const test = !plain && words !== 'show' && !chorusOf(key) && !peeked.has(key);
  return text.split('\n').map(l => {
    if (!test) return `<span class="ln" dir="auto">${esc(l)}</span>`;
    if (words === 'first') return `<span class="ln first" dir="auto">${esc(firstLetters(l))}</span>`;
    return `<span class="hid" style="width:${Math.min(100, Math.max(35, l.length * 1.6))}%"></span>`;
  }).join('') + (test && words === 'hide' ? '<span class="sr">Words hidden</span>' : '');
}
function setWords(w) { words = w; peeked = new Set(); refresh(); paintNp(true); }

// ---------- pages ----------
const PAGES = { '': renderHome, '#seerah-song': renderSongHub, '#today': renderToday, '#song': renderSong };
const TITLE = 'Learn the Seerah';
const homeTitle = document.title;
function draw() {
  const i = currentSection();
  if (i >= 0) return renderSection(i);
  (Object.hasOwn(PAGES, location.hash) ? PAGES[location.hash] : renderHome)();
}
function route(first) {
  choosing = false; chosen = []; peeked = new Set();
  const app = $('app'), i = currentSection();
  draw();
  const h1 = app.querySelector('h1');
  const home = i < 0 && !(location.hash && Object.hasOwn(PAGES, location.hash));
  document.title = home ? homeTitle : `${h1.textContent.trim()} – ${TITLE}`;
  const nav = home ? 'home' : location.hash === '#today' ? 'today' : 'song';
  document.querySelectorAll('.menu a').forEach(a => a.dataset.nav === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (first !== true) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
// Redraw the current page without jumping back to the top, keeping the keyboard where it was
function refresh() {
  const y = scrollY, a = document.activeElement, card = a?.closest?.('.line');
  const at = card && [...document.querySelectorAll('.line')].indexOf(card), cls = a?.classList.contains('star') ? '.star' : '.lineMain';
  const words = a?.closest?.('[data-words]') && a.dataset.w;
  draw();
  scrollTo(0, y);
  if (card) document.querySelectorAll('.line')[at]?.querySelector(cls)?.focus({ preventScroll: true });
  else if (words) $('app').querySelector(`[data-w="${words}"]`)?.focus({ preventScroll: true });
}
const page = (html, narrow = true) => { const app = $('app'); app.classList.toggle('narrow', narrow); app.innerHTML = html; };

// Where the learner was last: a song section, or a story in the Sahaba Timeline
function continueCard() {
  const last = load('seerahLast', null), story = load('sahabaLast', null);
  const got = ALL_LINES.filter(k => learnt.has(k)).length;
  if (story && /^[a-z-]+$/.test(story.slug || '') && story.at > (last?.at || 0) && story.page > 0 && story.page + 1 < story.of) {
    return { href: `/sahaba/#${story.slug}`, small: 'Carry on reading', big: story.name, x: `Page ${story.page + 1} of ${story.of}`, ic: 'book' };
  }
  let i = SECTIONS[last?.section] ? last.section : -1;
  if (i >= 0 && learntCount(i) === lineNumbers(i).length) i = -1;
  if (i < 0 && got) i = SECTIONS.findIndex((_, j) => learntCount(j) < lineNumbers(j).length);
  if (i >= 0) return { href: `#section-${i + 1}`, small: 'Carry on learning', big: title(i), x: `${learntCount(i)} of ${lineNumbers(i).length} lines learnt`, ic: 'play' };
  if (got) return { href: '#today', small: 'Every line learnt, mashaAllah', big: 'Keep revising', x: 'Today’s practice', ic: 'repeat' };
  return { href: '#section-1', small: 'Start here', big: 'Learn your first line', x: 'Section 1 · Introduction', ic: 'play' };
}

// Front page: a card for each part of the app. Add new links here.
function renderHome() {
  const total = ALL_LINES.length, got = ALL_LINES.filter(k => learnt.has(k)).length, c = continueCard();
  const nRead = Object.values(load('sahabaRead', {})).filter(v => v === 1).length;
  page(`
    <section class="hero">
      <div>
        <p class="eyebrow">The life of the Prophet ﷺ</p>
        <h1>Learn the Seerah</h1>
        <p class="sub">Learn about the life of the Prophet ﷺ and his Companions through song, poetry, stories and books</p>
      </div>
      <a class="cont" href="${c.href}"><span class="go">${icon(c.ic)}</span><span><small>${c.small}</small><b>${esc(c.big)}</b><span class="x">${esc(c.x)}</span></span></a>
    </section>
    <div class="cards two">
      ${todayCard()}
      <a class="card" href="#seerah-song" style="--c:var(--gold)"><span class="ic">${icon('music')}</span>
        <span><span class="t">The Seerah Song</span><span class="n">by Zain Bikha · ${got} of ${total} lines learnt</span><span class="bar"><i style="width:${100 * got / total}%"></i></span></span>${icon('right')}</a>
      <a class="card" href="/sahaba/" style="--c:var(--teal)"><span class="ic">${icon('people')}</span>
        <span><span class="t">Sahaba Timeline</span><span class="n">The lives of the Companions and those who followed them, on one timeline, with their stories${nRead ? ` · ${nRead} read` : ''}</span></span>${icon('right')}</a>
      <a class="card" id="pick" href="/sahaba/" style="--c:var(--rose)"><span class="ic">${icon('book')}</span>
        <span><span class="t">Today’s story</span><span class="n">Read about one Companion today</span></span>${icon('right')}</a>
    </div>
    <h2 class="label">Read and listen more</h2>
    <div class="cards two">
      <a class="card" href="https://www.youtube.com/playlist?list=PLF8wQ8_AW0Lzvh4GtJaIchfgKpnAdK7bx" target="_blank" rel="noopener" style="--c:var(--purple)"><span class="ic">${icon('scroll')}</span>
        <span><span class="t">An Arabic Seerah poem</span><span class="ar" lang="ar" dir="rtl">مَنْظُومَةُ الْمُنِيرَةِ فِي مُهِمِّ عِلْمِ السِّيرَةِ</span><span class="n">A short poem by Shaykh Dr Salih al-Usaymi. Watch the playlist on YouTube</span></span>${icon('out')}</a>
      <a class="card" href="https://www.kalamullah.com/Books/When%20The%20Moon%20Split.pdf" target="_blank" rel="noopener" style="--c:var(--navy)"><span class="ic">${icon('book')}</span>
        <span><span class="t">When the Moon Split</span><span class="n">Read the full story of the Seerah. Tap to download the book (PDF)</span></span>${icon('out')}</a>
      <a class="card" href="https://www.kalamullah.com/Books/ShamaailTirmidhi-ImamTirmidhi-IntroAndPage1-223.pdf" target="_blank" rel="noopener" style="--c:var(--green)"><span class="ic">${icon('book')}</span>
        <span><span class="t">Shama’il at-Tirmidhi</span><span class="n">The Prophet’s ﷺ character and appearance. Tap to download the book (PDF)</span></span>${icon('out')}</a>
      <a class="card" href="/sahaba/" style="--c:var(--orange)"><span class="ic">${icon('book')}</span>
        <span><span class="t">Where the stories come from</span><span class="n">Many are retold from this book:</span><span class="ar" lang="ar" dir="rtl">صُوَرٌ مِنْ حَيَاةِ الصَّحَابَةِ<br>تَأْلِيفُ الدُّكْتُور عَبْد الرَّحْمٰن رَأْفَت البَاشَا</span></span>${icon('right')}</a>
    </div>`, false);
  paintPick();
}
// A different story each day, from the ones not read yet
let people = null;
async function paintPick() {
  try {
    people ??= await (await fetch('/sahaba/people.json')).json();
    const el = $('pick'); if (!el) return;
    const R = load('sahabaRead', {}), left = people.filter(p => R[p.id] !== 1), from = left.length ? left : people;
    const n = Math.floor(new Date(dayStr() + 'T12:00').getTime() / 864e5), p = from[(n * 37) % from.length];
    el.href = `/sahaba/#${p.slug}`;
    el.querySelector('.t').textContent = p.name;
    el.querySelector('.n').textContent = 'Today’s story';
  } catch {}
}

// The Seerah Song: today's practice, choruses, sections and the whole song
function renderSongHub() {
  page(`
    <div class="pagehead"><p class="eyebrow">The life of the Prophet ﷺ, in song</p><h1>The Seerah Song</h1>
      <p>By Zain Bikha. Listen to each line, repeat it as many times as you like, and put the sections together until you know the whole poem by heart.</p>
      <div class="actions"><button class="btn" id="playSong">${icon('play')}Play the whole song</button><a class="btn quiet" href="#song">${icon('list')}See all the words</a></div></div>
    <div class="cards">${todayCard()}</div>
    <h2 class="label">Sections</h2>
    <div class="sections">${SECTIONS.map((s, i) => {
      const n = s.to - s.from + 1, got = learntCount(i);
      return `<a class="sec" href="#section-${i + 1}" style="--c:${color(i)}"><span class="num">${got === n ? icon('check') : i + 1}</span>
        <span><span class="t">${esc(s.title)}</span><span class="n">${got === n ? 'Learnt!' : got ? `${got} of ${n} lines learnt` : `Lines ${s.from}–${s.to}`}</span><span class="bar"><i style="width:${100 * got / n}%"></i></span></span></a>`;
    }).join('')}</div>
    <h2 class="label">Repeat with me!</h2>
    <div class="lines" id="choruses"></div>`, false);
  CHORUSES.forEach(c => $('choruses').append(lineCard(c.key)));
  $('playSong').onclick = playSong;
  paintPlaying();
}

// Summary of today's practice. Only tasks that have lines in them are counted.
function todayCard() {
  const p = todayPlan(), s = streak(), active = activeTasks(p), done = active.filter(k => p.done[k]).length, all = dayComplete(dayStr());
  return `<a class="card" href="#today" style="--c:var(--green)"><span class="ic">${icon(all ? 'check' : s ? 'flame' : 'sprout')}</span>
    <span><span class="t">${all ? 'Today’s practice is done!' : 'Today’s practice'}</span>
    <span class="n">${s ? `${s}-day streak` : 'Start your streak today'} · ${done} of ${active.length} ${active.length === 1 ? 'task' : 'tasks'} done</span></span>${icon('right')}</a>`;
}
const activeTasks = p => [['new', p.newLines], ['recent', p.recent], ['old', p.old]].filter(([, l]) => l.length).map(([k]) => k);

function weekStrip() {
  const names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'], full = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let html = '';
  for (let i = 6; i >= 0; i--) {
    const d = daysAgo(i), t = log[d] || {}, w = new Date(d + 'T12:00').getDay(), ok = dayComplete(d);
    const cls = ok ? 'full' : ['new', 'recent', 'old'].some(k => t[k]) ? 'part' : '';
    html += `<span class="${cls} ${i === 0 ? 'today' : ''}"><span aria-hidden="true">${names[w]}</span><span class="sr">${full[w]}: ${ok ? 'done' : cls ? 'started' : 'no practice'}</span><span class="dot">${ok ? icon('check') : ''}</span></span>`;
  }
  return `<div class="week">${html}</div>`;
}

function taskBox(key, ic, heading, help, keys, done) {
  if (!keys.length) return `<section class="box task later"><div class="head"><span class="ic">${icon(ic)}</span><div><h2>${heading}</h2><p>${help}</p></div></div></section>`;
  return `<section class="box task ${done ? 'ok' : ''}">
    <div class="head"><span class="ic">${icon(done ? 'check' : ic)}</span><div><h2>${heading}${done ? '<span class="sr"> (done)</span>' : ''}</h2><p>${help}</p></div></div>
    <div class="lines" id="task-${key}"></div>
    <div class="actions"><button class="btn" data-play="${key}">${icon('play')}Play ${keys.length > 1 ? `all ${keys.length}` : 'it'}</button>
      ${key !== 'new' ? `<button class="btn quiet" data-done="${key}" ${done ? 'disabled' : ''}>${done ? 'Done' : 'Mark as done'}</button>` : ''}</div></section>`;
}

const wordsRow = () => `<div class="testrow"><span>Test yourself</span><div class="seg" role="group" aria-label="Words" data-words>${seg(WORDS, words, 'w')}</div></div>`;

function renderToday() {
  const p = todayPlan(), s = streak(), total = ALL_LINES.length, got = ALL_LINES.filter(k => learnt.has(k)).length;
  const newHelp = p.newLines.length === 0 ? 'MashaAllah, every line is learnt! Keep revising.'
    : `Listen and repeat, then tap the star when you know each one (${Math.min(p.learntToday, p.newLines.length)} of ${p.newLines.length} done)`;
  page(`
    <div class="pagehead"><h1>Today’s Practice</h1></div>
    ${dayComplete(dayStr()) ? '<div class="box done">MashaAllah! Today’s practice is complete. See you tomorrow, in sha Allah!</div>' : ''}
    <div class="box"><div class="stats"><div><b>${s}</b><span>day streak</span></div><div><b>${bestStreak()}</b><span>best streak</span></div><div><b>${got}/${total}</b><span>lines learnt</span></div></div>
      ${weekStrip()}</div>
    ${p.recent.length || p.old.length ? wordsRow() : ''}
    ${taskBox('new', 'sprout', 'New lines', newHelp, p.newLines, p.done.new)}
    ${taskBox('recent', 'repeat', 'Recent revision', p.recent.length ? `Lines learnt in the last ${RECENT_DAYS} days. Play them through once.` : 'Lines you learn will come back here for a week of revision.', p.recent, p.done.recent)}
    ${taskBox('old', 'book', 'Older revision', p.old.length ? 'A different set of older lines each day, so nothing is forgotten.' : 'After a week, lines move here so you keep revising them.', p.old, p.done.old)}
    <div class="box plan"><span id="perLab">New lines each day</span><div class="seg" role="group" aria-labelledby="perLab">${seg([1, 2, 3, 5].map(n => [n, n]), plan.perDay, 'per')}</div></div>
    <p class="note">Your progress is saved on this phone or computer. You can save a copy in <button type="button" class="btn quiet" data-settings style="min-height:40px;padding:4px 14px">Settings</button></p>`);
  const lists = { new: p.newLines, recent: p.recent, old: p.old };
  Object.entries(lists).forEach(([k, keys]) => { const box = $('task-' + k); if (box) keys.forEach(key => box.append(lineCard(key))); });
  document.querySelectorAll('[data-play]').forEach(b => b.onclick = () => playList(lists[b.dataset.play], TASK[b.dataset.play]));
  document.querySelectorAll('[data-done]').forEach(b => b.onclick = () => { markTask(b.dataset.done); refresh(); });
  document.querySelectorAll('[data-per]').forEach(b => b.onclick = () => { plan.perDay = +b.dataset.per; savePlan(); refresh(); });
  paintPlaying();
}

// Whole song: every section in order, with the extra Salawat and La-ilaha-ill-Allah in their places
const songKeys = () => SECTIONS.flatMap((_, i) => sectionKeys(i));
const SONG = 'Whole song';
function playSong() { playList(songKeys(), SONG); }

// Page showing every lyric in order; the line being sung lights up and scrolls into view
function renderSong() {
  page(`<a class="backlink" href="#seerah-song">${icon('left')}The Seerah Song</a>
    <div class="pagehead"><h1>The Whole Song</h1><div class="actions"><button class="btn" id="playFromStart">${icon('play')}Play from the start</button></div></div>
    ${wordsRow()}<div id="songLines"></div>`);
  let p = 0;
  SECTIONS.forEach((s, i) => {
    const wrap = document.createElement('section');
    wrap.style.setProperty('--c', color(i));
    wrap.innerHTML = `<h2 class="songHead"><span class="num">${i + 1}</span>${esc(title(i))}</h2><div class="lines"></div>`;
    sectionKeys(i).forEach(k => {
      const card = lineCard(k), at = p++;
      card.dataset.pos = at;
      // Tapping a line in the song carries on singing the song from there
      card.querySelector('.lineMain').onclick = () => playList(songKeys(), SONG, at);
      wrap.querySelector('.lines').append(card);
    });
    $('songLines').append(wrap);
  });
  $('playFromStart').onclick = playSong;
  paintPlaying();
}

// The lines in a section, with any extra chorus buttons slotted in after their line
function sectionKeys(i) {
  const s = SECTIONS[i], keys = [];
  for (let n = s.from; n <= s.to; n++) { keys.push(String(n)); if (INSERTS[n]) keys.push(INSERTS[n]); }
  return keys;
}

function renderSection(i) {
  const s = SECTIONS[i], n = lineNumbers(i).length, got = learntCount(i), next = SECTIONS[i + 1];
  store('seerahLast', { section: i, at: Date.now() });
  page(`<a class="backlink" href="#seerah-song">${icon('left')}The Seerah Song</a>
    <div class="pagehead"><p class="eyebrow">Section ${i + 1} · Lines ${s.from}–${s.to}</p><h1>${esc(title(i))}</h1></div>
    ${got === n ? '<div class="box done">MashaAllah! You’ve learnt the whole section!</div>'
      : `<div class="box"><b>${got} of ${n}</b> lines learnt. Tap the star when you know a line.<span class="bar"><i style="width:${100 * got / n}%"></i></span></div>`}
    <div class="actions"><button class="btn" id="playAll">${icon('play')}Play whole section</button>
      <button class="btn quiet" id="choose" aria-pressed="${choosing}">${choosing ? (chosen.length ? `${icon('play')}Play my ${chosen.length}` : 'Tap lines to pick') : `${icon('plus')}Pick my lines`}</button></div>
    ${choosing ? `<div class="hint">Tap the lines you want, in the order you want. You can add La-ilaha-ill-Allah and Salawat too! Then press <b>Play my lines</b>. <button id="cancelPick">Cancel</button>
      ${chosen.length ? `<div class="picked">${chosen.map((k, j) => `<span class="pick">${j + 1}. ${esc(nameFor(k))}<button data-remove="${j}" aria-label="Remove ${esc(nameFor(k))}">${icon('close')}</button></span>`).join('')}</div>` : ''}</div>` : wordsRow()}
    <div class="lines" id="lines" style="--c:${color(i)}"></div>
    <h2 class="label">Repeat with me!</h2>
    <div class="lines" id="chorusLines"></div>
    ${next ? `<div class="nextNav"><a class="btn quiet" href="#section-${i + 2}">Next: ${esc(next.title)}${icon('right')}</a></div>` : ''}`);
  sectionKeys(i).forEach(k => $('lines').append(lineCard(k)));
  CHORUSES.forEach(c => $('chorusLines').append(lineCard(c.key)));
  $('playAll').onclick = () => playList(sectionKeys(i), title(i));
  $('choose').onclick = () => {
    if (choosing && chosen.length) { const mine = [...chosen]; choosing = false; chosen = []; renderSection(i); playList(mine, 'My lines'); return; }
    choosing = !choosing; renderSection(i); $('choose').focus();
  };
  $('cancelPick')?.addEventListener('click', () => { choosing = false; chosen = []; renderSection(i); $('choose').focus(); });
  document.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => { chosen.splice(+b.dataset.remove, 1); renderSection(i); $('choose').focus(); });
  paintPlaying();
}

function toggleStar(key) {
  if (learnt.has(key)) learnt.delete(key); else learnt.add(key);
  justToggled = key; setTimeout(() => { justToggled = null; }, 50);
  saveLearnt(); refresh(); paintNp();
}
const starLabel = key => `I know ${nameFor(key)}`;

function lineCard(key) {
  const c = chorusOf(key), on = learnt.has(key), card = document.createElement('div');
  card.className = 'line' + (key === justToggled ? ' pop' : '');
  card.dataset.key = key;
  const picks = chosen.map((k, j) => k === key ? j + 1 : 0).filter(Boolean);
  const testing = words !== 'show' && !c && !choosing;
  card.innerHTML = `<button type="button" class="lineMain">
      <span class="num ${c ? 'art' : ''}">${c ? c.icon : `<span class="sr">Line </span>${key}`}</span><span class="words">${wordsHtml(key, choosing)}</span></button>
    ${testing ? `<button type="button" class="iconbtn peek" aria-pressed="${peeked.has(key)}" aria-label="Show the words of line ${key}">${icon('eye')}</button>` : ''}
    <button type="button" class="iconbtn star ${on ? 'on' : ''}" aria-pressed="${on}" aria-label="${starLabel(key)}" title="${on ? 'Learnt! Tap to unmark' : 'Tap when you know this line'}">${icon('star')}</button>
    ${picks.length ? `<span class="cnt">${picks.join(', ')}</span>` : ''}`;
  card.querySelector('.lineMain').onclick = () => { if (choosing) { chosen.push(key); refresh(); } else playList([key], nameFor(key)); };
  card.querySelector('.star').onclick = () => toggleStar(key);
  const peek = card.querySelector('.peek');
  if (peek) peek.onclick = () => {
    const show = !peeked.has(key);
    if (show) peeked.add(key); else peeked.delete(key);
    card.querySelector('.words').innerHTML = wordsHtml(key); peek.setAttribute('aria-pressed', show);
  };
  return card;
}

// ---------- player ----------
const SPEEDS = [0.5, 0.75, 1, 1.25], EACH = [1, 2, 3, 5, 10];
const audio = new Audio();
audio.preservesPitch = true;
let list = [], pos = -1, listName = '', said = 0, loops = 0, gapTimer = null;
const opt = Object.assign({ speed: 1, each: 1, loop: true }, load('seerahPlayer', {}));
if (!SPEEDS.includes(opt.speed)) opt.speed = 1;
if (!EACH.includes(opt.each)) opt.each = 1;
const saveOpt = () => store('seerahPlayer', opt);
const current = () => pos >= 0 ? list[pos] : null;
const playing = () => !!gapTimer || !audio.paused;

function playList(keys, name, at = 0) {
  list = keys; pos = at; listName = name; loops = 0; said = 0;
  start(); buildNp();
}
function start() {
  clearTimeout(gapTimer); gapTimer = null;
  $('err').textContent = '';
  audio.src = fileFor(list[pos]);
  audio.defaultPlaybackRate = audio.playbackRate = opt.speed;
  audio.play().catch(() => {});
  // Fetch the next line early, so there is no wait between lines
  const next = list[pos + 1]; if (next) fetch(fileFor(next)).catch(() => {});
  setMedia(); paintPlaying();
}
function stop() {
  clearTimeout(gapTimer); gapTimer = null;
  audio.pause(); audio.removeAttribute('src'); audio.load();
  list = []; pos = -1; loops = 0; said = 0;
  if ('mediaSession' in navigator) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; }
  if ($('np').open) $('np').close();
  paintPlaying();
}
function jump(p) { if (!list.length) return; pos = (p + list.length) % list.length; said = 0; start(); }
const next = () => jump(pos + 1);
const prev = () => { if (audio.currentTime > 3) { said = 0; start(); } else jump(pos - 1); };
function toggle() {
  if (pos < 0) return;
  if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; audio.pause(); paintPlaying(); return; }
  if (audio.ended) { if (pos === list.length - 1 && list.length > 1) pos = 0; said = 0; start(); }
  else if (audio.paused) audio.play().catch(() => {}); else audio.pause();
}
// A short breath before a repeat. With the screen off there is no pause, because phones stop timers.
const again = fn => { if (document.hidden) return fn(); gapTimer = setTimeout(() => { gapTimer = null; fn(); }, 1000); paintPlaying(); };

audio.addEventListener('ended', () => {
  said++;
  if (said < opt.each) { again(start); return; }
  said = 0;
  if (pos < list.length - 1) { pos++; start(); return; }
  loops++;
  // Listening all the way through a revision list ticks that task off for today
  const task = Object.keys(TASK).find(k => TASK[k] === listName && k !== 'new');
  if (task && !(log[dayStr()] || {})[task]) { markTask(task); refresh(); }
  if (opt.loop) again(() => { pos = 0; start(); });
  paintPlaying();
});
let seeking = false;
audio.addEventListener('timeupdate', () => {
  const f = audio.duration ? audio.currentTime / audio.duration : 0;
  $('miniProg').style.width = 100 * f + '%';
  if (!seeking) $('npSeek').value = 1000 * f;
});
audio.addEventListener('error', () => {
  if (audio.getAttribute('src')) $('err').textContent = navigator.onLine ? 'Sorry, this line could not be played. Please try again.' : 'You are offline, and this line is not saved on this device yet.';
  paintPlaying();
});
['play', 'pause'].forEach(e => audio.addEventListener(e, () => paintPlaying()));

// Lock screen and headphone buttons
function setMedia() {
  if (!('mediaSession' in navigator)) return;
  const key = current();
  navigator.mediaSession.metadata = new MediaMetadata({ title: chorusOf(key)?.name || lyric(key).split('\n')[0], artist: 'Zain Bikha', album: 'The Seerah Song',
    artwork: [{ src: '/sahaba/icon-512.png', sizes: '512x512', type: 'image/png' }] });
}
if ('mediaSession' in navigator) {
  for (const [a, f] of [['play', toggle], ['pause', toggle], ['previoustrack', prev], ['nexttrack', next], ['stop', stop]]) { try { navigator.mediaSession.setActionHandler(a, f); } catch {} }
}

function paintPlaying() {
  const key = current(), on = playing(), onSongPage = !!$('songLines');
  document.querySelectorAll('.line').forEach(el => {
    // On the song page, light up the exact spot (La-ilaha-ill-Allah and Salawat appear more than once)
    const hit = (onSongPage && listName === SONG ? +el.dataset.pos === pos : el.dataset.key === key) && on;
    const was = el.classList.contains('playing');
    el.classList.toggle('playing', hit);
    if (hit) el.querySelector('.lineMain').setAttribute('aria-current', 'true'); else el.querySelector('.lineMain').removeAttribute('aria-current');
    if (onSongPage && hit && !was && !$('np').open) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('mini').hidden = !key;
  document.body.classList.toggle('playing-on', !!key);
  document.querySelectorAll('[data-toggle]').forEach(b => { const s = on ? 'pause' : 'play'; if (b.dataset.s !== s) { b.dataset.s = s; b.innerHTML = icon(s); b.setAttribute('aria-label', on ? 'Pause' : 'Play'); } });
  if ('mediaSession' in navigator && key) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
  if (!key) return;
  const line = lyric(key).split('\n')[0];
  $('miniWhat').textContent = words === 'show' || chorusOf(key) ? line : nameFor(key);
  $('miniSub').textContent = subtitle(key);
  $('miniPrev').hidden = $('miniNext').hidden = list.length < 2;
  paintNp();
}
const subtitle = key => gapTimer ? 'Again!' : [list.length > 1 && listName, nameFor(key), list.length > 1 && `${pos + 1} of ${list.length}`, opt.each > 1 && `time ${Math.min(said + 1, opt.each)} of ${opt.each}`, loops && `repeated ${loops}×`].filter(Boolean).join(' · ');

// ---------- full-screen player ----------
let npAt = -1;
function buildNp() { npAt = -1; if ($('np').open) paintNp(true); }
function paintNp(fresh) {
  if (!$('np').open || pos < 0) return;
  const key = current(), box = $('npLines');
  if (fresh === true || box.childElementCount !== list.length) {
    npAt = -1;
    box.innerHTML = list.map((k, i) => `<button type="button" class="nl" data-i="${i}">${wordsHtml(k)}</button>`).join('');
  }
  if (npAt !== pos) {
    box.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const el = box.children[pos]; el.setAttribute('aria-current', 'true');
    box.scrollTo({ top: el.offsetTop - box.offsetTop - (box.clientHeight - el.offsetHeight) / 2, behavior: npAt < 0 ? 'auto' : 'smooth' });
    npAt = pos;
  }
  const s = sectionOf(key);
  $('npName').textContent = list.length > 1 ? listName : s >= 0 ? title(s) : nameFor(key);
  $('npSub').textContent = subtitle(key).replace(listName + ' · ', '') || nameFor(key);
  $('npStar').classList.toggle('on', learnt.has(key)); $('npStar').setAttribute('aria-pressed', learnt.has(key)); $('npStar').setAttribute('aria-label', starLabel(key));
  $('npPrev').disabled = $('npNext').disabled = list.length < 2;
  $('npSpeed').innerHTML === '' && ($('npSpeed').innerHTML = seg(SPEEDS.map(v => [v, v + '×']), opt.speed, 'speed'), $('npEach').innerHTML = seg(EACH.map(v => [v, v + '×']), opt.each, 'each'), $('np').querySelector('[data-words]').innerHTML = seg(WORDS, words, 'w'));
  const mark = (id, attr, v) => id.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset[attr] === String(v)));
  mark($('npSpeed'), 'speed', opt.speed); mark($('npEach'), 'each', opt.each); mark($('np').querySelector('[data-words]'), 'w', words);
  $('npLoop').setAttribute('aria-pressed', opt.loop);
}
$('miniOpen').onclick = () => { $('np').showModal(); paintNp(true); $('np').querySelector('.playbtn').focus(); };
$('npClose').onclick = () => $('np').close();
$('npLines').onclick = e => {
  const b = e.target.closest('.nl'); if (!b) return;
  const i = +b.dataset.i, k = list[i];
  // While testing, the first tap on the line being played shows its words
  if (i === pos && words !== 'show' && !peeked.has(k)) { peeked.add(k); b.innerHTML = wordsHtml(k); return; }
  jump(i);
};
$('npSpeed').onclick = e => { const v = +e.target.dataset.speed; if (v) { opt.speed = v; audio.defaultPlaybackRate = audio.playbackRate = v; saveOpt(); paintNp(); } };
$('npEach').onclick = e => { const v = +e.target.dataset.each; if (v) { opt.each = v; said = 0; saveOpt(); paintPlaying(); } };
$('npLoop').onclick = () => { opt.loop = !opt.loop; saveOpt(); paintNp(); toast(opt.loop ? 'Keeps repeating' : 'Plays once, then stops'); };
$('npOptBtn').onclick = () => { const on = $('npOpts').classList.toggle('open'); $('npOptBtn').setAttribute('aria-expanded', on); npAt = -1; paintNp(); };
$('npStar').onclick = () => toggleStar(current());
$('npSeek').addEventListener('input', () => { seeking = true; });
$('npSeek').addEventListener('change', () => { seeking = false; if (audio.duration) audio.currentTime = audio.duration * $('npSeek').value / 1000; });
$('miniNext').onclick = $('npNext').onclick = next;
$('miniPrev').onclick = $('npPrev').onclick = prev;
$('miniStop').onclick = stop;
document.addEventListener('click', e => {
  if (e.target.closest('[data-toggle]')) toggle();
  const w = e.target.closest('[data-w]'); if (w) setWords(w.dataset.w);
});
// Keyboard: space plays and pauses, arrows change line
document.addEventListener('keydown', e => {
  if (pos < 0 || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('button,a,input,summary,.panel')) return;
  if (e.key === ' ') { e.preventDefault(); toggle(); }
  else if (e.key === 'ArrowRight') next();
  else if (e.key === 'ArrowLeft') prev();
});

window.addEventListener('hashchange', route);
// A new day, or progress changed in another tab: show the right numbers when coming back
window.addEventListener('storage', e => { if (/^seerah(Learnt|LearntAt|Log|Plan)$/.test(e.key || '') && pos < 0) location.reload(); });
let openedOn = dayStr();
document.addEventListener('visibilitychange', () => { if (!document.hidden && openedOn !== dayStr()) { openedOn = dayStr(); refresh(); } });
route(true);
