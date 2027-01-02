/* Shared by every page: settings (look, install, offline, backup), sharing, short messages, and the service worker. */
(function(){
  'use strict';
  const PREFIX = /^(seerah|sahaba)[A-Za-z]+$/;
  const read = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? f; } catch { return f; } };
  const icon = n => `<svg class="i" aria-hidden="true"><use href="/icons.svg#${n}"/></svg>`;

  let toastTimer;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); }
    // An open dialog covers the page, so the message goes inside it
    ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(t);
    t.hidden = false; t.textContent = msg;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3500);
  }

  async function share(title, url) {
    const full = new URL(url, location.origin).href;
    if (navigator.share) { try { await navigator.share({ title, url: full }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(full); toast('Link copied'); } catch { toast(full); }
  }

  // ---------- look ----------
  function setTheme(t) {
    const r = document.documentElement;
    if (t === 'light' || t === 'dark') r.dataset.theme = t; else delete r.dataset.theme;
    try { if (r.dataset.theme) localStorage.setItem('seerahTheme', t); else localStorage.removeItem('seerahTheme'); } catch {}
    paintBar();
  }
  const paintBar = () => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.body).backgroundColor);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintBar);
  window.addEventListener('storage', e => { if (e.key === 'seerahTheme') setTheme(e.newValue); });

  // ---------- backup: every saved key, in one small file ----------
  function backup() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (PREFIX.test(k)) data[k] = localStorage.getItem(k); }
    const blob = new Blob([JSON.stringify({ app: 'learn-the-seerah', version: 1, saved: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `seerah-progress-${new Date().toLocaleDateString('en-CA')}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    toast('Progress file saved');
  }
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  /* Restoring only ever adds: lines, days and stories already on this device are kept. */
  function restore(text) {
    const file = JSON.parse(text);
    if (file?.app !== 'learn-the-seerah' || !isObj(file.data)) throw new Error('not ours');
    const get = k => { try { return JSON.parse(file.data[k]); } catch { return null; } };
    const put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    let at = get('seerahLearntAt');
    if (!isObj(at)) { at = {}; const old = get('seerahLearnt'); if (Array.isArray(old)) old.forEach(k => { at[k] = '2000-01-01'; }); }
    let mine = read('seerahLearntAt', null);
    if (!isObj(mine)) { mine = {}; const old = read('seerahLearnt', []); if (Array.isArray(old)) old.forEach(k => { mine[k] = '2000-01-01'; }); }
    for (const [k, d] of Object.entries(at)) if (/^(\d{1,3}|chorus|salawat)$/.test(k) && DAY.test(d) && !mine[k]) mine[k] = d;
    put('seerahLearntAt', mine); put('seerahLearnt', Object.keys(mine));
    const log = read('seerahLog', {}), theirs = get('seerahLog');
    if (isObj(theirs)) for (const [d, t] of Object.entries(theirs)) if (DAY.test(d) && isObj(t)) { log[d] = log[d] || {}; for (const x of ['new', 'recent', 'old']) if (t[x] === true) log[d][x] = true; }
    put('seerahLog', log);
    const reads = read('sahabaRead', {}), r2 = get('sahabaRead');
    if (isObj(r2)) for (const [k, v] of Object.entries(r2)) if (/^[a-z0-9-]+$/.test(k) && v === 1) reads[k] = 1;
    put('sahabaRead', reads);
    const days = read('sahabaDays', {}), d2 = get('sahabaDays');
    if (isObj(d2)) for (const [d, l] of Object.entries(d2)) if (DAY.test(d) && Array.isArray(l)) days[d] = [...new Set([...(Array.isArray(days[d]) ? days[d] : []), ...l.filter(x => /^[a-z0-9-]+$/.test(x))])];
    put('sahabaDays', days);
    const quiz = read('sahabaQuiz', {}), z2 = get('sahabaQuiz');
    if (isObj(z2?.q)) {
      if (!isObj(quiz.q)) quiz.q = {};
      for (const [k, v] of Object.entries(z2.q)) if (/^[a-z0-9-]+:\d$/.test(k) && Array.isArray(v) && Number.isInteger(v[0]) && v[0] >= 0 && v[0] < 6 && DAY.test(v[1]) && !quiz.q[k]) quiz.q[k] = [v[0], v[1]];
      put('sahabaQuiz', quiz);
    }
    const marks = read('sahabaMarks', []), m2 = get('sahabaMarks'), same = (a, b) => a.id === b.id && a.page === b.page && a.title === b.title;
    if (Array.isArray(m2)) {
      const mine = Array.isArray(marks) ? marks.filter(isObj) : [];
      for (const m of m2) if (isObj(m) && /^[a-z0-9-]+$/.test(m.id) && /^[a-z0-9-]+$/.test(m.slug) && Number.isInteger(m.page) && m.page >= 0 && m.page < 1000 && !mine.some(x => same(x, m)))
        mine.push({ id: m.id, slug: m.slug, name: String(m.name || ''), page: m.page, title: String(m.title || ''), at: Number(m.at) || 0 });
      put('sahabaMarks', mine.slice(0, 50));
    }
    const path = get('sahabaPath');
    if (!localStorage.getItem('sahabaPath') && /^[a-z-]+$/.test(path || '')) put('sahabaPath', path);
    const plan = get('seerahPlan');
    if (!localStorage.getItem('seerahPlan') && isObj(plan) && [1, 2, 3, 5].includes(plan.perDay)) put('seerahPlan', { perDay: plan.perDay });
  }

  // ---------- install and offline ----------
  let installEvent = null;
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; paintSettings(); });
  window.addEventListener('appinstalled', () => { installEvent = null; paintSettings(); toast('App installed'); });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
    window.addEventListener('load', async () => {
      try {
        await navigator.serviceWorker.register('/sw.js', { scope: '/' });
        // The Sahaba Timeline used to have its own service worker. The one for the whole site takes over.
        const old = await navigator.serviceWorker.getRegistration('/sahaba/');
        if (old && new URL(old.scope).pathname === '/sahaba/') await old.unregister();
      } catch {}
    });
  }

  async function saveAll(kind, btn, bar) {
    btn.disabled = true; bar.hidden = false; bar.value = 0;
    let failed = 0;
    try {
      const { clips, stories } = await (await fetch('/offline.json')).json();
      const [name, list] = kind === 'song' ? ['seerah-clips-v1', clips] : ['seerah-pages', stories];
      const cache = await caches.open(name);
      bar.max = list.length;
      const queue = [...list];
      await Promise.all(Array.from({ length: 6 }, async () => {
        for (let u; (u = queue.shift());) {
          try { if (!(await cache.match(u))) { const r = await fetch(u); if (!r.ok) throw 0; await cache.put(u, r); } } catch { failed++; }
          bar.value++;
        }
      }));
      if (failed) throw 0;
      await navigator.storage?.persist?.();
      toast(kind === 'song' ? 'The song is saved for offline' : 'The stories are saved for offline');
    } catch { toast(failed ? `${failed} files could not be saved. Please try again.` : 'Could not save. Please check your connection.'); }
    bar.hidden = true; btn.disabled = false; paintSettings();
  }
  async function savedAll(kind) {
    try {
      const { clips, stories } = await (await fetch('/offline.json')).json();
      const cache = await caches.open(kind === 'song' ? 'seerah-clips-v1' : 'seerah-pages');
      const have = new Set((await cache.keys()).map(r => decodeURI(new URL(r.url).pathname)));
      return (kind === 'song' ? clips : stories).every(u => have.has(u));
    } catch { return false; }
  }

  // ---------- settings panel ----------
  let dlg = null;
  function openSettings() {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'panel'; dlg.setAttribute('aria-labelledby', 'setTitle'); dlg.setAttribute('closedby', 'any');
      dlg.innerHTML = `
        <div class="panelhead"><h1 id="setTitle">Settings</h1><form method="dialog"><button class="iconbtn" aria-label="Close settings">${icon('close')}</button></form></div>
        <h2>Look</h2>
        <div class="seg" role="group" aria-label="Look">${[['', 'Same as device'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button type="button" data-theme-pick="${v}">${l}</button>`).join('')}</div>
        <section id="setInstall"><h2>Keep it on your home screen</h2><p id="installText"></p><button type="button" class="btn" id="installBtn">${icon('save')}Install the app</button></section>
        <section id="setOffline"><h2>Use it without internet</h2><p>Anything you open is kept on this device. Or save everything now.</p>
          <div class="row"><button type="button" class="btn quiet" data-save="song"></button><button type="button" class="btn quiet" data-save="stories"></button></div>
          <progress id="saveBar" value="0" max="1" aria-label="Saving" hidden></progress></section>
        <h2>Your progress</h2>
        <p>Your stars, streak and read stories are kept only in this browser. Save a file to keep them safe or move them to another device.</p>
        <div class="row"><button type="button" class="btn quiet" id="backupBtn">Save my progress</button><button type="button" class="btn quiet" id="restoreBtn">Bring back progress</button></div>
        <input type="file" id="restoreFile" accept="application/json,.json" hidden>`;
      document.body.append(dlg);
      dlg.querySelectorAll('[data-theme-pick]').forEach(b => b.onclick = () => { setTheme(b.dataset.themePick); paintSettings(); });
      dlg.querySelectorAll('[data-save]').forEach(b => b.onclick = () => saveAll(b.dataset.save, b, dlg.querySelector('#saveBar')));
      dlg.querySelector('#installBtn').onclick = async () => { const e = installEvent; if (!e) return; installEvent = null; e.prompt(); await e.userChoice; paintSettings(); };
      dlg.querySelector('#backupBtn').onclick = backup;
      const file = dlg.querySelector('#restoreFile');
      dlg.querySelector('#restoreBtn').onclick = () => file.click();
      file.onchange = async () => {
        const f = file.files[0]; file.value = '';
        if (!f) return;
        try { restore(await f.text()); toast('Progress added'); setTimeout(() => location.reload(), 900); }
        catch { toast('That is not a progress file from this app'); }
      };
      lightDismiss(dlg);
    }
    paintSettings(); dlg.showModal();
  }
  async function paintSettings() {
    if (!dlg) return;
    const t = document.documentElement.dataset.theme || '';
    dlg.querySelectorAll('[data-theme-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.themePick === t));
    dlg.querySelector('#installBtn').hidden = !installEvent;
    dlg.querySelector('#setInstall').hidden = installed();
    dlg.querySelector('#installText').textContent = installEvent ? 'Open it like any other app, full screen.'
      : /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        ? 'In Safari, tap the Share button, then “Add to Home Screen”. The app keeps its own progress, so save your progress first and bring it back there.'
        : 'Open your browser’s menu and choose “Install app” or “Add to Home screen”.';
    dlg.querySelector('#setOffline').hidden = !('caches' in window) || !navigator.serviceWorker;
    for (const [k, label] of [['song', 'Save the song (16 MB)'], ['stories', 'Save the stories (3 MB)']]) {
      const b = dlg.querySelector(`[data-save="${k}"]`), done = await savedAll(k);
      b.innerHTML = done ? `${icon('check')}${k === 'song' ? 'Song' : 'Stories'} saved` : label; b.disabled = done;
    }
  }

  /* Click outside to close, for browsers without closedby (Safari) */
  function lightDismiss(d) {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = e => { const r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    let down = false;
    d.addEventListener('pointerdown', e => { down = outside(e); });
    d.addEventListener('pointerup', e => { if (down && outside(e)) d.close(); });
  }

  /* A story was finished, or marked as read: remember the day, for the days in a row on the home page. */
  function storyDone(id) {
    const d = new Date().toLocaleDateString('en-CA'), days = read('sahabaDays', {}), list = Array.isArray(days[d]) ? days[d] : [];
    if (list.includes(id)) return;
    days[d] = [...list, id];
    try { localStorage.setItem('sahabaDays', JSON.stringify(days)); } catch {}
  }

  window.Seerah = { storyDone, icon, toast, share, openSettings, lightDismiss, restore };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-settings]')) openSettings();
    const s = e.target.closest('[data-share]');
    if (s) share(s.dataset.title || document.title, s.dataset.share);
  });
  paintBar();
})();
