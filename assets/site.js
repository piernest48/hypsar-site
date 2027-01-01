/* Hypsar site – mockup 2027-01-01. No libraries, no trackers, no network calls. */
(() => {
'use strict';
const root = document.documentElement;
const BASE = root.dataset.base || '';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('shot');
if (location.search.includes('shot')) root.classList.add('shot');
if (location.search.includes('tall')) root.classList.add('shot-tall'); // review screenshots of the whole page // still frames for review screenshots

/* ------------------------------------------------------------ texts (en / pl) */
const T = {
en: {
  'nav.app':'App','nav.story':'Story',
  'hero.eyebrow':'Summit diary · Android & iOS',
  'hero.title':'Every summit.<br><span class="accent">Beautifully kept.</span>',
  'hero.lead':'Hypsar keeps the mountains you have walked: a diary of your summits, goal lists, statistics and a card of your year in the mountains. Import a track from your watch and Hypsar finds every peak along the way.',
  'hero.see':'See the app',
  'store.soon':'Coming soon',
  'hero.n1':'No ads','hero.n2':'No tracking','hero.n3':'Works offline',
  'app.eyebrow':'The app',
  'app.title':'Made for walking in the mountains, not for the stopwatch.',
  'app.lead':'Everything you need to remember a day up high – and nothing that gets in the way.',
  'tab.diary':'Diary','tab.track':'Track','tab.import':'Import','tab.year':'Your year','tab.ranking':'Ranking','tab.plan':'Plan',
  'f.diary.t':'All your summits in one place',
  'f.diary.p':'Goal lists for every country in Europe – the five highest and the regional summits – plus lists of your own. See at a glance what is done and what comes next.',
  'f.track.t':'Your route, drawn in Hypsar style',
  'f.track.p':'An interactive elevation profile and a clean drawing of the route. Slide along the profile to find any spot. No map clutter.',
  'f.import.t':'One track, every summit',
  'f.import.p':'GPX, FIT and TCX from any watch, Health Connect and Apple Health. Hypsar spots all the peaks on the route and adds them with one tap.',
  'f.year.t':'Your year in the mountains',
  'f.year.p':'Metres up, peaks, the highest summit and the progress of your list on one card, ready to share as a story.',
  'f.ranking.t':'A fair season ranking',
  'f.ranking.p':'Only ascents that match the GPS track count, each peak once per season. Four categories, from points to total metres up.',
  'f.plan.t':'Plan the next one',
  'f.plan.p':'A forecast from MET Norway, mobile coverage rated by other hikers, a checklist and an estimate of how much to eat and drink.',
  'v.eyebrow':'Honest verification',
  'v.title':'We check your track, not your word.',
  'v.lead':'Hypsar measures how close your route came to the summit – between track points, not only at them – and compares the height of the track. Then it tells you plainly what it found.',
  'v.ok':'Matches the track','v.ok.p':'Your route passed the summit. The ascent counts for lists, badges and the ranking.',
  'v.near':'Near the summit','v.near.p':'Close, but not quite. You can appeal and add a photo from the top – a person will look at it.',
  'v.man':'Manual entry','v.man.p':'No track? Save it by hand. It stays in your diary and lists, just not in the ranking.',
  's.lang':'languages','s.peaks':'peaks across Europe, offline','s.ads':'ads, ever',
  's.europe':'All',
  'p.eyebrow':'Free and Pro','p.title':'Free for every hiker. Pro for the collectors.',
  'p.free':'Free','p.pro':'Hypsar Pro',
  'p.f1':'Diary, goal lists and statistics','p.f2':'Import from files, Health Connect and Apple Health','p.f3':'Your year in the mountains card','p.f4':'3 trial verifications against the track','p.f5':'Badges and the ranking',
  'p.p1':'Unlimited verification','p.p2':'Your own goal lists','p.p3':'Photo backup in the cloud','p.p4':'Extra card designs','p.p5':'Many tracks at once, secret badges',
  'p.foot':'Prices will be shown in the store at launch.',
  'st.eyebrow':'The name',
  'st.big':'From <em>hypsometry</em> – the measuring of heights.',
  'st.p1':'Hypsar is a summit diary for people who walk in the mountains at their own pace. You do not need to chase records to enjoy remembering where you have been.',
  'st.p2':'Calm design, honest checks, no ads and no tracking. That is how we want to make everything that carries the name.',
  'ft.tag':'Summit diary for people who walk in the mountains.',
  'ft.product':'Product','ft.help':'Help','ft.app':'The app','ft.privacy':'Privacy policy','ft.terms':'Terms','ft.delete':'Delete account','ft.contact':'Contact',
  'ft.data':'Peak data © OpenStreetMap contributors (ODbL), Wikidata (CC0).',
  },
pl: {
  'nav.app':'Aplikacja','nav.story':'Marka',
  'hero.eyebrow':'Dziennik szczytów · Android i iOS',
  'hero.title':'Każdy szczyt.<br><span class="accent">Pięknie zapisany.</span>',
  'hero.lead':'Hypsar zapamiętuje góry, po których chodzisz: dziennik wejść, listy celów, statystyki i kartę Twojego roku w górach. Wczytaj trasę z zegarka, a Hypsar znajdzie na niej każdy szczyt.',
  'hero.see':'Zobacz aplikację',
  'store.soon':'Wkrótce',
  'hero.n1':'Bez reklam','hero.n2':'Bez śledzenia','hero.n3':'Działa offline',
  'app.eyebrow':'Aplikacja',
  'app.title':'Dla tych, którzy chodzą po górach, a nie gonią z czasem.',
  'app.lead':'Wszystko, żeby zapamiętać dzień w górach – i nic, co przeszkadza.',
  'tab.diary':'Dziennik','tab.track':'Trasa','tab.import':'Import','tab.year':'Twój rok','tab.ranking':'Ranking','tab.plan':'Plan',
  'f.diary.t':'Wszystkie szczyty w jednym miejscu',
  'f.diary.p':'Listy celów dla każdego kraju Europy – pięć najwyższych i szczyty regionów – oraz Twoje własne. Od razu widać, co już zdobyte, a co następne.',
  'f.track.t':'Twoja trasa narysowana w stylu Hypsar',
  'f.track.p':'Interaktywny profil wysokości i czysty rysunek trasy. Przesuń palcem po profilu, żeby znaleźć dowolne miejsce. Bez bałaganu map.',
  'f.import.t':'Jedna trasa, wszystkie szczyty',
  'f.import.p':'GPX, FIT i TCX z każdego zegarka, Health Connect i Apple Health. Hypsar wykrywa wszystkie szczyty na trasie i dodaje je jednym dotknięciem.',
  'f.year.t':'Twój rok w górach',
  'f.year.p':'Przewyższenie, szczyty, najwyższy wierzchołek i postęp listy na jednej karcie, gotowej do udostępnienia w relacji.',
  'f.ranking.t':'Uczciwy ranking sezonu',
  'f.ranking.p':'Liczą się tylko wejścia zgodne ze śladem GPS, każdy szczyt raz w sezonie. Cztery kategorie, od punktów po sumę przewyższeń.',
  'f.plan.t':'Zaplanuj następne wyjście',
  'f.plan.p':'Prognoza MET Norway, zasięg oceniony przez innych turystów, lista rzeczy i szacunek, ile jeść i pić.',
  'v.eyebrow':'Uczciwa weryfikacja',
  'v.title':'Sprawdzamy ślad, a nie słowo.',
  'v.lead':'Hypsar mierzy, jak blisko szczytu przeszła trasa – także między punktami śladu – i porównuje wysokość. Potem mówi wprost, co wyszło.',
  'v.ok':'Zgodne ze śladem','v.ok.p':'Trasa przeszła przez szczyt. Wejście liczy się do list, odznak i rankingu.',
  'v.near':'Blisko szczytu','v.near.p':'Blisko, ale nie do końca. Możesz się odwołać i dodać zdjęcie ze szczytu – obejrzy je człowiek.',
  'v.man':'Wpis ręczny','v.man.p':'Nie masz śladu? Zapisz ręcznie. Wejście zostaje w dzienniku i na listach, tylko bez rankingu.',
  's.lang':'języków','s.peaks':'szczytów w całej Europie, offline','s.ads':'reklam, nigdy',
  's.europe':'Wszystkie',
  'p.eyebrow':'Free i Pro','p.title':'Za darmo dla każdego. Pro dla kolekcjonerów.',
  'p.free':'Free','p.pro':'Hypsar Pro',
  'p.f1':'Dziennik, listy celów i statystyki','p.f2':'Import z plików, Health Connect i Apple Health','p.f3':'Karta „Twój rok w górach”','p.f4':'3 próbne weryfikacje ze śladu','p.f5':'Odznaki i ranking',
  'p.p1':'Weryfikacja bez limitu','p.p2':'Własne listy celów','p.p3':'Kopia zdjęć w chmurze','p.p4':'Dodatkowe wzory kart','p.p5':'Wiele tras naraz, tajne odznaki',
  'p.foot':'Ceny pokażemy w sklepie przy premierze.',
  'st.eyebrow':'Nazwa',
  'st.big':'Od <em>hipsometrii</em> – mierzenia wysokości.',
  'st.p1':'Hypsar to dziennik szczytów dla ludzi, którzy chodzą po górach we własnym tempie. Nie trzeba bić rekordów, żeby lubić wspominać, gdzie się było.',
  'st.p2':'Spokojny wygląd, uczciwe sprawdzanie, bez reklam i bez śledzenia. Tak chcemy robić wszystko, co nosi tę nazwę.',
  'ft.tag':'Dziennik szczytów dla ludzi, którzy chodzą po górach.',
  'ft.product':'Produkt','ft.help':'Pomoc','ft.app':'Aplikacja','ft.privacy':'Polityka prywatności','ft.terms':'Regulamin','ft.delete':'Usuwanie konta','ft.contact':'Kontakt',
  'ft.data':'Dane szczytów © OpenStreetMap contributors (ODbL), Wikidata (CC0).',
  }};

/* ------------------------------------------------------------ products (demo) */
const P = [];

/* ------------------------------------------------------------ artwork (SVG strings) */
const LOGO = '<path fill="#54E5FF" d="M680 641.5 676.7 1404.2H847l.8-280.2 3.2-23.8 8-12 8-7.4 74.2-.3 83.8-123.3 2-.7 86.2 123 2.6.3 32.2-38.6 6.2-5.2 36.6 44.2 14 24 1.2 4.8.7 295.2h169.7l-.7-762.7H1207v263.3l113.8 206.4 4.4 10.8-5.2-4.5-159.5-199.3-3-1-4.5 4-28.2 33.3h-1.8l-3-3-92.2-134.5h-1.6L905 992.2l-2.2-.7-33.3-38.3-1.7-.4-86 106.7-55.3 64.5 1.5-4.8 37.5-65.7L847 903.8V641.5Z"/><circle fill="#FFB547" cx="1026.9" cy="732.8" r="52.1"/>';
const logoAt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-636.7 -601.5)">${LOGO}</g>`;

function art(id, color) {
  const c = color || '#1C2A36';
  const line = '#54E5FF';
  const dark = isLight(c) ? '#0A0F14' : '#E8EEF4';
  switch (id) {
  case 'shell': return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <path d="M72 38Q100 18 128 38L150 58L180 122L160 131L146 98V178H54V98L40 131L20 122L50 58Z" fill="${c}" stroke="${line}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M72 38Q100 66 128 38" fill="none" stroke="${line}" stroke-width="1.4"/>
    <path d="M100 52V178" stroke="${dark}" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="2 2"/>
    <path d="M64 132h22M114 132h22" stroke="${dark}" stroke-opacity=".4" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M146 98v-10M54 98v-10" stroke="${line}" stroke-width="1.4"/>
    ${logoAt(112, 70, .018)}</svg>`;
  case 'tee': return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <defs><clipPath id="teeClip"><rect x="72" y="70" width="56" height="50" rx="4"/></clipPath></defs>
    <path d="M60 44L84 34Q100 50 116 34L140 44L172 76L151 95L138 83V172H62V83L49 95L28 76Z" fill="${c}" stroke="${line}" stroke-width="1.4" stroke-linejoin="round"/>
    <g clip-path="url(#teeClip)" fill="none" stroke="${isLight(c) ? '#0A0F14' : line}" stroke-opacity=".8" stroke-width="1">
      ${[0,1,2,3,4,5].map(i => `<ellipse cx="102" cy="98" rx="${6 + i * 6}" ry="${4 + i * 4.2}" transform="rotate(${-8 + i * 3} 102 98)"/>`).join('')}
      <circle cx="102" cy="98" r="2" fill="#FFB547" stroke="none"/></g></svg>`;
  case 'beanie': return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <path d="M48 132Q46 52 100 50Q154 52 152 132Z" fill="${c}" stroke="${line}" stroke-width="1.4"/>
    ${[66,80,94,108,122,136].map(x => `<path d="M${x} ${x < 100 ? 74 - (100 - x) * .35 : 74 - (x - 100) * .35}Q${x} 100 ${x} 128" fill="none" stroke="${dark}" stroke-opacity=".18" stroke-width="1.2"/>`).join('')}
    <rect x="42" y="122" width="116" height="36" rx="10" fill="${c}" stroke="${line}" stroke-width="1.4"/>
    ${[52,62,72,82,118,128,138,148].map(x => `<path d="M${x} 128v24" stroke="${dark}" stroke-opacity=".2" stroke-width="1.2"/>`).join('')}
    ${logoAt(91, 128, .022)}</svg>`;
  case 'compass': return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <rect x="46" y="14" width="108" height="174" rx="14" fill="rgba(84,229,255,.08)" stroke="${line}" stroke-width="1.4"/>
    ${Array.from({length: 15}, (_, i) => `<path d="M46 ${30 + i * 10}h${i % 5 === 0 ? 12 : 7}" stroke="#E8EEF4" stroke-opacity=".6" stroke-width="1"/>`).join('')}
    <path d="M100 22l10 24h-20z" fill="${c}"/>
    <path d="M100 46v28" stroke="${c}" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="104" cy="124" r="44" fill="#0D141B" stroke="#E8EEF4" stroke-opacity=".7" stroke-width="1.4"/>
    ${Array.from({length: 36}, (_, i) => { const a = i * 10 * Math.PI / 180, r1 = i % 9 === 0 ? 34 : 38; return `<path d="M${104 + Math.sin(a) * r1} ${124 - Math.cos(a) * r1}L${104 + Math.sin(a) * 42} ${124 - Math.cos(a) * 42}" stroke="#E8EEF4" stroke-opacity=".55" stroke-width="1"/>`; }).join('')}
    <text x="104" y="98" text-anchor="middle" fill="#E8EEF4" font-family="Manrope" font-size="9" font-weight="700">N</text>
    <g class="needle" style="transform-origin:104px 124px"><path d="M104 96l6 28h-12z" fill="${c}"/><path d="M104 152l6-28h-12z" fill="#E8EEF4" fill-opacity=".85"/><circle cx="104" cy="124" r="3" fill="#0A0F14" stroke="#E8EEF4"/></g>
    ${logoAt(95, 168, .014)}</svg>`;
  case 'watch': return watchSvg(false);
  }
  return '';
}
function isLight(hex) { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) > 150; }

function profile(n) { // a mountain-like elevation profile, 0..1
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1);
    const v = .18 + .62 * Math.exp(-Math.pow((x - .56) / .2, 2)) + .16 * Math.exp(-Math.pow((x - .25) / .1, 2)) + .04 * Math.sin(x * 38);
    out.push(Math.max(.08, Math.min(1, v)));
  }
  return out;
}

function watchSvg(big) {
  const bars = profile(26), peak = bars.indexOf(Math.max(...bars));
  const bx = 52, bw = 96 / bars.length;
  return `<svg viewBox="0 0 200 280" aria-hidden="true" class="watch-art">
   <path d="M66 10h68l6 50H60z" fill="#16212C" stroke="#27384A"/><path d="M60 220h80l-6 50H66z" fill="#16212C" stroke="#27384A"/>
   ${[20, 30, 40].map(y => `<path d="M70 ${y}h60" stroke="#27384A"/>`).join('')}${[235, 245, 255].map(y => `<path d="M70 ${y}h60" stroke="#27384A"/>`).join('')}
   <rect x="170" y="128" width="9" height="24" rx="3" fill="#27384A"/>
   <circle cx="100" cy="140" r="78" fill="#111922" stroke="#3A4D60" stroke-width="3"/>
   <circle cx="100" cy="140" r="70" fill="#0A0F14"/>
   ${Array.from({length: 60}, (_, i) => { const a = i * 6 * Math.PI / 180, r1 = i % 5 === 0 ? 63 : 66; return `<path d="M${100 + Math.sin(a) * r1} ${140 - Math.cos(a) * r1}L${100 + Math.sin(a) * 68} ${140 - Math.cos(a) * 68}" stroke="#8B9BAC" stroke-opacity="${i % 5 === 0 ? .8 : .35}" stroke-width="1"/>`; }).join('')}
   ${logoAt(93, 92, .017)}
   <text x="100" y="134" text-anchor="middle" fill="#E8EEF4" font-family="Manrope" font-size="22" font-weight="700" class="num"><tspan class="w-alt">${big && !reduced ? '0' : '1 345'}</tspan><tspan font-size="11" fill="#8B9BAC"> m</tspan></text>
   <text x="100" y="148" text-anchor="middle" fill="#8B9BAC" font-family="Manrope" font-size="7.5" font-weight="600" letter-spacing="1.2">SUMMIT</text>
   <g class="w-bars">${bars.map((v, i) => `<rect x="${(bx + i * bw + .5).toFixed(2)}" y="${(188 - v * 30).toFixed(2)}" width="${(bw - 1.2).toFixed(2)}" height="${(v * 30).toFixed(2)}" rx=".8" fill="${i === peak ? '#FFB547' : '#54E5FF'}" fill-opacity="${i === peak ? 1 : .45 + v * .5}" style="transform-origin:0 188px;${big && !reduced ? `transform:scaleY(0);transition:transform 700ms cubic-bezier(.22,1,.36,1) ${i * 22}ms` : ''}"/>`).join('')}</g>
  </svg>`;
}

function contours(seed, w = 400, h = 300) { // static topographic rings for cards
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cx = w * (.3 + rnd() * .4), cy = h * (.35 + rnd() * .3);
  let out = '';
  for (let k = 1; k <= 9; k++) {
    const pts = [];
    for (let a = 0; a < 64; a++) {
      const t = a / 64 * Math.PI * 2;
      const r = k * 26 * (1 + .18 * Math.sin(t * 3 + seed) + .1 * Math.cos(t * 5 + k * .4 + seed));
      pts.push(`${(cx + Math.cos(t) * r * 1.35).toFixed(1)},${(cy + Math.sin(t) * r).toFixed(1)}`);
    }
    out += `<polygon points="${pts.join(' ')}" fill="none" stroke="#54E5FF" stroke-opacity="${k % 4 === 0 ? .16 : .07}" stroke-width="1"/>`;
  }
  return `<svg class="contours" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${out}</svg>`;
}

/* ------------------------------------------------------------ language */
const urlLang = new URLSearchParams(location.search).get('lang');
let lang = (urlLang === 'pl' || urlLang === 'en' ? urlLang : null) || localStorage.getItem('hypsar-lang') || ((navigator.language || 'en').toLowerCase().startsWith('pl') ? 'pl' : 'en');
const t = k => (T[lang] && T[lang][k]) ?? T.en[k] ?? k;

function applyLang() {
  root.lang = lang;
  root.classList.add('lang-ready');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-shot]').forEach(img => { img.src = `${BASE}img/app/${lang}-${img.dataset.shot}.webp`; });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderDynamic();
  document.querySelectorAll('[data-split]').forEach(splitWords);
  requestAnimationFrame(() => document.querySelectorAll('[data-seg]').forEach(seg => seg._sync && seg._sync(true)));
}

/* ------------------------------------------------------------ segmented controls with a stretching pill
   The leading edge moves first (0–70%), the trailing edge follows (30–100%); the
   selected label turns dark exactly where the pill covers it (a clipped "ink" copy). */
function segmented(seg, isActive, onPick) {
  const pill = document.createElement('span'); pill.className = 'pill'; seg.prepend(pill);
  const ink = document.createElement('div');
  ink.setAttribute('aria-hidden', 'true');
  ink.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:2';
  seg.append(ink);
  let L = 0, R = 0, raf = 0;
  const buttons = () => [...seg.querySelectorAll('button')];
  function buildInk() {
    ink.innerHTML = '';
    buttons().forEach(b => {
      const s = document.createElement('span');
      s.textContent = b.textContent;
      const cs = getComputedStyle(b);
      s.style.cssText = `position:absolute;left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px;display:flex;align-items:center;justify-content:center;font:${cs.font};color:var(--bg);white-space:nowrap`;
      ink.append(s);
    });
  }
  function paint() {
    pill.style.left = L + 'px'; pill.style.width = (R - L) + 'px';
    const W = seg.clientWidth;
    ink.style.clipPath = `inset(0 ${W - R}px 0 ${L}px round 999px)`;
  }
  const ease = p => 1 - Math.pow(1 - p, 3);
  const part = (p, a, b) => ease(Math.min(1, Math.max(0, (p - a) / (b - a))));
  function moveTo(btn, instant) {
    const tl = btn.offsetLeft, tr = btn.offsetLeft + btn.offsetWidth;
    cancelAnimationFrame(raf);
    if (instant || reduced || R === 0) { L = tl; R = tr; paint(); return; }
    const l0 = L, r0 = R, right = tl > l0, t0 = performance.now(), D = 320;
    const step = now => {
      const p = Math.min(1, (now - t0) / D);
      const lead = part(p, 0, .7), trail = part(p, .3, 1);
      L = l0 + (tl - l0) * (right ? trail : lead);
      R = r0 + (tr - r0) * (right ? lead : trail);
      paint();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  seg._sync = instant => { buildInk(); const a = buttons().find(isActive); if (a) moveTo(a, instant); };
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; onPick(b); moveTo(b); });
  addEventListener('resize', () => seg._sync(true));
  document.fonts && document.fonts.ready.then(() => seg._sync(true));
  seg._sync(true);
}

/* ------------------------------------------------------------ hero: drifting contour lines (hypsometry) */
function heroContours(canvas) {
  const ctx = canvas.getContext('2d');
  const perm = new Uint8Array(512); { let s = 7; const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
  const fade = x => x * x * (3 - 2 * x);
  const h2 = (x, y) => perm[(perm[x & 255] + y) & 511] / 255;
  const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = fade(xf), v = fade(yf);
    const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const field = (x, y, tt) => vnoise(x + tt, y) * .6 + vnoise(x * 2.1 - tt * .6, y * 2.1 + 3) * .28 + vnoise(x * 4.3, y * 4.3 - tt) * .12;
  let W, H, G = 16, cols, rows, vals, running = true, last = 0, tt = 0;
  function size() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / G) + 1; rows = Math.ceil(H / G) + 1; vals = new Float32Array(cols * rows);
  }
  function draw() {
    const sc = 1 / 260;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) vals[j * cols + i] = field(i * G * sc, j * G * sc, tt);
    ctx.clearRect(0, 0, W, H);
    const levels = 14;
    for (let k = 1; k < levels; k++) {
      const lv = .15 + k * .05;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = vals[j * cols + i], b = vals[j * cols + i + 1], c = vals[(j + 1) * cols + i + 1], d = vals[(j + 1) * cols + i];
        const idx = (a > lv) | ((b > lv) << 1) | ((c > lv) << 2) | ((d > lv) << 3);
        if (idx === 0 || idx === 15) continue;
        const x = i * G, y = j * G;
        const e = [[x + G * (lv - a) / (b - a), y], [x + G, y + G * (lv - b) / (c - b)], [x + G * (lv - d) / (c - d), y + G], [x, y + G * (lv - a) / (d - a)]];
        const seg = ({1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],10:[[0,1],[2,3]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[0,3]]})[idx];
        for (const [p, q] of seg) { ctx.moveTo(e[p][0], e[p][1]); ctx.lineTo(e[q][0], e[q][1]); }
      }
      ctx.strokeStyle = k % 5 === 0 ? 'rgba(84,229,255,.34)' : 'rgba(84,229,255,.13)';
      ctx.lineWidth = k % 5 === 0 ? 1.2 : 1;
      ctx.stroke();
    }
  }
  function loop(now) {
    if (!running) return;
    if (now - last > 40) { tt = now / 60000; draw(); last = now; } // ~25 fps, very slow drift
    requestAnimationFrame(loop);
  }
  size(); draw();
  addEventListener('resize', () => { size(); draw(); });
  if (reduced) return;
  new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting && !document.hidden; if (running && !was) requestAnimationFrame(loop); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { const was = running; running = !document.hidden; if (running && !was) requestAnimationFrame(loop); });
  requestAnimationFrame(loop);
}

/* ------------------------------------------------------------ rubber-band stretch at both ends (catalogue no. 28) */
function stretchEnds() {
  const page = document.querySelector('.page'); if (!page) return;
  const K = .55, Hh = () => innerHeight;
  const resist = d => Math.sign(d) * (1 - 1 / (Math.abs(d) * K / Hh() + 1)) * Hh();
  const unresist = r => Math.sign(r) * ((1 / (1 - Math.min(.95, Math.abs(r) / Hh())) - 1) / K) * Hh();
  const atTop = () => scrollY <= 0;
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 1;
  let off = 0, raf = 0;
  const set = y => { off = y; page.style.transform = y ? `translate3d(0,${y}px,0)` : ''; };
  function release() {
    cancelAnimationFrame(raf);
    if (!off) return;
    if (reduced) { set(0); return; }
    const from = off, t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - p, 3); set(from * (1 - e)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  // touch
  let y0 = null, raw0 = 0;
  addEventListener('touchstart', e => { if (e.touches.length !== 1) return; cancelAnimationFrame(raf); y0 = e.touches[0].clientY; raw0 = unresist(off); }, {passive: true});
  addEventListener('touchmove', e => {
    if (y0 === null) return;
    const raw = raw0 + (e.touches[0].clientY - y0);
    if ((raw > 0 && atTop()) || (raw < 0 && atBottom())) { e.preventDefault(); set(resist(raw)); }
    else if (off) { set(0); y0 = e.touches[0].clientY; raw0 = 0; }
  }, {passive: false});
  addEventListener('touchend', () => { y0 = null; release(); });
  addEventListener('touchcancel', () => { y0 = null; release(); });
  // mouse wheel / trackpad
  let wraw = 0, wt = 0;
  addEventListener('wheel', e => {
    const d = -e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    if ((d > 0 && atTop()) || (d < 0 && atBottom()) || wraw) {
      cancelAnimationFrame(raf);
      wraw = Math.max(-900, Math.min(900, wraw + d * .5));
      if ((wraw > 0 && !atTop()) || (wraw < 0 && !atBottom())) wraw = 0;
      set(resist(wraw));
      clearTimeout(wt); wt = setTimeout(() => { wraw = 0; release(); }, 110);
    }
  }, {passive: true});
}

/* ------------------------------------------------------------ small pieces */
function header() {
  const top = document.querySelector('.top'); if (!top) return;
  const on = () => top.classList.toggle('scrolled', scrollY > 12);
  on(); addEventListener('scroll', on, {passive: true});
}

function heroBars() {
  const el = document.querySelector('.bars'); if (!el) return;
  const v = profile(56), peak = v.indexOf(Math.max(...v));
  el.innerHTML = v.map((h, i) => `<i class="${i === peak ? 'peak' : ''}" style="height:${(h * 100).toFixed(1)}%;animation-delay:${900 + i * 14}ms"></i>`).join('');
}

function countUp() {
  const els = document.querySelectorAll('[data-count]'); if (!els.length) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    const el = en.target, n = +el.dataset.count, suf = el.dataset.suffix || '';
    const fmt = v => v.toLocaleString(lang === 'pl' ? 'pl-PL' : 'en-GB').replace(/\u00a0/g, ' ') + suf;
    if (reduced || n === 0) { el.textContent = fmt(n); return; }
    const t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(Math.round(n * e)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), {threshold: .6});
  els.forEach(el => io.observe(el));
}

const FEATURES = [['diary', '1-start'], ['track', '2-route'], ['import', '3-import'], ['year', '4-year'], ['ranking', '5-ranking'], ['plan', '6-plan']];
function appTabs() {
  const seg = document.querySelector('.tabs'); if (!seg) return;
  let cur = 0;
  const img = document.querySelector('.feature-shot img'), h = document.querySelector('.feature-text h3'), p = document.querySelector('.feature-text p:not(.step)'), step = document.querySelector('.feature-text .step');
  seg.innerHTML = FEATURES.map(([k], i) => `<button role="tab" aria-selected="${i === 0}" data-i18n="tab.${k}" data-i="${i}"></button>`).join('');
  seg.dataset.seg = '';
  function show(i, first) {
    cur = i;
    seg.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    const [k, shot] = FEATURES[i];
    h.dataset.i18n = `f.${k}.t`; p.dataset.i18n = `f.${k}.p`; img.dataset.shot = shot;
    step.textContent = `${String(i + 1).padStart(2, '0')} / ${String(FEATURES.length).padStart(2, '0')}`;
    if (first || reduced) { h.innerHTML = t(h.dataset.i18n); p.innerHTML = t(p.dataset.i18n); img.src = `${BASE}img/app/${lang}-${shot}.webp`; return; }
    img.classList.add('out');
    setTimeout(() => {
      const next = new Image(); next.src = `${BASE}img/app/${lang}-${shot}.webp`;
      const swap = () => { img.src = next.src; h.innerHTML = t(h.dataset.i18n); p.innerHTML = t(p.dataset.i18n); requestAnimationFrame(() => img.classList.remove('out')); };
      next.decode ? next.decode().then(swap, swap) : swap();
    }, 160);
  }
  show(0, true);
  FEATURES.forEach(([, s]) => { const im = new Image(); im.src = `${BASE}img/app/${lang}-${s}.webp`; });
  segmented(seg, b => b.getAttribute('aria-selected') === 'true', b => show(+b.dataset.i));
  seg.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = (cur + (e.key === 'ArrowRight' ? 1 : FEATURES.length - 1)) % FEATURES.length;
    const b = seg.querySelectorAll('button')[i]; b.focus(); b.click();
  });
}

function productCard(pr, i) {
  const href = pr.href ? BASE + pr.href : `${BASE}shop/product/?id=${pr.id}`;
  const color = pr.colors[0] ? pr.colors[0][0] : null;
  return `<a class="pcard" href="${href}" data-cat="${pr.cat}">
    <div class="art">${contours(i + 2)}${art(pr.id, color)}</div>
    <div class="meta"><div><b>${pr.name}</b><span>${pr.type[lang]}</span></div><div class="price">${t('price.tba')}</div></div></a>`;
}

function renderDynamic() {
  const gear = document.querySelector('[data-gear]');
  if (gear) gear.innerHTML = ['shell', 'compass', 'tee', 'beanie', 'watch'].map((id, i) => productCard(P.find(p => p.id === id), i)).join('');
  const grid = document.querySelector('[data-shop]');
  if (grid) { grid.innerHTML = P.map(productCard).join(''); filterShop(); }
  const prod = document.querySelector('[data-product]');
  if (prod) renderProduct(prod);
}

let shopFilter = 'all';
function filterShop() { document.querySelectorAll('[data-shop] .pcard').forEach(c => c.classList.toggle('hide', shopFilter !== 'all' && c.dataset.cat !== shopFilter)); }
function shopFilters() {
  const seg = document.querySelector('.filters'); if (!seg) return;
  seg.dataset.seg = '';
  segmented(seg, b => b.getAttribute('aria-pressed') === 'true', b => {
    shopFilter = b.dataset.f;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    filterShop();
  });
}

let pState = null;
function renderProduct(el) {
  const id = new URLSearchParams(location.search).get('id') || 'compass';
  const pr = P.find(p => p.id === id && !p.href) || P.find(p => p.id === 'compass');
  if (!pState || pState.id !== pr.id) pState = {id: pr.id, color: 0, size: pr.sizes.indexOf('M'), done: false};
  document.title = `${pr.name} – Hypsar`;
  const col = pr.colors[pState.color];
  el.innerHTML = `
    <div class="stage">${contours(5, 600, 600)}<svg class="art" viewBox="0 0 200 200">${art(pr.id, col && col[0]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></div>
    <div>
      <a class="back" href="../">← ${t('prod.back')}</a>
      <div class="cat">${pr.type[lang]}</div>
      <h1>${pr.name}</h1>
      <p class="desc">${pr.desc[lang]}</p>
      ${pr.colors.length ? `<div class="opt"><div class="label">${t('prod.color')} <span>${col[1][lang]}</span></div><div class="swatches">${pr.colors.map((c, i) => `<button aria-label="${c[1][lang]}" aria-pressed="${i === pState.color}" data-color="${i}"><span style="background:${c[0]}"></span></button>`).join('')}</div></div>` : ''}
      ${pr.sizes.length ? `<div class="opt"><div class="label">${t('prod.size')}</div><div class="sizes">${pr.sizes.map((s, i) => `<button aria-pressed="${i === pState.size}" data-size="${i}">${s}</button>`).join('')}</div></div>` : ''}
      <div class="notify${pState.done ? ' done' : ''}"><button class="btn"><span class="txt">${t('prod.notify')}</span><svg class="check" width="22" height="22" viewBox="0 0 22 22"><path d="M5 11.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <p class="notify-msg" aria-live="polite">${pState.done ? t('prod.done') : ''}</p>
      <dl class="specs">${pr.specs[lang].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>`;
  el.querySelectorAll('[data-color]').forEach(b => b.onclick = () => { pState.color = +b.dataset.color; renderProduct(el); });
  el.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { pState.size = +b.dataset.size; el.querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  const n = el.querySelector('.notify'), msg = el.querySelector('.notify-msg');
  n.querySelector('button').onclick = () => { if (pState.done) return; pState.done = true; n.classList.add('done'); msg.textContent = t('prod.done'); };
  const needle = el.querySelector('.needle');
  if (needle && !reduced) needle.animate([{transform: 'rotate(-40deg)'}, {transform: 'rotate(14deg)'}, {transform: 'rotate(-6deg)'}, {transform: 'rotate(2deg)'}, {transform: 'rotate(0)'}], {duration: 1400, easing: 'cubic-bezier(.22,1,.36,1)'});
}

function animateWatch(slot) {
  const alt = slot.querySelector('.w-alt');
  slot.querySelectorAll('.w-bars rect').forEach(r => r.style.transform = 'scaleY(1)');
  if (reduced) { alt.textContent = '1 345'; return; }
  const t0 = performance.now();
  const step = now => { const p = Math.min(1, (now - t0) / 1100), e = 1 - Math.pow(1 - p, 4); alt.textContent = Math.round(1345 * e).toLocaleString('pl').replace(/\u00a0/g, ' '); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function watchPage() {
  const teaser = document.querySelector('[data-watch-teaser]');
  if (teaser) { teaser.innerHTML = watchSvg(true); onceVisible(teaser, () => animateWatch(teaser), .5); }
  const slot = document.querySelector('[data-watch]'); if (!slot) return;
  slot.innerHTML = watchSvg(true);
  setTimeout(() => animateWatch(slot), 450);
}

function langSwitch() {
  const seg = document.querySelector('.lang'); if (!seg) return;
  seg.dataset.seg = '';
  segmented(seg, b => b.dataset.lang === lang, b => { lang = b.dataset.lang; localStorage.setItem('hypsar-lang', lang); applyLang(); });
}

/* ------------------------------------------------------------ motion on open and on scroll
   Each part has its own movement (no generic fade-up everywhere); everything plays once. */
function onceVisible(el, fn, threshold = .25) {
  if (reduced) { fn(); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), {threshold, rootMargin: '0px 0px -6% 0px'});
  io.observe(el);
}

// words slide up out of a mask (catalogue no. 36); keeps <br> and the accent span
function splitWords(el) {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
}

function motion() {
  const mark = (sel, type) => document.querySelectorAll(sel).forEach(el => { el.dataset.anim = type; });
  mark('.hero h1, section h2, .shop-head h1, .watch-hero h1', 'words');
  document.querySelectorAll('[data-anim=words]').forEach(el => { el.dataset.split = ''; });
  mark('.hero .eyebrow, .hero .lead, .hero .cta, .hero-note, .sec-head .eyebrow, .sec-head .lead, .story .eyebrow, .story .lead p, section .cta, .shop-head .eyebrow, .shop-head .lead, .shop-head .filters, .watch-hero .eyebrow, .watch-hero .lead, .watch-hero .cta, .tabs-scroll', 'rise');
  mark('.verify, .plans, .wfeat', 'cards');
  mark('.gear-grid, .shop-grid', 'reveal');
  mark('.stats', 'stats');
  mark('.feature-shot', 'float');
  // hero: staggered entrance right away
  const heroOrder = ['.hero .eyebrow', '.hero h1', '.hero .lead', '.hero .cta', '.hero-note'];
  heroOrder.forEach((sel, k) => { const el = document.querySelector(sel); if (el) el.style.setProperty('--d', [0, 120, 560, 700, 820][k] + 'ms'); });
  const watchEls = ['.watch-hero .eyebrow', '.watch-hero h1', '.watch-hero .lead', '.watch-hero .cta'];
  watchEls.forEach((sel, k) => { const el = document.querySelector(sel); if (el) el.style.setProperty('--d', [0, 120, 520, 660][k] + 'ms'); });
  document.querySelectorAll('.sec-head .lead, .story .lead p + p').forEach(el => el.style.setProperty('--d', '260ms'));
  document.querySelectorAll('[data-anim]').forEach(el => onceVisible(el, () => {
    el.classList.add('in');
    if (el.matches('.gear-grid, .shop-grid')) swingNeedles(el);
  }, el.matches('.gear-grid, .shop-grid, .verify, .plans') ? .15 : .3));
}

function swingNeedles(scope) {
  if (reduced) return;
  scope.querySelectorAll('.needle').forEach((n, k) => n.animate(
    [{transform: 'rotate(-50deg)'}, {transform: 'rotate(18deg)'}, {transform: 'rotate(-8deg)'}, {transform: 'rotate(3deg)'}, {transform: 'rotate(0)'}],
    {duration: 1600, delay: 500 + k * 120, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards'}));
}

// scroll-linked: hero depth, reading progress, story words lighting up
function scrollScenes() {
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.append(bar);
  const phone = document.querySelector('.hero-phone'), canvas = document.querySelector('.hero canvas'), heroText = document.querySelector('.hero .wrap > div');
  const big = document.querySelector('.story .big');
  let words = [];
  const collect = () => { words = big ? [...big.querySelectorAll('.w > span')] : []; };
  if (big) { big.dataset.split = ''; splitWords(big); collect(); big.classList.add('scrub'); }
  let ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY, H = innerHeight, max = document.documentElement.scrollHeight - H;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (reduced) { words.forEach(w => w.style.opacity = 1); return; }
    if (y < H * 1.2) {
      if (phone) phone.style.transform = `translate3d(0,${y * -.12}px,0) rotate(${y * .006}deg)`;
      if (canvas) canvas.style.transform = `translate3d(0,${y * .25}px,0)`;
      if (heroText) heroText.style.opacity = String(Math.max(0, 1 - y / (H * .9)));
    }
    if (big && words.length) {
      if (!big.contains(words[0])) collect();
      const r = big.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (H * .85 - r.top) / (H * .5)));
      words.forEach((w, i) => { w.style.opacity = String(.18 + .82 * Math.min(1, Math.max(0, p * words.length - i))); });
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, {passive: true});
  addEventListener('resize', frame);
  document.querySelector('.lang') && document.querySelector('.lang').addEventListener('click', () => setTimeout(() => { if (big) { big.classList.add('in'); } collect(); frame(); }, 0));
  frame();
}

// the phone in the hero leans a little towards the pointer (mouse only)
function heroTilt() {
  const img = document.querySelector('.hero-phone img'); if (!img || reduced || !matchMedia('(hover:hover)').matches) return;
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    img.style.transform = `perspective(1200px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`;
  }, {passive: true});
}

// feature tabs play by themselves until the visitor picks one
function tabsAutoplay() {
  const seg = document.querySelector('.tabs'); if (!seg || reduced) return;
  const line = document.createElement('div'); line.className = 'tabs-progress'; line.innerHTML = '<i></i>';
  seg.parentElement.after(line);
  const fill = line.firstChild, D = 6000;
  let t0 = 0, visible = false, stopped = false, acc = 0, last = 0;
  seg.addEventListener('pointerdown', () => { stopped = true; line.classList.add('off'); }, {capture: true});
  seg.addEventListener('keydown', () => { stopped = true; line.classList.add('off'); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); if (visible && !stopped) requestAnimationFrame(tick); }, {threshold: .4}).observe(seg.closest('section'));
  function tick(now) {
    if (!visible || stopped || document.hidden) return;
    acc += now - last; last = now;
    fill.style.transform = `scaleX(${Math.min(1, acc / D)})`;
    if (acc >= D) {
      acc = 0;
      const bs = [...seg.querySelectorAll('button')], i = bs.findIndex(b => b.getAttribute('aria-selected') === 'true');
      bs[(i + 1) % bs.length].click();
    }
    requestAnimationFrame(tick);
  }
}

/* ------------------------------------------------------------ start */
motion();
heroBars();
appTabs();
shopFilters();
watchPage();
applyLang();
langSwitch();
header();
countUp();
stretchEnds();
scrollScenes();
heroTilt();
tabsAutoplay();
const hc = document.querySelector('.hero canvas'); if (hc) heroContours(hc);
if (root.classList.contains('shot') && location.hash) { root.style.scrollBehavior = 'auto'; const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
})();
