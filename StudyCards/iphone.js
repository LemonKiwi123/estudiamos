'use strict';
/* ================= Only in the iPhone app: free limits, the one-time unlock, and data that is downloaded =================
   Everywhere else (PC, browser, Android) this file does nothing: appFull() is always true there.
   Free: 3 decks, all reviews and quizzes, translations, finding pictures, and the games in FREE_GAMES.
   Unlocked: any number of decks, every game, and syncing with a PC. Decks you already have are never locked or removed.
   Buying goes through Apple (Store.swift). Online translation and picture search must stay free: their terms don't allow selling them. */
const FREE_DECKS = 3, FREE_GAMES = ['match', 'sentence', 'runner'];
const UL_VIEWS = { builder: 'builder', realsent: 'builder', speakgame: 'speak', listenSetup: 'listen', priceSetup: 'priceparty', priceParty: 'priceparty', sagaTitle: 'saga', saga: 'saga',
  trailsTitle: 'trails', trails: 'trails', townSetup: 'wordtown', wordTown: 'wordtown', spinSetup: 'spinspell', spinSpell: 'spinspell', millionaire: 'millionaire', showdownSetup: 'showdown',
  showdown: 'showdown', towerSetup: 'tower', tower: 'tower', numgame: 'numbers', chess: 'chess' };   // page -> game
const UL = { full: false, price: '', busy: false, msg: '', back: null };
try { UL.full = localStorage.getItem('estFull') === '1'; } catch {}
const appFull = () => !window.IosApp || UL.full;
const gameLocked = type => !appFull() && !!type && !FREE_GAMES.includes(type);
/* room for n more decks? */
const deckSpace = () => appFull() ? Infinity : Math.max(0, FREE_DECKS - ((typeof SUBJ_ALL !== 'undefined' && SUBJ_ALL) || S.decks).length);
/* called right before a deck is made: with no room left it opens the unlock page and stops what was going on */
class UnlockNeeded extends Error {}
function deckRoom(n = 1) { if (deckSpace() >= n) return; unlockShow('decks'); throw new UnlockNeeded('Unlock needed'); }
for (const ev of ['error', 'unhandledrejection']) window.addEventListener(ev, e => { if ((e.error || e.reason) instanceof UnlockNeeded) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

function unlockShow(why) { if (view.name !== 'unlock') UL.back = { ...view }; UL.msg = ''; $('#dlg')?.close(); go({ name: 'unlock', why }); ulStatus(); }
async function ulAsk(what) { return webkit.messageHandlers.store.postMessage({ do: what }); }
function ulSet(full) {
  const was = UL.full; UL.full = !!full;
  try { UL.full ? localStorage.setItem('estFull', '1') : localStorage.removeItem('estFull'); } catch {}
  if (was === UL.full) return;
  if (UL.full) { toast('🎉 Thank you! Everything is unlocked.'); if (view.name === 'unlock') { const sync = view.why === 'sync'; ulBack(); if (sync) syncAppConnect(); return; } }
  if (typeof syncSafeToRender !== 'function' || syncSafeToRender()) render();
}
async function ulStatus() {
  try { const r = await ulAsk('status'); if (r.price) UL.price = r.price; ulSet(r.full); } catch {}
  if (view.name === 'unlock') render();
}
async function ulDo(what) {
  if (UL.busy) return; UL.busy = true; UL.msg = ''; render();
  try {
    const r = await ulAsk(what); UL.busy = false;
    if (r.full) return ulSet(true);
    UL.msg = r.state === 'pending' ? 'Waiting for approval. It unlocks by itself as soon as the purchase is approved.'
      : r.state === 'cancelled' ? '' : what === 'restore' ? 'No purchase was found for this Apple account.' : 'The App Store didn’t answer. Check your internet connection and try again.';
  } catch { UL.busy = false; UL.msg = 'The App Store didn’t answer. Check your internet connection and try again.'; }
  if (view.name === 'unlock') render();
}
function ulBack() { const b = UL.back; UL.back = null; go(b && !UL_VIEWS[b.name] && b.name !== 'unlock' || b && appFull() && b.name !== 'unlock' ? b : { name: 'home' }); }
Object.assign(actions, { unlock: () => unlockShow(''), unlockBuy: () => ulDo('buy'), unlockRestore: () => ulDo('restore'), unlockBack: ulBack });
views.unlock = () => {
  const full = appFull(), why = { decks: 'The free version has room for 3 decks.', sync: 'Syncing with your PC is part of the full version.', game: 'This game is part of the full version.' }[view.why] || '';
  return `<section class="panel" style="max-width:560px;margin:0 auto;text-align:center">
    ${typeof mascot === 'function' ? `<div style="display:flex;justify-content:center">${mascot(84)}</div>` : ''}
    <h2 style="margin:8px 0 4px">${full ? 'Full version' : 'Unlock all of Estudiamos'}</h2>
    ${why && !full ? `<p style="margin:0 0 4px"><b>${why}</b></p>` : ''}
    <p class="${full ? '' : 'muted'}" style="margin:0 0 12px">${full ? '<b>Everything is unlocked. Thank you!</b>' : 'One payment. No subscription and no ads.'}</p>
    <ul style="text-align:left;display:inline-block;margin:0 0 14px;padding-left:22px;line-height:1.7">
      <li>As many decks as you want</li><li>Every game, with Lexicon Saga and Wordling Trails</li><li>Say it!: practice speaking</li><li>Sentence Builder, with real sentences</li><li>Sync with Estudiamos on your PC</li></ul>
    ${full ? '<div class="stack" style="gap:8px;align-items:center"><button type="button" class="btn primary" data-act="unlockBack">Close</button></div>' : `<div class="stack" style="gap:8px;align-items:center">
      <button type="button" class="btn primary big" data-act="unlockBuy" ${UL.busy ? 'disabled' : ''}>${UL.busy ? 'One moment…' : UL.price ? `<span>Unlock for</span> <span class="keep-en">${esc(UL.price)}</span>` : 'Unlock'}</button>
      <button type="button" class="btn" data-act="unlockRestore" ${UL.busy ? 'disabled' : ''}>Restore purchase</button>
      <button type="button" class="btn ghost" data-act="unlockBack">Not now</button></div>`}
    <p class="small" role="status" style="min-height:1.4em;margin:10px 0 0">${UL.msg}</p>
    ${full ? '' : '<p class="muted small" style="margin:4px 0 0">Your decks, reviews and quizzes stay free.</p>'}</section>`;
};

if (window.IosApp) {
  window.__estStore = full => ulSet(full);   // Store.swift: a purchase was approved, made on another device, or refunded
  { const base = startGame; startGame = function (type, ...rest) { return gameLocked(type) ? unlockShow('game') : base.call(this, type, ...rest); }; }
  { const base = syncAppConnect; syncAppConnect = function () { return appFull() ? base.apply(this, arguments) : unlockShow('sync'); }; }
  { const base = render; render = function () {
    if (gameLocked(UL_VIEWS[view.name])) { const b = UL.back; UL.back = b || { name: 'home' }; view = { name: 'unlock', why: 'game' }; ulStatus(); }
    const out = base.apply(this, arguments); ulMark(); return out;
  }; }
  { const base = views.settings; views.settings = function () {
    return `<section class="panel" style="margin-bottom:16px"><div class="row-between"><div><h3 style="margin:0">Full version</h3><p class="muted small" style="margin:4px 0 0">${appFull() ? 'Everything is unlocked. Thank you!' : 'Any number of decks, every game, and syncing with your PC.'}</p></div><button type="button" class="btn${appFull() ? '' : ' primary'}" data-act="unlock">See what you get</button></div></section>` + base.apply(this, arguments);
  }; }
  setTimeout(ulStatus, 1500);
}
/* a lock on the games that need the full version */
function ulMark() {
  if (appFull()) return;
  for (const b of document.querySelectorAll('[data-act="startGame"]')) if (gameLocked(b.dataset.type) && !b.querySelector('.ul-lock')) {
    const lock = '<svg class="ul-lock" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    b.insertAdjacentHTML('beforeend', lock); if (b.classList.contains('phm-tile')) Object.assign(b.querySelector('.ul-lock').style, { position: 'absolute', top: '8px', right: '8px', opacity: '.7' }), b.style.position = 'relative';
    else b.querySelector('.ul-lock').style.cssText = 'margin-left:6px;vertical-align:-2px';
  }
}

/* ---------- Real sentences and the Chinese word list: downloaded once, then kept on the device ----------
   They have Creative Commons licenses, which don't allow copy protection, so they aren't shipped inside the App Store's
   file (prepare.js leaves them out). They come from the project's public GitHub page, where anyone can copy them. */
const APPDATA = 'https://raw.githubusercontent.com/LemonKiwi123/estudiamos/main/StudyCards/data/';
const netFetch = window.fetch.bind(window);
async function appDataText(name) {
  const key = 'appdata:' + name, kept = await kvGet(key).catch(() => null);
  if (kept) return kept;
  const r = await netFetch(APPDATA + name); if (!r.ok) throw new Error('download ' + r.status);
  const text = await r.text(); JSON.parse(text);      // half a file isn't kept
  await kvPut(key, text).catch(() => {}); return text;
}
let zhFilled = !window.IosApp, zhBusy = false;
async function zhFill() {
  if (zhFilled || zhBusy) return; zhBusy = true;
  try {
    const j = JSON.parse(await appDataText('zh-words.json'));
    for (const x of j.char.split(' ')) ZH_PY_CHAR.set(x[0], x.slice(1));
    for (const x of j.word.split(' ')) { const [w, p] = x.split(':'); ZH_PY_WORD.set(w, p); }
    ZH_VOCAB_LIST.length = 0; ZH_VOCAB.clear(); j.vocab.split(' ').forEach((w, i) => { ZH_VOCAB_LIST.push(w); ZH_VOCAB.set(w, i); });
    RS_DICT_SRC.zh = j.dict; const m = new Map();
    for (const line of j.dict.split('\n')) { const [w, t, g] = line.split('|'); if (w && !m.has(w.trim())) m.set(w.trim(), [(t || '').trim() || null, (g || '').trim()]); }
    RS_DICT.zh = m; zhFilled = true;
    if (typeof syncSafeToRender !== 'function' || syncSafeToRender()) render();
  } catch (e) { console.warn('Chinese words:', e.message); } finally { zhBusy = false; }
}
if (window.IosApp) {
  window.fetch = async (url, opt) => {
    const m = typeof url === 'string' && url.match(/^data\/(real-[a-z]+\.json)$/);
    if (!m) return netFetch(url, opt);
    if (m[1] === 'real-zh.json') await zhFill();
    return new Response(await appDataText(m[1]), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  // Chinese cards show their pinyin, so the word list is fetched as soon as there is a Chinese deck
  const look = () => { if (zhFilled) return; try { if (S.decks.some(d => /^(zh|cmn)/i.test(d.frontLang || '') || /^(zh|cmn)/i.test(d.backLang || ''))) zhFill(); } catch {} };
  setTimeout(look, 2500); setInterval(look, 20000);
}
