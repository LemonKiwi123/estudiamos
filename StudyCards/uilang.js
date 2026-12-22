'use strict';
/* ================= The app's own words in other languages =================
   Menus, buttons and messages are written in English in the code. When the app is set to another language, each piece of text is
   looked up as it appears on the screen and swapped for its translation (UI_TR[lang], e.g. ui-es.js). What has no translation stays English.
   In the lists:  # = a number (#2 = the second one in the English)   % = whatever stood between “ and ” (%2 = the second)
   Your own words are never translated: cards, decks, folders and names are left alone even when they look like a menu word. */
var UI_TR = window.UI_TR || (window.UI_TR = {});
const UI_LANGS = { en: 'English', es: 'Español', pt: 'Português', fr: 'Français', it: 'Italiano', de: 'Deutsch', nl: 'Nederlands', ro: 'Română', pl: 'Polski', sv: 'Svenska', nb: 'Norsk bokmål', da: 'Dansk', ru: 'Русский', uk: 'Українська', tr: 'Türkçe', ja: '日本語', ko: '한국어', zh: '简体中文', he: 'עברית', ar: 'العربية' };
const uiDevice = () => { const l = (navigator.languages?.[0] || navigator.language || 'en').slice(0, 2).toLowerCase().replace(/^n[on]$/, 'nb').replace('iw', 'he'); return UI_LANGS[l] ? l : 'en'; };
const uiLang = () => { const k = typeof S !== 'undefined' && S?.settings?.uiLang; return k && UI_LANGS[k] ? k : uiDevice(); };
let uiOn = 'en', uiWatch = null;
const uiDone = new WeakMap();   // text node → { was, now }, to go back to English
const UI_SKIP = '.bld-chip .w,.bld-chip .g,.rs-q,b[lang],.wc-word,.wc-en,.sk-prompt,.rich,.word:not(.ui),.notes,.de-word,.rem-text,.keep-en,.pt-el b,.pt-big b,[contenteditable],script,style,svg,canvas,pre,code,textarea,.code-opt';
const UI_ATTRS = ['placeholder', 'title', 'aria-label', 'label', 'alt', 'data-placeholder'];
// where a word is surely the app's own, even if one of your cards says the same
const UI_SURE = '[data-nav],.subj-tab,#phBar,.phm-sheet,.rate,.dlg-actions', UI_LABEL = 'h1,h2,h3,.btn,.set-row,.field';

const uiList = s => Object.fromEntries(s.trim().split('\n').map(l => l.split(' => ')));
/* The games' words (ui-es-games.js…). Where a game says a menu word its own way (“Black” is a colour in the menus and
   the black pieces in chess), that wording goes to .game and is used only on the game screens. */
const UI_GAME_VIEWS = new Set('games game gameResults matchSetup sentenceSetup runner towerSetup tower showdownSetup showdown millionaire priceSetup priceParty spinSetup spinSpell townSetup wordTown trailsTitle trails sagaTitle saga numgame speakgame speakstats listenSetup builder realsent chess'.split(' '));
const uiInGame = () => typeof view !== 'undefined' && UI_GAME_VIEWS.has(view?.name);
/* The subject pages (ui-subj-*.js): one row per line, “English | es | pt | fr | it | de | nl | ro | pl | sv | nb | da | ru | uk | tr | ja | ko | zh | he | ar”; an empty or unchanged one stays English.
   A subject's own wording of a menu word goes to .scoped and is used only on that subject's pages. */
const UI_ROW_LANGS = ['es', 'pt', 'fr', 'it', 'de', 'nl', 'ro', 'pl', 'sv', 'nb', 'da', 'ru', 'uk', 'tr', 'ja', 'ko', 'zh', 'he', 'ar'];
/* Each language's files load only when that language is in use (see uiLoad below), so the subject pages' rows are kept
   here and given to a language when its own files are in: in the order they came, as if everything had loaded at once. */
const uiSubj = [];
const uiReady = l => l === 'en' || !!UI_TR[l]?.ready;
function uiRowsTo(l, vs, s) {
  const i = UI_ROW_LANGS.indexOf(l), L = UI_TR[l];
  for (const line of s.trim().split('\n')) {
    const [en, ...tr] = line.split(' | '), v = tr[i]?.trim(); if (!v || v === en) continue;
    if (Object.hasOwn(L.text, en) && L.text[en] !== v) ((L.scoped ||= {})[en] ||= []).push([vs, v]); else L.text[en] = v;
  }
}
function uiLikeTo(l, list) { for (const [re, by] of list) if (by[l]) UI_TR[l].like.unshift([re, by[l]]); }
function uiSubjTo(l, [kind, a, b]) { if (kind === 'rows') uiRowsTo(l, a, b); else uiLikeTo(l, a); }
function uiRows(views, s) { const x = ['rows', new Set(views.split(' ')), s]; uiSubj.push(x); UI_ROW_LANGS.forEach(l => { if (uiReady(l) && l !== 'en') uiSubjTo(l, x); }); }
/* pattern rules for the subject pages: [regex, { es: 'replacement', pt: …, fr: …, it: … }] (a replacement string can use $1, or be a function) */
function uiLikeAll(list) { const x = ['like', list]; uiSubj.push(x); UI_ROW_LANGS.forEach(l => { if (uiReady(l) && l !== 'en') uiSubjTo(l, x); }); }
const uiLow = x => { const y = uiFind(x) ?? x; return y[0].toLowerCase() + y.slice(1); };
/* country names from the world map's list, in the app's language */
let uiGeo = null;
function uiCountry(t) {
  if (!window.GEO_COUNTRIES) return null;
  if (!uiGeo) { uiGeo = {}; for (const [c, v] of Object.entries(GEO_COUNTRIES)) uiGeo[v[0]] = c.toUpperCase(); }
  const c = uiGeo[t]; if (!c) return null;
  try { const n = new Intl.DisplayNames([uiOn], { type: 'region', fallback: 'none' }).of(c); return n && n !== c ? n : null; } catch { return null; }
}
const UI_MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function uiGames(L, list) { L.game ||= {}; for (const [k, v] of Object.entries(list)) if (Object.hasOwn(L.text, k) && L.text[k] !== v) L.game[k] = v; else L.text[k] = v; }
const uiKey = t => t.replace(/“[^”]*”/g, '“%”').replace(/\d+(?:[.,:]\d+)*/g, '#');
function uiFill(tr, t) {
  const quotes = [...t.matchAll(/“([^”]*)”/g)].map(m => m[1]), nums = t.replace(/“[^”]*”/g, '“”').match(/\d+(?:[.,:]\d+)*/g) || []; let q = 0, n = 0;
  const r = tr.replace(/([%#])(\d)?/g, (m, k, i) => (k === '%' ? quotes[i ? i - 1 : q++] : nums[i ? i - 1 : n++]) ?? m);
  return UI_TR[uiOn]?.plural?.(r) ?? r;   // a language with {one|few|many} after a number picks the form (ui-ro.js, ui-pl.js)
}
function uiFind(t, deep = true) {   // the translation of one clean piece of text, or null
  const L = UI_TR[uiOn], k = uiKey(t); if (!L) return null;
  if (L.scoped?.[k] && typeof view !== 'undefined') { const hit = L.scoped[k].find(([vs]) => vs.has(view?.name)); if (hit) return uiFill(hit[1], t); }
  if (L.game && Object.hasOwn(L.game, k) && uiInGame()) return uiFill(L.game[k], t);
  if (Object.hasOwn(L.text, k)) return uiFill(L.text[k], t);
  for (const [re, to] of L.like) { const m = t.match(re); if (!m) continue; const r = typeof to === 'function' ? to(...m) : t.replace(re, to); if (r) return r; }
  const c = uiCountry(t); if (c) return c;
  let tm = t.match(/^(.+) \([a-zA-Z]+ tab\)$/);   // “Math (tip tab)” in the report-a-problem strip: the page's name is enough
  if (tm) { const r = uiFind(tm[1], false); if (r != null) return r; }
  let em = t.match(/^Custom (#[0-9a-f]{6})$/i); if (em) return `${uiFind('Custom', false) ?? 'Custom'} ${em[1]}`;   // a color of your own
  em = t.match(/^(\d+) (\p{Lu}\p{Ll}+)$/u);   // “8 Oxygen”
  if (em) { const r = uiFind(em[2], false); if (r != null) return em[1] + ' ' + r; }
  em = t.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{1,4})$/);   // “Oct 4, 1957”
  if (em) { const d = new Date(2000, UI_MONTHS.indexOf(em[1]), +em[2]); d.setFullYear(+em[3]); return d.toLocaleDateString(uiLocale(), { day: 'numeric', month: 'short', year: 'numeric' }); }
  if (t.endsWith(')') && t.split(')').length > t.split('(').length) { const r = uiFind(t.slice(0, -1), false); if (r != null) return r + ')'; }
  if (t.includes(' → ')) { const p = t.split(' → ').map(x => uiFind(x, false)); if (p.every(x => x != null)) return p.join(L.rtl ? ' ← ' : ' → '); }
  if (!deep) return null;
  if (/[:.…]$/.test(t)) { const r = uiFind(t.slice(0, -1), false); if (r != null) return r + (L.end?.[t.slice(-1)] ?? t.slice(-1)); }
  if (t.includes(' · ')) { let hit = false; const r = t.split(' · ').map(x => { const e = x.match(/^(?:\p{Extended_Pictographic}\uFE0F?\s*)+(?=\p{L})/u)?.[0] || '', z = uiIsMine(x, true) ? null : uiFind(x, false) ?? (e && !uiIsMine(x.slice(e.length), true) ? uiFind(x.slice(e.length), false) : null), y = z != null && e && !z.startsWith(e) ? e + z : z; if (y != null) hit = true; return y ?? x; }); if (hit) return r.join(' · '); }
  return null;
}
const uiFlip = s => s.replace(/[←→▸◂]/g, a => ({ '←': '→', '→': '←', '▸': '◂', '◂': '▸' })[a]);   // “back” points the other way on a right-to-left page
function uiCore(one) {   // keeps the emoji, arrows and marks around the words
  let r = uiFind(one); if (r != null) return r;
  const m = one.match(/^([^\p{L}\p{N}“¿¡#]*)([\s\S]*?)([^\p{L}\p{N}”?!.)…:%]*)$/u); if (!m || !(m[1] || m[3])) return null;
  if (uiIsMine(m[2], true) || (r = uiFind(m[2])) == null) return null;
  return UI_TR[uiOn]?.rtl ? uiFlip(m[1]) + r + uiFlip(m[3]) : m[1] + r + m[3];
}
function uiTr(text) {   // null = nothing to change
  if (uiOn === 'en' || !/\p{L}/u.test(text)) return null;
  const all = text.match(/^(\s*)([\s\S]*?)(\s*)$/), one = all[2].replace(/\s+/g, ' ');
  const r = uiCore(one); if (r != null) return all[1] + r + all[3];
  const bits = one.split(/(\s*\p{Extended_Pictographic}\uFE0F?\s*)/u);   // “Earn 🥜 points”: each side of the emoji on its own
  if (bits.length > 1) { const got = bits.map(b => /\p{L}/u.test(b) ? uiCore(b) : b); if (got.every(b => b != null)) return all[1] + got.join('') + all[3]; }
  if (window.uiMiss) uiMiss.set(uiKey(one), typeof view !== 'undefined' && view?.name || '');
  return null;
}
/* uiSay('…') for text that isn't drawn on the page (canvas, notifications) */
const uiSay = t => uiTr(t) ?? t;

let uiMine = null, uiNames = null, uiMineAt = '';
function uiIsMine(t, names) {   // names: only your decks, folders and people, not the cards
  if (typeof S === 'undefined' || !S?.cards) return false;
  const at = `${window.currentProfileId}:${S.cards.length}:${S.decks.length}:${Math.floor(Date.now() / 5000)}`;
  if (!uiMine || (uiMineAt !== at)) {
    uiMineAt = at; uiMine = new Set(); uiNames = new Set(); const put = (to, x) => { if (typeof x === 'string' && x) for (const l of x.split('\n')) if (l.length < 120) to.add(l.trim().toLowerCase()); }, add = x => put(uiNames, x);
    for (const d of S.decks) add(d.name); for (const f of S.folders || []) add(f.name); for (const p of (typeof profiles !== 'undefined' && profiles.list) || []) add(p.name);
    for (const c of S.cards) for (const x of [c.front, c.back, c.example, c.exampleTr]) put(uiMine, x);
  }
  const k = t.trim().toLowerCase(); return uiNames.has(k) || (!names && uiMine.has(k));
}
function uiText(node) {
  const el = node.parentElement, t = node.nodeValue; if (!el) return;
  if (!/\p{L}/u.test(t)) { if (UI_TR[uiOn]?.rtl && /^\s*[←→▸◂]\s*$/.test(t) && !el.closest(UI_LTR) && uiDone.get(node)?.now !== t) { const now = uiFlip(t); uiDone.set(node, { was: t, now }); node.nodeValue = now; } return; }
  const d = uiDone.get(node); if (d && d.now === t) return;
  if (el.closest(UI_SKIP) && !(el.classList.contains('code-opt') && /^An error/.test(t))) return;   // a code answer stays as printed, “An error” is words
  const r = uiTr(t); if (r == null || r === t) return;
  if (!el.closest(UI_SURE) && uiIsMine(t, !!el.closest(UI_LABEL) && !el.closest('.opt,.in-game') && el.tagName !== 'OPTION')) return;
  if (t.trim() === 'Home' && el.tagName === 'KBD') return;   // the key, not the Today page
  if (t.trim().length === 1 && !el.closest('.tour-card')) return;   // initials and letters, not the word “A”
  if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.value = t.trim();   // the list still answers with the English word
  uiDone.set(node, { was: t, now: r }); node.nodeValue = r;
  if (uiOn === 'tr' && el.closest('[lang]') !== document.documentElement) el.lang = 'tr';   // CSS capitals of Turkish words inside a word tile in another language: i → İ, not I
}
function uiAttrs(el) {
  const d = uiDone.get(el) || {};
  for (const a of UI_ATTRS) { const t = el.getAttribute(a); if (!t || d[a]?.now === t) continue; const r = uiTr(t); if (r != null && r !== t) { d[a] = { was: t, now: r }; uiDone.set(el, d); el.setAttribute(a, r); } }
}
function uiApply(root) {
  if (root.nodeType === 3) return uiText(root);
  if (root.nodeType !== 1) return;
  const sel = UI_ATTRS.map(a => `[${a}]`).join(); if (root.matches(sel)) uiAttrs(root); root.querySelectorAll(sel).forEach(uiAttrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) uiText(w.currentNode);
}
function uiBack(root) {
  for (const el of root.querySelectorAll('*')) { const d = uiDone.get(el); if (d) for (const a in d) if (el.getAttribute(a) === d[a].now) el.setAttribute(a, d[a].was); uiDone.delete(el); }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, d = uiDone.get(n); if (d && n.nodeValue === d.now) n.nodeValue = d.was; uiDone.delete(n); }
}
/* Loading a language: its menus (ui-xx.js), its games (ui-xx-games.js), and the subject pages once for all languages.
   At the start they are written into the page while it loads (uiFirst), so the first screen is already in that language;
   a language chosen later loads in the background and the page is drawn again when it's in. */
const UI_SUBJ_FILES = 'math timeline keys code art world music science'.split(' ').map(s => `ui-subj-${s}.js`);
const uiAsked = new Set(), uiFailed = new Set();
let uiSubjAsked = false, uiRtlAsked = false;
const uiFiles = l => [`ui-${l}.js`, `ui-${l}-games.js`, ...((l === 'he' || l === 'ar') && !uiRtlAsked ? (uiRtlAsked = true, ['uirtl.js']) : []), ...(uiSubjAsked ? [] : (uiSubjAsked = true, UI_SUBJ_FILES))];
function uiLoaded(l) {   // after the last of a language's files
  const L = UI_TR[l]; if (!L) { uiFailed.add(l); return; } if (L.ready) return;
  L.ready = true; for (const x of uiSubj) uiSubjTo(l, x);
  document.documentElement.classList.remove('ui-wait');
  if (uiLang() !== l) return;
  if (typeof render === 'function' && document.getElementById('main')?.childElementCount) render(); else uiSync();
}
function uiLoad(l) {
  if (uiAsked.has(l)) return; uiAsked.add(l);
  const fail = () => { uiFailed.add(l); document.documentElement.classList.remove('ui-wait'); uiSync(); };
  const files = uiFiles(l);
  files.forEach((f, i) => { const s = document.createElement('script'); s.src = f; s.async = false; s.onerror = fail;
    if (i === files.length - 1) s.onload = () => uiLoaded(l); document.head.appendChild(s); });
}
function uiFirst() {   // while the page is still loading: the language this device showed last time
  const l = window.bootLook?.ui && UI_LANGS[window.bootLook.ui] ? window.bootLook.ui : uiLang();
  if (l === 'en' || document.readyState !== 'loading') return;
  uiAsked.add(l); document.write(uiFiles(l).map(f => `<script src="${f}"><\/script>`).join('') + `<script>uiLoaded('${l}')<\/script>`);
}
{ const st = document.createElement('style'); st.textContent = 'html.ui-wait body{visibility:hidden} html[lang=ko] body{word-break:keep-all;overflow-wrap:break-word}'; document.head.appendChild(st); }
function uiSync() {
  let l = uiLang(); if (l === uiOn) return;
  if (!uiReady(l)) {
    if (!uiFailed.has(l)) {   // not here yet: stays as it is until it is (hidden only while the app is starting)
      uiLoad(l); const root = document.documentElement;
      if (root.classList.contains('booting')) { root.classList.add('ui-wait'); setTimeout(() => root.classList.remove('ui-wait'), 5000); }
      return;
    }
    l = 'en'; if (l === uiOn) return;
  }
  uiWatch?.disconnect(); uiWatch = null; if (uiOn !== 'en') uiBack(document.body);
  uiOn = l; document.documentElement.lang = l; window.uiRtlSet?.(!!UI_TR[l]?.rtl); if (l === 'en') return;   // Hebrew and Arabic turn the page around (uirtl.js)
  uiApply(document.body);
  uiWatch = new MutationObserver(list => {
    const todo = new Set();
    for (const m of list) if (m.type === 'childList') m.addedNodes.forEach(n => todo.add(n)); else if (m.type === 'characterData') todo.add(m.target); else if (m.target.nodeType === 1) uiAttrs(m.target);
    for (const n of todo) if (n.isConnected) uiApply(n);
  });
  uiWatch.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: UI_ATTRS });
}
// dates follow the app's language, not the browser's (Arabic with 0–9; Korean and Arabic on the 24-hour clock, so “3:49 PM” is a plain number like everywhere else)
const uiLocale = () => { const l = (navigator.language || '').startsWith(uiOn) ? navigator.language : uiOn; return uiOn === 'ar' ? l.split('-u-')[0] + '-u-hc-h23-nu-latn' : uiOn === 'ko' ? l.split('-u-')[0] + '-u-hc-h23' : l; };
for (const f of ['toLocaleDateString', 'toLocaleTimeString', 'toLocaleString']) {
  const was = Date.prototype[f];
  Date.prototype[f] = function (l, o) { return was.call(this, uiOn !== 'en' && (l == null || (Array.isArray(l) && !l.length)) ? uiLocale() : l, o); };
}
{ const was = Number.prototype.toLocaleString; Number.prototype.toLocaleString = function (l, o) { return was.call(this, l == null && uiOn === 'ar' ? 'en-US' : l, o); }; }
if (typeof views !== 'undefined' && typeof views.settings === 'function') {
  const base = views.settings, mark = '<div class="set-row"><div><b>Background theme and theme color</b>';
  views.settings = function () {
    const k = S.settings.uiLang || '';
    return base.apply(this, arguments).replace(mark, () => `<div class="set-row"><div><b>App language</b><div class="muted small">The language of the menus, games and messages. Your cards stay as you wrote them.</div></div>
      <div class="ctl"><select class="inp" id="setUiLang" aria-label="App language" style="margin:0;min-width:120px"><option value="">Same as this device</option>${Object.entries(UI_LANGS).map(([v, n]) => `<option class="keep-en" value="${v}" ${k === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>` + mark);
  };
  document.addEventListener('change', e => { if (e.target.id !== 'setUiLang') return; if (e.target.value) S.settings.uiLang = e.target.value; else delete S.settings.uiLang; save(); render(); });
  const draw = render; render = function () { uiSync(); return draw.apply(this, arguments); };   // the language first, so dates are right
  uiFirst(); uiSync();
}
