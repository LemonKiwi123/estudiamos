'use strict';
/* ================= Phones (760px and narrower) =================
   - ☀️ Today: the first page is a short plan for the day (cards, one deck, a game, weak words, reminders) with ticks.
   - 🗂️ Decks: your folders and decks on their own page, one slim row each. Everything else is in the ⋯ menus.
   - A bar at the bottom (Today, Decks, Games, More) instead of the menu that scrolled sideways.
   Settings → Phone layout switches back to the desktop pages ("Desktop portable").
   Tablets and computers keep the normal home page, unless you choose Settings → Computer layout → Simple: the same pages, with the bar
   at the top of the window (deskSimple() in layout.js, "Simple layout on a computer" in index.html). phoneUI() is in layout.js too. Loaded near the end, after subjects.js. */

/* ---------- Today's plan ---------- */
const phDue = d => { const c = deckCounts(d); return c.new + c.learn + c.review; };
const phPool = () => { const f = favDecks(); return f.length ? f : S.decks; };   // the plan picks from your ★ favorites; no favorites yet: from all your decks
const phMostDue = skip => phPool().filter(d => d.id !== skip).map(d => [phDue(d), d]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0])[0]?.[1] || null;
const phToday = t => !!t && dateKey(t) === dateKey();
/* the deck picked for today stays the same all day, so it can be ticked off. Kept on this phone only, one for each profile. */
function phDeck() {
  const key = 'estudiar-phone-plan-' + (typeof currentProfileId !== 'undefined' ? currentProfileId : '');
  let p = null; try { p = JSON.parse(localStorage.getItem(key)); } catch {}
  const kept = p?.day === dateKey() && deckById(p.deck); if (kept && (phPool().includes(kept) || !phDue(kept))) return kept;
  const d = phMostDue(); if (d) try { localStorage.setItem(key, JSON.stringify({ day: dateKey(), deck: d.id })); } catch {}
  return d;
}
/* Say it! or Listen & tap, whichever has words you miss: { kind, lang, n, done, deck } */
function phWeak() {
  let best = null;
  for (const kind of ['speech', 'hearing']) for (const lang of spLangs(kind)) {
    const deck = phPool().filter(d => skLang(d) === lang).sort((a, b) => cardsOf(b.id).length - cardsOf(a.id).length)[0]; if (!deck) continue;   // only languages you have a favorite deck in
    const n = spStats(lang, kind).weak.length, done = !!S[kind][lang].d[dateKey()];
    if ((n || done) && (!best || (done && !best.done) || (done === best.done && n > best.n))) best = { kind, lang, n, done, deck: deck.id };
  }
  return best;
}
const phS = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function phPlan() {
  const items = [], act = dayActivity(), goal = dailyGoal(), d = phDeck(), due = d ? phDue(d) : 0, next = due ? d : phMostDue(d?.id);
  const any = d || [...phPool(), ...S.decks].find(x => cardsOf(x.id).length), study = next ? `data-act="study" data-id="${next.id}"` : any ? `data-act="quickStart" data-id="${any.id}"` : '';
  if (study) items.push({ done: act >= goal, title: `Study ${phS(goal, 'card')}`, sub: act >= goal ? `${phS(act, 'card')} today` : `${act} of ${goal} so far`, attrs: study });
  if (d) items.push({ done: !due, title: esc(d.name), sub: due ? `${phS(due, 'card')} to study` : 'Done for today', attrs: `data-act="${due ? 'study' : 'openDeck'}" data-id="${d.id}"`, go: due ? `Study ${phS(due, 'card')}` : '' });
  const played = (S.history || []).find(h => phToday(h.when) && !isQuizResult(h)), last = Object.entries(S.gameLast || {}).filter(([, t]) => phToday(t)).sort((a, b) => b[1] - a[1])[0];
  const type = played?.type || last?.[0], gd = phGameDeck(phPool()) || phGameDeck();
  if (gd) items.push({ done: !!type, title: 'Play a game', sub: type ? GAMES[type]?.title || RESULT_TYPES[type]?.name || 'Played today' : `With ${esc(gd.name)}`, attrs: `data-act="games" data-id="${gd.id}"` });
  const w = phWeak();
  if (w) items.push({ done: w.done, title: w.kind === 'speech' ? 'Practice your speaking' : 'Practice your listening', sub: w.done ? 'Practiced today' : `${phS(w.n, 'weak word')} in ${esc(SP_TEXT[w.kind].game)}`,
    attrs: w.n ? `data-act="phWeak" data-kind="${w.kind}" data-k="${w.lang}" data-id="${w.deck}"` : `data-act="spOpen" data-kind="${w.kind}"` });
  const end = startOfDay(Date.now()) + DAY - 1;
  for (const r of remList().filter(r => phToday(r.doneAt) || (!r.done && r.at <= end)).sort((a, b) => a.at - b.at)) {
    const open = !r.done && r.at <= end;
    items.push({ rem: r, done: !open, title: esc(r.text), sub: open ? `🔔 ${r.at > Date.now() ? '' : phToday(r.at) ? 'Now · ' : 'Since '}${remWhen(r.at)}` : '🔔 Done today', attrs: 'data-act="phBoxes"' });
  }
  return { items, next: due ? null : next, streakSafe: streakDoneToday() };
}
function phPlanHtml() {
  const { items, next } = phPlan(), done = items.filter(x => x.done), todo = items.filter(x => !x.done);
  const main = todo.find(x => x.go) || todo.find(x => !x.rem);   // the one with the big button
  const row = x => {
    const tick = x.rem && !x.done ? `<button type="button" class="phm-tick" data-hb="remDone" data-id="${x.rem.id}" title="Done" aria-label="Done: ${x.title}"></button>` : `<span class="phm-tick${x.done ? ' ok' : ''}" role="img" aria-label="${x.done ? 'Done' : 'Not done yet'}">${x.done ? '✓' : ''}</span>`;
    const text = `<span class="phm-t"><b>${x.title}</b><span class="small">${x.sub}</span></span>`;
    if (x === main) return `<li class="phm-item main"><div class="phm-line">${tick}${text}</div><button type="button" class="btn primary" ${x.attrs}>${x.go || 'Start'}</button></li>`;
    return `<li class="phm-item${x.done ? ' done' : ''}">${tick}<button type="button" class="phm-open" ${x.attrs}>${text}<span class="phm-go" aria-hidden="true">›</span></button></li>`;
  };
  return `<section id="phPlan">
    <div class="phm-head"><h2>Today</h2><span class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span></div>
    ${items.length ? `<div class="phm-bar" role="progressbar" aria-label="Today’s plan" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${done.length}"><div style="width:${done.length / items.length * 100}%"></div></div>
    <div class="muted small phm-n">${done.length} of ${items.length} done</div>` : ''}
    ${items.length && !todo.length ? mascotSays('That’s everything for today. See you tomorrow!', 'happy', 84) : ''}
    <ul class="phm-list">${[...done, ...(main ? [main] : []), ...todo.filter(x => x !== main)].map(row).join('')}</ul>
    ${next ? `<button type="button" class="phm-row" data-act="study" data-id="${next.id}"><span class="phm-t"><b>Want more? ${esc(next.name)}</b><span class="small">${phS(phDue(next), 'card')} to study</span></span><span class="phm-go" aria-hidden="true">›</span></button>` : ''}
  </section>`;
}
let phBoxesOpen = false;   // reminders and notes are folded away until you open them
function phTodayHtml() {
  const now = Date.now(), rems = remList().filter(r => !r.done).length, notes = noteList().length;
  const needBackup = !(typeof SYNC !== 'undefined' && SYNC.enabled) && S.cards.length >= 15 && (!S.lastBackup || now - S.lastBackup > 7 * DAY);
  return `<div class="phm-today">
    ${needBackup ? `<div class="banner"><span>${S.lastBackup ? 'It’s been over a week since your last backup.' : 'You haven’t made a backup yet.'}</span><button type="button" class="btn sm primary" data-act="backup">Back up now</button></div>` : ''}
    ${updBanner()}
    ${phPlanHtml()}
    ${S.decks.length ? ''   /* your decks have their own tab in the bar */
      : `<div class="empty">${mascotSays('¡Hola! You don’t have any decks yet. Make one, or bring in cards you already have.', 'happy', 110)}<div class="row" style="justify-content:center;margin-top:12px"><button type="button" class="btn primary" data-act="newDeck">+ New deck</button><button type="button" class="btn" data-act="importFile">Import file…</button></div></div>`}
    <div class="phm-hb${phBoxesOpen ? ' open' : ''}"><button type="button" class="phm-row phm-boxes" data-act="phBoxes" aria-expanded="${phBoxesOpen}"><span class="phm-t"><b>🔔 Reminders and notes</b><span class="small">${phS(rems, 'reminder')} · ${phS(notes, 'note')}</span></span><span class="phm-go" aria-hidden="true">${phBoxesOpen ? '▾' : '▸'}</span></button>
    ${phBoxesOpen ? homeBoxesHtml() : ''}</div></div>`;   // one card: the reminders and the sticky notes open inside it
}
/* ticking a reminder (or adding one) changes the plan too */
{ const redraw = window.homeBoxesRedraw;
  window.homeBoxesRedraw = function () {
    const r = redraw.apply(this, arguments), p = document.getElementById('phPlan');
    if (p) { p.outerHTML = phPlanHtml(); const s = document.querySelector('.phm-boxes .small'); if (s) s.textContent = `${phS(remList().filter(x => !x.done).length, 'reminder')} · ${phS(noteList().length, 'note')}`; }
    return r;
  }; }

/* ---------- Decks ---------- */
function phDecksHtml() {
  const now = Date.now(), row = d => deckRow(d, now);
  return `<div class="phm-head phm-dhead"><h2>${view.favOnly ? '⭐ Favorite decks' : 'Your decks'}</h2>
      ${S.decks.length ? `<button type="button" class="icon-btn fav-star${view.favOnly ? ' on' : ''}" data-act="showFavs" aria-pressed="${!!view.favOnly}" aria-label="${view.favOnly ? 'Show all decks' : 'Show only your favorite decks'}">${view.favOnly ? '★' : '☆'}</button>` : ''}
      <button type="button" class="btn primary" id="phAdd" data-act="phAdd" aria-label="Add a deck or folder">＋ Add</button></div>
    ${view.favOnly ? '' : subjectTabs()}
    ${!S.decks.length ? (homeSubj() ? subjEmptyHtml() : `<div class="empty">${mascotSays('¡Hola! You don’t have any decks yet. Tap <b>＋ Add</b> to make one or bring in cards.', 'happy', 110)}</div>`)
      : view.favOnly ? favHomeList(now, row) : `<div class="deck-list">${deckSections(row)}</div>`}`;
}
{ const home = views.home;
  views.home = function () {
    if (!phoneUI() || (view.folderId && folderById(view.folderId))) return home.apply(this, arguments);
    if (!view.decks && !view.favOnly) return phTodayHtml();
    const k = homeSubj();
    return k ? subjWithDecks(S.decks.filter(d => deckSubject(d) === k), phDecksHtml) : phDecksHtml();
  }; }
/* "home" means Today, unless you were looking at your decks */
const phOnDecks = () => view.name === 'deck' || (view.name === 'home' && !!(view.decks || view.favOnly || view.folderId));
{ const g = window.go;
  window.go = function (v) {
    if (phoneUI() && v?.name === 'home' && !v.folderId && !v.today && phOnDecks()) v = { ...v, decks: true };
    return g.call(this, v);
  }; }

/* ---------- Games: the bar opens them for the deck you played last, and you can switch decks there ---------- */
function phGameDeck(from = S.decks) {
  const ok = d => d && cardsOf(d.id).length >= 2, h = (S.history || []).find(h => !isQuizResult(h) && from.some(d => d.id === h.deckId && ok(d)));
  return h ? deckById(h.deckId) : from.filter(ok).sort((a, b) => phDue(b) - phDue(a) || cardsOf(b.id).length - cardsOf(a.id).length)[0] || null;
}
/* one box for each game, like in More. What each game is sits in a list underneath; a locked one says what it needs */
function phGamesHtml(d) {
  const av = gameAvail(d), list = gameOrder(Object.entries(GAMES).filter(([k]) => gameFitsSubject(k, d)), av), icon = (k, g) => (k === 'runner' && mascot(30)) || g.emoji;
  return `<div class="phm-head"><h2>Games</h2></div>
    <label class="phm-pick"><span class="muted small">Play with</span><select class="inp" id="phGameDeck">${S.decks.filter(x => cardsOf(x.id).length || x.id === d.id).map(x => `<option value="${x.id}" ${x.id === d.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
    <div class="phm-tiles phm-games">${list.map(([k, g]) => `<button type="button" class="phm-tile${av[k].ok ? '' : ' locked'}" ${av[k].ok ? `data-act="startGame" data-type="${k}" data-id="${d.id}"` : `data-act="phLocked" data-why="${esc(av[k].info)}"`}><span class="phm-i" aria-hidden="true">${icon(k, g)}</span>${esc(g.title)}${av[k].ok ? '' : '<span class="phm-lock" role="img" aria-label="Locked">🔒</span>'}</button>`).join('')}</div>
    ${deckSubject(d) === 'lang' && cardsOf(d.id).some(c => !c.example && c.front) ? `<button type="button" class="phm-row" data-act="fillExamples" data-id="${d.id}"><span class="phm-t"><b>✨ Add example sentences</b><span class="small">Finish the sentence and Listen &amp; tap use them</span></span><span class="phm-go" aria-hidden="true">›</span></button>` : ''}
    <button type="button" class="phm-row" data-act="spOpen" data-kind="all" data-id="${d.id}"><span class="phm-t"><b>📊 Stats</b><span class="small">Quizzes, quick reviews and games, and the words to practice</span></span><span class="phm-go" aria-hidden="true">›</span></button>
    <details class="phm-about"><summary>What is each game?</summary><dl>${list.map(([k, g]) => `<dt>${icon(k, g)} ${esc(g.title)}</dt><dd>${g.desc}<span class="muted small">${esc(av[k].info)}</span></dd>`).join('')}</dl></details>`;
}
{ const games = views.games;
  views.games = function () { const d = phoneUI() && deckById(view.deckId); return d ? phGamesHtml(d) : games.apply(this, arguments); }; }
actions.phLocked = el => toast('🔒 ' + el.dataset.why);
document.addEventListener('change', e => { if (e.target.id === 'phGameDeck') go({ name: 'games', deckId: e.target.value }); });

/* ---------- the bar, and More ---------- */
const PH_TABS = [['today', '☀️', 'Today'], ['decks', '🗂️', 'Decks'], ['games', '🎮', 'Games'], ['more', '☰', 'More']];
function phTab() {
  if (view.name === 'home') return phOnDecks() ? 'decks' : 'today';
  if (['deck', 'study', 'quick', 'quiz', 'quizSetup', 'quizResults', 'quickStart', 'quickDone'].includes(view.name)) return 'decks';
  if (view.name === 'games' || view.name === 'gameResults' || /Setup$|Title$/.test(view.name) || ['numgame', 'speakgame'].includes(view.name) || PLAYING.includes(view.name)) return 'games';
  return 'more';
}
function phBar() {
  const desk = deskSimple(); phStyle.disabled = !desk && phoneClassic(); phStyle.media = desk ? 'all' : PHONE_MQ; document.documentElement.classList.toggle('desk-simple', desk || (view.name === 'profiles' && !!window.bootLook?.desk && !phoneSize()));   // choosing a profile: like last time
  let b = document.getElementById('phBar');
  if (!b) {
    b = document.createElement('div'); b.id = 'phBar'; b.setAttribute('role', 'navigation'); b.setAttribute('aria-label', 'Main menu');
    b.innerHTML = PH_TABS.map(([k, e, l]) => `<button type="button" data-act="phTab" data-k="${k}"${k === 'more' ? ' id="phMore" aria-haspopup="dialog"' : ''}><span class="phm-i" aria-hidden="true">${e}</span>${l}</button>`).join('');
  }
  const home = desk ? document.querySelector('header.top .inner') : document.body;   // computers: the tabs sit in the bar at the top
  if (b.parentNode !== home) desk ? home.querySelector('.brand').after(b) : home.append(b);
  const off = !S?.settings || (!desk && phoneClassic()) || view.name === 'profiles' || (typeof currentProfileId !== 'undefined' && !currentProfileId) || (!desk && document.body.classList.contains('in-game'));
  b.hidden = off; document.body.classList.toggle('phm-barred', !off && !desk);
  const cur = phTab(); for (const x of b.children) { const on = x.dataset.k === cur; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); }
  document.getElementById('phMore').classList.toggle('dot', !!document.querySelector('#navPacks.dot:not([hidden])'));
}
{ const draw = window.render; window.render = function () { const r = draw.apply(this, arguments); try { phBar(); } catch (e) { console.error(e); } return r; }; }
function phMoreOpen() {
  let s = document.getElementById('phSheet');
  if (!s) {
    s = document.createElement('dialog'); s.id = 'phSheet'; s.setAttribute('aria-label', 'More'); document.body.append(s);
    s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-act],[data-phm-close]')) s.close(); });
  }
  const tiles = [...document.querySelectorAll('header.top nav button')].filter(b => !b.hidden && b.dataset.nav !== 'home')
    .map(b => `<button type="button" class="phm-tile${b.classList.contains('on') ? ' on' : ''}${b.classList.contains('dot') ? ' dot' : ''}" data-act="${b.dataset.act}"><span class="phm-i" aria-hidden="true">${b.querySelector('.ni').innerHTML}</span>${esc(b.querySelector('.nt').textContent)}</button>`);
  tiles.splice(-1, 0, '<button type="button" class="phm-tile" data-act="streakCalendar"><span class="phm-i" aria-hidden="true">📅</span>Calendar</button>');   // before Settings
  s.innerHTML = `<div class="phm-sheet"><div class="phm-head"><h2>More</h2><button type="button" class="icon-btn" data-phm-close aria-label="Close">✕</button></div><div class="phm-tiles">${tiles.join('')}</div><button type="button" class="phm-row" data-act="${deskSimple() ? 'deskLayout' : 'phLayout'}" data-k="${deskSimple() ? 'full' : 'desktop'}"><span class="phm-t"><b>🖥️ Use the ${deskSimple() ? 'full' : 'desktop portable'} layout</b><span class="small">The full home page and menu, as before</span></span><span class="phm-go" aria-hidden="true">›</span></button>${cmLinksHtml()}</div>`;
  s.showModal();
}
{ const home = actions.home;
  Object.assign(actions, {
    home: el => !phoneUI() ? home(el) : go(el?.closest?.('#main') ? { name: 'home', decks: true } : { name: 'home', today: true }),   // "← Decks" links in a page, or the logo
    phDecks: () => go({ name: 'home', decks: true }),
    phAdd: el => popMenu(el, [['🗂️ New deck', 'newDeck'], ['📁 New folder', 'newFolder'], ['📥 Import file…', 'importFile']]),
    phLayout: el => { S.settings.phoneLayout = el.dataset.k; save(); go({ name: 'home', today: true }); toast(el.dataset.k === 'desktop' ? 'Desktop portable layout. You can switch back in Settings' : 'Simple phone layout is on'); },
    deskLayout: el => { S.settings.deskLayout = el.dataset.k; save(); go({ name: 'home', today: true }); toast('Full layout. You can switch back in Settings'); },
    phBoxes: () => { phBoxesOpen = !phBoxesOpen; render(); if (phBoxesOpen) document.querySelector('.phm-boxes')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
    phWeak: el => { view.kind = el.dataset.kind; view.deckId = el.dataset.id; return spPractice(el.dataset.k); },
    phTab: el => {
      const k = el.dataset.k; if (k === 'more') return phMoreOpen();
      if (k === 'today') return go({ name: 'home', today: true });
      if (k === 'decks') return go({ name: 'home', decks: true });
      const d = phGameDeck(); return d ? go({ name: 'games', deckId: d.id }) : toast('Games need a deck with at least 2 cards');
    },
  }); }
/* Settings → Computer layout and Phone layout, under Appearance */
{ const base = views.settings, mark = '<div class="set-row"><div><b>Background theme and theme color</b>';
  views.settings = function () {
    return base.apply(this, arguments).replace(mark, () => `${PHONE_SCREEN ? '' : `<div class="set-row"><div><b>Computer layout</b><div class="muted small">Simple is like the phone version: a short plan for today, four tabs at the top, and a plain background with dark line icons. Full has the side menu and everything on the home page. This only changes computers and tablets.</div></div>
      <div class="ctl"><select class="inp" id="setDeskLayout" aria-label="Computer layout" style="margin:0;min-width:120px"><option value="full">Full</option><option value="simple" ${S.settings.deskLayout === 'simple' ? 'selected' : ''}>Simple</option></select></div></div>
      `}<div class="set-row"><div><b>Phone layout</b><div class="muted small">Simple opens on a short plan for today, with a bar at the bottom. Desktop portable shows the full home page and menu, like on a computer. This only changes phones.</div></div>
      <div class="ctl"><select class="inp" id="setPhoneLayout" aria-label="Phone layout" style="margin:0;min-width:120px"><option value="simple">Simple</option><option value="desktop" ${phoneClassic() ? 'selected' : ''}>Desktop portable</option></select></div></div>
      ${phoneClassic() ? '' : `<div class="set-row"><div><b>Phone style</b><div class="muted small">Eggshell gives the simple phone layout a plain background and dark line icons. My own uses your background theme and the icons you chose here. This only changes phones.</div></div>
      <div class="ctl"><select class="inp" id="setPhoneStyle" aria-label="Phone style" style="margin:0;min-width:120px"><option value="calm">Eggshell</option><option value="own" ${S.settings.phoneStyle === 'own' ? 'selected' : ''}>My own</option></select></div></div>`}` + mark);
  };
  document.addEventListener('change', e => { const k = { setDeskLayout: 'deskLayout', setPhoneLayout: 'phoneLayout', setPhoneStyle: 'phoneStyle' }[e.target.id]; if (!k) return; S.settings[k] = e.target.value; save(); const y = scrollY; render(); scrollTo(0, y); }); }
/* turning the phone sideways (or resizing a window) can switch between the two home pages */
matchMedia(PHONE_MQ).addEventListener('change', () => {
  if (S?.settings) phBar();   // the bar moves between the top and the bottom
  if (S?.settings) { applyScene(); glSync(); }   // the background and icons follow the layout
  document.getElementById('phSheet')?.close();
  if (['home', 'games'].includes(view?.name) && S?.settings && !document.getElementById('dlg').open && !document.activeElement?.matches('input,textarea,[contenteditable=true]')) render();
});
/* a new day while the app was asleep: start the new plan */
let phDay = null;
document.addEventListener('visibilitychange', () => { if (document.hidden) { phDay = dateKey(); return; } if (phDay && phDay !== dateKey() && document.getElementById('phPlan')) render(); });

document.head.insertAdjacentHTML('beforeend', '<style>#phBar,#phSheet:not([open]){display:none}</style>');
const phStyle = document.createElement('style'); phStyle.media = PHONE_MQ;   // phBar() makes it count everywhere when the computer layout is Simple
{ const st = phStyle; st.textContent = `
  header.top nav,header.top .trophy-chip{display:none!important}
  header .inner{padding-bottom:8px;flex-wrap:nowrap} header .brand{min-width:0;overflow:hidden;padding:8px 0 8px 8px;margin:-8px auto -8px -8px} header .inner>:not(.brand,.pmenu){flex:none}
  @media (max-width:359px){ header .inner{gap:2px} header .brand{font-size:16px} }
  .phm-head{display:flex;align-items:baseline;gap:10px;margin:0 0 10px} .phm-head h2{margin:0;font-size:26px;flex:none} .phm-head .muted{font-size:14px;margin-left:auto;text-align:right}
  .phm-dhead,#phSheet .phm-head{align-items:center} .phm-dhead h2,#phSheet h2{flex:1;font-size:22px}
  .phm-bar{height:8px;border-radius:99px;background:color-mix(in srgb,var(--text) 12%,var(--surface));overflow:hidden} .phm-bar>div{height:100%;background:var(--good);border-radius:99px;transition:width .3s}
  .phm-n{margin:6px 0 10px}
  .phm-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .phm-item,.phm-row{background:var(--surface);border:1px solid var(--border);border-radius:14px}
  .phm-item{display:flex;align-items:center;gap:12px;padding:0 0 0 14px}
  .phm-item.main{display:block;padding:14px;border:2px solid var(--accent)} .phm-line{display:flex;align-items:center;gap:12px} .phm-item.main .btn{width:100%;margin-top:12px;min-height:46px;font-size:16px}
  .phm-tick{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid color-mix(in srgb,var(--text) 45%,var(--surface));display:grid;place-items:center;padding:0;background:none;font-weight:700;font-size:14px;position:relative;color:#fff}
  .phm-tick.ok{background:var(--good);border-color:var(--good)} button.phm-tick{cursor:pointer} button.phm-tick::after{content:"";position:absolute;inset:-12px}
  .phm-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;overflow-wrap:anywhere;text-align:left} .phm-t b{font-size:16px;font-weight:600} .phm-t .small{color:var(--muted)}
  .phm-item.done .phm-t b{font-weight:500;color:var(--muted)}
  .phm-open,.phm-row{font:inherit;color:inherit;cursor:pointer;display:flex;align-items:center;gap:12px;text-align:left;min-height:58px}
  .phm-open{flex:1;min-width:0;background:none;border:0;padding:9px 14px 9px 0} .phm-row{width:100%;padding:9px 14px;margin-top:10px}
  .phm-go{flex:none;color:var(--muted);font-size:20px}
  .phm-hb{margin-top:10px;background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden}
  .phm-hb>.phm-row{margin:0;border:0;border-radius:0;background:none}
  .phm-hb .home-boxes{display:block;margin:0}
  .phm-hb .home-box.panel{background:none;border:0;border-top:1px solid var(--border);border-radius:0;box-shadow:none;margin:0;padding:12px 14px 14px}
  .phm-pick{display:block;margin:0 0 14px} .phm-pick .inp{width:100%;margin:4px 0 0}
  #phBar:not([hidden]){display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--surface);border-top:1px solid var(--border);padding:0 max(4px,env(safe-area-inset-right)) env(safe-area-inset-bottom) max(4px,env(safe-area-inset-left))}
  #phBar button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:56px;border:0;background:none;font:inherit;font-size:12px;color:var(--muted);cursor:pointer;position:relative}
  #phBar .phm-i{font-size:20px;line-height:1.15;filter:grayscale(1);opacity:.75} #phBar .on{color:var(--accent);font-weight:700} #phBar .on .phm-i{filter:none;opacity:1}
  #phMore.dot::after{content:"";position:absolute;top:7px;left:calc(50% + 10px);width:9px;height:9px;border-radius:50%;background:var(--again)}
  body:has(.ed-tools.docked) #phBar{display:none}
  body.phm-barred #main{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
  body.phm-barred :is(#toast,#undoToast,#friendToast){bottom:calc(70px + env(safe-area-inset-bottom))}
  body.phm-barred .math-fab{bottom:calc(68px + env(safe-area-inset-bottom))} body.phm-barred .math-pop{bottom:calc(126px + env(safe-area-inset-bottom));max-height:calc(100dvh - 150px)}
  #phSheet[open]{display:block;position:fixed;inset:auto 0 0;width:100%;max-width:none;margin:0;border:0;border-radius:20px 20px 0 0;padding:16px 14px calc(14px + env(safe-area-inset-bottom));background:var(--surface);color:var(--text);max-height:88dvh;overflow:auto}
  .phm-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .phm-tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:74px;padding:8px 4px;border:1px solid var(--border);border-radius:14px;background:var(--surface2);color:var(--text);font:inherit;font-size:14px;cursor:pointer} .phm-tile .phm-i{font-size:24px;line-height:1.1}
  .phm-games .phm-tile{min-height:92px;background:var(--surface);line-height:1.25} .phm-games .phm-i{font-size:30px;min-height:33px} .phm-tile.locked{color:var(--muted)} .phm-tile.locked .phm-i{filter:grayscale(1);opacity:.5} .phm-lock{position:absolute;top:6px;right:8px;font-size:12px}
  .phm-about{margin-top:10px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:0 14px} .phm-about summary{padding:14px 0;font-weight:600;cursor:pointer} .phm-about dl{margin:0 0 14px} .phm-about dt{font-weight:600;margin-top:10px} .phm-about dd{margin:2px 0 0} .phm-about dd .small{display:block}
  .phm-tile.on{border-color:var(--accent);color:var(--accent);font-weight:600} .phm-tile.dot::after{content:"";position:absolute;top:9px;right:9px;width:9px;height:9px;border-radius:50%;background:var(--again)}
  .deck.deck-row{display:grid;grid-template-columns:minmax(0,1fr) 44px 44px;gap:0;padding:8px 8px 2px 13px} .deck-row .dr-main{grid-area:1/1/3/2;padding:2px 18px 8px 0;justify-content:center} .deck-row .dr-btns{grid-area:1/2/2/4;margin:0 10px 0 -10px} .deck-row .dr-btns .btn:first-child{width:100%;min-width:0} .deck-row [data-act=deckMenu]{grid-area:2/2} .deck-row .fav-star{grid-area:2/3} .deck-row>.icon-btn{width:44px;height:42px;padding:0;font-size:20px} .deck-row .dr-name{white-space:normal} .deck-row .dr-sub .muted{display:none}
  .deck-row .dr-btns{width:auto;display:flex} .deck-row .dr-btns .btn:not([data-act=study]),.fv-top .seg-mini{display:none}
  .popmenu{max-height:calc(100dvh - 16px);overflow-y:auto}
  .deck-list .folder-icon,.folder-view .folder-icon{display:none}   /* no emoji on the folder bars */
  .folder-head .folder-toggle{display:none}   /* no arrow: tapping the bar itself opens and closes the folder (see folderSection) */
  .folder-head[data-act=toggleFolder]{cursor:pointer}   /* iPhones only send taps on things that look clickable */
  /* 🔘 raised look: buttons and boxes you can tap float a little above the page, and sink when pressed (dark mode: a faint light edge on top, since shadows hardly show there) */
  :root{--lift:0 1px 3px rgba(0,0,0,.26),0 4px 10px rgba(0,0,0,.2);--lift-down:0 1px 2px rgba(0,0,0,.3)} :root[data-theme=dark]{--lift:inset 0 1px 0 rgba(255,255,255,.1),0 1px 3px rgba(0,0,0,.85),0 5px 12px rgba(0,0,0,.75);--lift-down:0 1px 2px rgba(0,0,0,.6)}
  .btn:not(.ghost,:disabled),.deck-list .folder-head,body .deck.deck-row,.phm-tile,.phm-item,.phm-row,.phm-hb,.phm-about,.subj-tab:not(.ghost),.game-card,.opt,.rate button,.seg label{box-shadow:var(--lift)}
  .phm-hb>.phm-row{box-shadow:none}
  .btn:not(.ghost,:disabled),.folder-head[data-act],button.phm-row,.phm-tile,.subj-tab,.opt,.rate button,.seg label{transition:background .12s,border-color .12s,transform .08s,box-shadow .08s}
  .btn:not(.ghost,:disabled):active,.folder-head[data-act]:active:not(:has(button:active)),.phm-tile:active,.subj-tab:not(.ghost):active,.opt:not(:disabled):active,.rate button:active,.seg label:active{box-shadow:var(--lift-down);transform:translateY(1px)}
  .subj-tabs{padding-bottom:14px;margin-bottom:2px}   /* room for the shadow: this row scrolls sideways, which cuts off anything outside it */
  .phm-list,.phm-tiles{gap:10px}
  /* calm colors: buttons, tiles and folder bars are a soft cream (dark gray in dark mode) with a thin border; white boxes hold the decks.
     Color is kept for what's chosen, for right / wrong, and as a dot with each folder's own color */
  :root{--key:color-mix(in srgb,var(--surface) 45%,var(--surface2));--key-line:color-mix(in srgb,var(--text) 17%,var(--surface))}
  .btn:not(.ghost,.danger),.phm-tile:not(.on),.phm-games .phm-tile:not(.on),.rate button{background:var(--key);border-color:var(--key-line)} .btn.primary{color:var(--text);font-weight:600}
  /* ...but blue stays where it means something: the option that's chosen (the small buttons in Art, Coding, World...), a right answer (those are disabled), a switch that's on */
  .btn.on,.btn.primary:is(.sm:not([data-act=study],[data-act=resumeQuiz],[data-act=backup],[data-act=fillExamples],[data-act=bulkAdd],[data-act=pgServe],[data-act=streakWarnGo],[data-act=updOpen]),:disabled,[aria-pressed=true],[data-tipp]){background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
  .deck-list .folder.colored .folder-head,.folder-view .folder-head{background:var(--key)!important;border-color:var(--key-line)!important;color:var(--text)!important}
  .folder.colored .folder-head :is(.muted,.icon-btn){color:var(--muted)!important;opacity:1!important}
  .folder.colored .folder-name::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--fc);margin-inline-end:10px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}
  .phm-item.main{border:1px solid var(--key-line);padding:15px}
  .ph-calm #phBar .on{color:var(--text)} .ph-calm #phBar .phm-i{padding:2px 16px;border-radius:99px} .ph-calm #phBar .on .phm-i{background:color-mix(in srgb,var(--text) 10%,var(--surface))}   /* the tab you're on: dark and bold with a soft pill, not blue */
  /* a little deeper than the computer's #f5f4f0, which looks plain white on a bright phone screen */
  :root.ph-calm:not([data-theme=dark],[style*="--bg:"]),:root.ph-calm:not([data-theme=dark],[style*="--bg:"]) body.look-pro{--bg:#efece2}
  :root.ph-calm:not([data-theme=dark],[style*="--surface:"]){--surface:#f8f6ef;--surface2:#ece8dc;--border:#ddd8ca;--key:#f2efe6;--key-line:#d6d1c3}   /* boxes: a little lighter than the page instead of white */
  :root.ph-calm:not([data-theme=dark],[style*="--surface:"]) :is(.flash,.pv-card,table.cards td.txt){--surface:#fff;background:#fff}   /* the index cards themselves stay white, also the front and back in a deck's card list */
  :root.ph-calm:not([data-theme=dark],[style*="--surface:"]) :is(.field input,.field textarea,input.inp,textarea.inp,.ed-area,.type-row input,.ng-typeform input):not(.bad,.ok,.wrong,.correct,[type=range],[type=color],[type=checkbox],[type=radio]){background:#fff}   /* and so do the boxes you type in */
  /* dark mode too: cards and typing boxes are white, so everything on them goes back to the light mode's colors */
  :root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.flash,.pv-card,table.cards td.txt,.inp-wrap>.icon-btn),:root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.field input,.field textarea,input.inp,textarea.inp,.ed-area,.type-row input,.ng-typeform input):not(.bad,.ok,.wrong,.correct,[type=range],[type=color],[type=checkbox],[type=radio]){--bg:#f5f4f0;--surface:#fff;--surface2:#efede7;--text:#1c1b19;--muted:#6c6963;--border:#ddd8ca;--again:#cf3f3f;--hard:#c97c10;--good:#23905a;--easy:#2b74c9;--new:#2b74c9;--learn:#c97c10;--rev:#23905a;--ok-bg:#e3f4ea;--bad-bg:#fbe5e5;--qr-nq-text:#806000;--key:#f2efe6;--key-line:#d6d1c3;--lift:0 1px 3px rgba(0,0,0,.26),0 4px 10px rgba(0,0,0,.2);color:var(--text);color-scheme:light}
  :root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.flash,.pv-card,table.cards td.txt),:root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.field input,.field textarea,input.inp,textarea.inp,.ed-area,.type-row input,.ng-typeform input):not(.bad,.ok,.wrong,.correct,[type=range],[type=color],[type=checkbox],[type=radio]){background:#fff}
  :root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.flash,.pv-card,table.cards td.txt,.inp-wrap>.icon-btn),:root.ph-calm[data-theme=dark]:not([style*="--surface:"]) :is(.field input,.field textarea,input.inp,textarea.inp,.ed-area,.type-row input,.ng-typeform input):not(.bad,.ok,.wrong,.correct,[type=range],[type=color],[type=checkbox],[type=radio]){--accent:var(--acc-l,#2563eb);--accent-soft:var(--acc-l-soft,#e6eefd);--accent-ink:#fff}
  :root.ph-calm[data-theme=dark]:not([style*="--surface:"]) table.cards .blank-tag{color:#92400e;background:#fef3c7;border-color:#e5b94a}
  :root.ph-calm:not([style*="--surface:"]) table.cards tr.sel-on td.txt{background:color-mix(in srgb,var(--accent) 14%,#fff)}
`; document.head.append(st); }
