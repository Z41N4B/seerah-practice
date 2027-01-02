/* Makes the files that come from the stories. Run it after changing a person or a story:

     node tools/build.mjs

   Reads:  sahaba/people.js, sahaba/paths.js, sahaba/art.js, sahaba/stories/<id>.json, tools/prophet.mjs, clips/
   Writes: sahaba/<name>/index.html (a page to share for each story), sahaba/stories/index.html (list of stories),
           sahaba/stories/prophet.json, sahaba/people.json, offline.json and sitemap.xml
   Do not edit those by hand: the next run replaces them. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import prophetStory from './prophet.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = p => path.join(root, p);
const read = p => fs.readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const SITE = 'https://seerah.ummahapps.ai';
const today = new Date().toLocaleDateString('en-CA');
const changed = new Set();
function write(p, text) {
  if (fs.existsSync(at(p)) && read(p) === text) return;
  fs.mkdirSync(path.dirname(at(p)), { recursive: true });
  fs.writeFileSync(at(p), text); changed.add(p);
}

// ---------- read everything ----------
const ctx = { window: {} };
vm.runInNewContext(read('sahaba/people.js') + read('sahaba/art.js'), ctx);
const { SAHABA: { PEOPLE, GROUPS, FATHERS }, SAHABA_ART: ART } = ctx.window;
const STORY = {};
for (const p of PEOPLE) if (!p.prophet) STORY[p.id] = JSON.parse(read(`sahaba/stories/${p.id}.json`));
const problems = [];
const slugs = PEOPLE.map(p => p.slug);
slugs.forEach((s, i) => { if (!s || s === 'stories' || slugs.indexOf(s) !== i) problems.push(`Two people share the address "${s}"`); });
for (const [id, d] of Object.entries(STORY)) for (const a of [d.cover.art, ...d.scenes.map(s => s.art)]) if (a && !ART[a]) problems.push(`${id}: no picture called ${a}`);
for (const [id, d] of Object.entries(STORY)) for (const q of d.quiz || []) if (!q.q || !q.why || !q.o?.[q.a]) problems.push(`${id}: the quiz question "${q.q}" has no answer or no reason`);
const pathCtx = { window: {} };
vm.runInNewContext(read('sahaba/paths.js'), pathCtx);
for (const p of pathCtx.window.SAHABA_PATHS) for (const id of p.who) if (!STORY[id]) problems.push(`Learning path ${p.id}: no person called ${id}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const prophet = prophetStory(STORY);
write('sahaba/stories/prophet.json', JSON.stringify(prophet, null, 1) + '\n');
write('sahaba/people.json', JSON.stringify(PEOPLE.filter(p => !p.prophet).map(p => ({ id: p.id, slug: p.slug, name: p.en, ar: p.ar, q: STORY[p.id].quiz?.length || 0 }))) + '\n');

// ---------- a page for each story ----------
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = n => `<svg class="i" aria-hidden="true"><use href="/icons.svg#${n}"/></svg>`;
const label = v => v < 0 ? `${-v} BH` : v === 0 ? 'the year of the Hijra' : `${v} AH`;
const quote = q => `<div class="quote">${q.ar ? `<div class="ar" lang="ar" dir="rtl">${q.ar}</div>` : ''}<div class="qen">“${q.en}”</div><small>${q.by}</small></div>`;
// A {q} in the text is where the next quote goes. Any quote the text does not place comes at the end.
function withQuotes(text, quotes = []) {
  const parts = String(text).split('{q}');
  return parts.map((t, i) => (t.trim() ? `<p class="stext">${t.trim()}</p>` : '') + (i < parts.length - 1 && quotes[i] ? quote(quotes[i]) : '')).join('') + quotes.slice(parts.length - 1).map(quote).join('');
}
const both = x => `<div class="kid">${withQuotes(x.kid, x.quotes)}</div><div class="adult">${withQuotes(x.adult, x.quotes)}</div>`;
const short = (t, n) => { t = t.replace(/\s*\{q\}\s*/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…'; };
const HEADER = `<header class="top">
  <a class="brand" href="/#"><img src="/favicon.svg" alt="" width="36" height="36">Learn the Seerah</a>
  <nav class="menu" aria-label="Main">
    <a href="/#" data-nav="home"><svg class="i" aria-hidden="true"><use href="/icons.svg#home"/></svg>Home</a>
    <a href="/#seerah-song" data-nav="song"><svg class="i" aria-hidden="true"><use href="/icons.svg#music"/></svg>Song</a>
    <a href="/#today" data-nav="today"><svg class="i" aria-hidden="true"><use href="/icons.svg#practice"/></svg>Practice</a>
    <a href="/sahaba/" data-nav="sahaba" aria-current="page"><svg class="i" aria-hidden="true"><use href="/icons.svg#people"/></svg>Companions</a>
  </nav>
  <button class="iconbtn" type="button" data-settings aria-label="Settings"><svg class="i" aria-hidden="true"><use href="/icons.svg#settings"/></svg></button>
</header>`;
const head = (title, desc, url, extra = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/sahaba/apple-touch-icon.png">
<meta name="theme-color" content="#f7f2e9">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Ummah Apps">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script src="/theme.js"></script>
${extra}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Nunito:wght@400;600;700&family=Amiri:wght@400;700&display=swap">
<link rel="stylesheet" href="/shell.css">
<link rel="stylesheet" href="/sahaba/timeline.css">
</head>
<body>
${HEADER}
`;

PEOPLE.forEach((p, n) => {
  const d = p.prophet ? prophet : STORY[p.id], url = `/sahaba/${p.slug}/`;
  const desc = short(d.cover.adult, 155), title = `${d.name}: life and story – Sahaba Timeline`;
  const f = FATHERS[p.id], before = PEOPLE[n - 1], after = PEOPLE[n + 1];
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: d.name, description: desc, url: SITE + url, inLanguage: 'en', isAccessibleForFree: true,
    about: { '@type': 'Person', name: p.en, alternateName: p.ar }, isPartOf: { '@id': `${SITE}/sahaba/#timeline` }, publisher: { '@type': 'Organization', '@id': 'https://ummahapps.ai/#org', name: 'Ummah Apps', url: 'https://ummahapps.ai/' } };
  write(`sahaba/${p.slug}/index.html`, head(title, desc, url, `<script>try{if(localStorage.getItem('sahabaLevel')==='adult')document.documentElement.dataset.level='adult'}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
`) + `<main class="storypage" data-id="${p.id}">
<a class="crumb" href="/sahaba/">${icon('left')}Sahaba Timeline</a>
<div class="art">${ART[d.cover.art || 'cover']()}</div>
<h1>${d.name}</h1>
<div class="ar name" lang="ar" dir="rtl">${d.ar} <span class="rad">${d.rad || 'رضي الله عنه'}</span></div>
<p class="meta">${p.prophet ? '' : `${f && f.n ? `${p.fem ? 'Daughter' : 'Son'} of ${f.n} · ` : ''}${GROUPS[p.g].label} · `}Born about ${label(p.born)}, died ${p.dApprox ? 'about ' : ''}${label(p.died)}</p>
<div class="ctl"><a class="btn" href="/sahaba/#${p.slug}">${icon('book')}${p.prophet ? 'Open with pictures' : 'Open with pictures and quiz'}</a>
<button class="btn quiet" type="button" data-share="${url}" data-title="${esc(d.name)}">${icon('share')}Share</button>
<div class="levels" role="group" aria-label="Reading level"><button type="button" data-lvl="kid" aria-pressed="true">Little ones</button><button type="button" data-lvl="adult" aria-pressed="false">Grown-ups</button></div></div>
${both(d.cover)}
${d.scenes.map(s => (s.parts || [s]).map(x => `<section><h2 class="sh">${x.title}</h2><div class="pills"><span class="pill">${x.when}</span>${s.from ? `<span class="pill">From <a href="/sahaba/${PEOPLE.find(q => q.id === s.from).slug}/">${s.fname}'s story</a></span>` : ''}</div>
${both(x)}
<div class="box"><b>Word to learn</b><strong>${x.word[0]}.</strong> ${x.word[1]}</div></section>`).join('\n')).join('\n')}
${d.lessons ? `<section><h2 class="sh">What can we learn from ${d.short}?</h2>${d.lessons.map(l => `<div class="lesson"><h3>${l.t}</h3><p>${l.d}</p></div>`).join('')}</section>` : ''}
<p class="tnote">${d.tnote || `Retold from pages ${d.pages || '497–505'} of the book صور من حياة الصحابة, in simple words. The quotations are translated as closely as English allows.`} All dates are approximate.</p>
${p.prophet ? '' : '<button class="readtog" type="button" id="readBtn" aria-pressed="false">Mark this story as read</button>'}
<nav class="pn" aria-label="More stories">${before ? `<a class="btn quiet" href="/sahaba/${before.slug}/">${icon('left')}${before.en}</a>` : '<span></span>'}${after ? `<a class="btn quiet" href="/sahaba/${after.slug}/">${after.en}${icon('right')}</a>` : ''}</nav>
</main>
<script src="/shell.js"></script>
<script src="/sahaba/story-page.js"></script>
</body>
</html>
`);
});

// ---------- list of every story ----------
write('sahaba/stories/index.html', head('All the stories – Sahaba Timeline', 'Every story in the Sahaba Timeline: the Companions of the Prophet ﷺ, the tabi\'een who came after them, and the great imams.', '/sahaba/stories/') + `<main class="storypage">
<a class="crumb" href="/sahaba/">${icon('left')}Sahaba Timeline</a>
<h1>All the stories</h1>
${Object.keys(GROUPS).sort((a, b) => (b === 'green') - (a === 'green')).map(g => {
  const ps = PEOPLE.filter(p => (p.g === 'green' && !p.prophet ? 'brown' : p.g) === g);
  return ps.length ? `<section><h2 class="sh">${GROUPS[g].label}</h2><ul class="plist">${ps.map(p => `<li><a class="person" style="color:inherit;text-decoration:none" href="/sahaba/${p.slug}/"><i class="bg-${p.g}"></i><span><b>${p.en}</b></span><span class="ar" lang="ar" dir="rtl">${p.ar}</span></a></li>`).join('')}</ul></section>` : '';
}).join('\n')}
</main>
<script src="/shell.js"></script>
</body>
</html>
`);

// ---------- offline list and sitemap ----------
write('offline.json', JSON.stringify({
  clips: fs.readdirSync(at('clips')).filter(f => f.endsWith('.mp3')).sort().map(f => `/clips/${f}`),
  stories: ['/sahaba/art.js', ...PEOPLE.map(p => `/sahaba/stories/${p.id}.json`)],
}) + '\n');
const old = {};
if (fs.existsSync(at('sitemap.xml'))) for (const m of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)/g)) old[m[1]] = m[2];
const urls = [['/', 'index.html', '1.0'], ['/sahaba/', 'sahaba/index.html', '0.9'], ['/sahaba/stories/', 'sahaba/stories/index.html', '0.5'], ...PEOPLE.map(p => [`/sahaba/${p.slug}/`, `sahaba/${p.slug}/index.html`, '0.7'])];
// The two main pages are edited by hand, so give their dates with: node tools/build.mjs --main
const main = process.argv.includes('--main');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, f, pr], i) => `  <url><loc>${SITE}${u}</loc><lastmod>${(i < 2 ? main : changed.has(f)) || !old[SITE + u] ? today : old[SITE + u]}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
// Pages left over from a name that has changed
for (const d of fs.readdirSync(at('sahaba'), { withFileTypes: true })) if (d.isDirectory() && d.name !== 'stories' && !slugs.includes(d.name)) console.log(`Old page, no longer used: sahaba/${d.name}/`);
console.log(`${PEOPLE.length} people. ${changed.size} files changed.`);
