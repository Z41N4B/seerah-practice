/* A story on its own page: reading level and "I have read this", shared with the timeline. */
(function(){
  const root = document.documentElement, id = document.querySelector('main').dataset.id, btn = document.getElementById('readBtn');
  const reads = () => { try { return JSON.parse(localStorage.getItem('sahabaRead') || '{}') || {}; } catch { return {}; } };
  const paint = () => {
    document.querySelectorAll('[data-lvl]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.lvl === 'adult') === (root.dataset.level === 'adult')));
    if (!btn) return;
    const on = reads()[id] === 1;
    btn.setAttribute('aria-pressed', on); btn.textContent = on ? '✓ I have read this story · tap to unmark' : 'Mark this story as read';
  };
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-lvl]'); if (!l) return;
    root.dataset.level = l.dataset.lvl; try { localStorage.setItem('sahabaLevel', l.dataset.lvl); } catch {}
    paint();
  });
  if (btn) btn.onclick = () => { const r = reads(); if (r[id] === 1) delete r[id]; else { r[id] = 1; window.Seerah?.storyDone(id); } try { localStorage.setItem('sahabaRead', JSON.stringify(r)); } catch {} paint(); };
  paint();
})();
