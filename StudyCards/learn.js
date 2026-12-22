'use strict';
/* ================= What do you want to learn? =================
   The very first window for someone new, before the profile setup (rich.js boot); for a second profile, before its tour. Any time later in Settings.
   S.settings.learn = the languages, first one first: a ready-made deck's key (fr, pt-BR) or a voice code (pl-PL).
   [] = something else than a language; missing = never asked.
   It sets the ready-made deck you start with, the languages of new decks, and what the Sentence Builder and the word card packs begin with. */

/* the Spanish deck every English profile starts with, as a ready-made deck too */
if (!STARTERS.es) { const s = { decks: [], cards: [] }; seed(s, false); const d = s.decks[0];
  STARTERS.es = { name: d.name, flag: '🇪🇸', label: 'Spanish', frontLang: d.frontLang, backLang: d.backLang, cards: s.cards.map(c => [c.front, c.back, c.notes, c.example, c.exampleTr]) }; }

/* the voice of each menu language, for the meanings of a new deck */
const UI_VOICE = { es: 'es-ES', pt: 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', nl: 'nl-NL', ro: 'ro-RO', pl: 'pl-PL', sv: 'sv-SE', nb: 'nb-NO', da: 'da-DK', ru: 'ru-RU', uk: 'uk-UA', tr: 'tr-TR', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', he: 'he-IL', ar: 'ar-SA' };
const learnList = () => Array.isArray(S.settings.learn) ? S.settings.learn : [];
const learnVoice = k => STARTERS[k]?.frontLang || k;                    // fr → fr-FR
const learnName = k => STARTERS[k]?.label || langName(k);
const learnBases = () => learnList().map(k => langBase(learnVoice(k)));
/* the languages a new deck starts with */
function newDeckLangs() {
  const ui = uiLang(), es = ui === 'es', mine = UI_VOICE[ui], k = learnList()[0], front = k ? learnVoice(k) : mine ? 'en-US' : 'es-ES';
  if (mine && !es && langBase(front) !== ui) return { frontLang: front, backLang: mine };   // a Portuguese, French or Italian speaker: meanings in their language
  return { frontLang: front, backLang: langBase(front) === 'en' || es && langBase(front) !== 'es' ? 'es-ES' : 'en-US' };
}
/* the language of a deck you're learning: your pick for the deck, then your list, then the one that isn't your menus' language */
function learnLang(d) {
  if (d?.buildLang && RS_LANGS[d.buildLang]) return d.buildLang;
  const has = [langBase(d?.frontLang || ''), langBase(d?.backLang || '')].filter(l => RS_LANGS[l]), mine = learnBases();
  const both = has.length === 2 && has[0] !== has[1] && has.every(l => mine.includes(l));   // learning both: your menus' language says which
  return !both && has.find(l => mine.includes(l)) || has.find(l => l !== uiLang()) || has[0] || mine.find(l => RS_LANGS[l]) || (uiLang() === 'en' ? 'es' : 'en');
}

/* the deck a new profile gets before the question, while nothing was done with it */
const learnSeed = () => S.decks.length === 1 && [SAMPLE_NAME, SAMPLE_NAME_ES].includes(S.decks[0].name) && cardsOf(S.decks[0].id).length === SAMPLE_COUNT && cardsOf(S.decks[0].id).every(c => c.state === 'new' && !c.reps) ? S.decks[0] : null;
function learnNeeded() {
  if (S.settings.learn || S.settings.tourDone || S.settings.tour2) return false;
  return !!learnSeed() && !Object.values(S.log || {}).some(l => l && (l.reviews || l.practice || l.points));
}
function learnSave(keys, addDecks) {
  const old = learnList(), first = !S.settings.learn;
  S.settings.learn = keys;
  const pack = keys.map(k => langBase(learnVoice(k))).find(l => LANG_COL[l]);
  if (pack && (first || keys[0] !== old[0])) packState().lang = pack;
  const made = [];
  if (addDecks) {
    const seedDeck = first ? learnSeed() : null;
    if (seedDeck && !keys.some(k => STARTERS[k]?.name === seedDeck.name)) { S.cards = S.cards.filter(c => c.deckId !== seedDeck.id); S.decks = S.decks.filter(d => d !== seedDeck); }
    for (const k of keys) if (STARTERS[k] && !old.includes(k) && deckSpace() > 0) { const d = starterDeck(k); if (d) made.push(d); }
  }
  save(); render();
  return made;
}
/* the inside of the window; on = the ticked choices, so changing the menus' language keeps them */
function learnBody(first, on, other, none) {
  const ui = uiLang(), es = ui === 'es', keys = Object.keys(STARTERS), top = { es: ['en', 'fr', 'it', 'pt-BR', 'de', 'ja'], pt: ['en', 'es', 'fr', 'it', 'de', 'ja'], fr: ['en', 'es', 'it', 'de', 'pt-BR', 'ja'], it: ['en', 'es', 'fr', 'de', 'pt-BR', 'ja'], de: ['en', 'es', 'fr', 'it', 'pt-BR', 'ja'], nl: ['en', 'es', 'fr', 'de', 'it', 'ja'], ro: ['en', 'es', 'fr', 'it', 'de', 'ja'], pl: ['en', 'de', 'es', 'fr', 'it', 'ja'], sv: ['en', 'es', 'fr', 'de', 'it', 'ja'], nb: ['en', 'es', 'fr', 'de', 'it', 'ja'], da: ['en', 'es', 'fr', 'de', 'it', 'ja'], ru: ['en', 'de', 'fr', 'es', 'it', 'ja'], uk: ['en', 'de', 'es', 'fr', 'it', 'ja'], tr: ['en', 'de', 'es', 'fr', 'it', 'ja'], ja: ['en', 'ko', 'zh', 'fr', 'es', 'de'], ko: ['en', 'ja', 'zh', 'es', 'fr', 'de'], zh: ['en', 'ja', 'ko', 'fr', 'es', 'de'], he: ['en', 'es', 'fr', 'ar', 'it', 'de'], ar: ['en', 'fr', 'es', 'tr', 'de', 'it'] }[ui] || ['es', 'fr', 'ja', 'de', 'it', 'ko'];
  keys.sort((a, b) => (top.includes(b) - top.includes(a)) || (top.includes(a) ? top.indexOf(a) - top.indexOf(b) : 0));
  const shown = first ? keys.filter(k => ui === 'en' || langBase(learnVoice(k)) !== ui) : keys, bases = new Set(Object.values(STARTERS).map(s => langBase(s.frontLang)));
  const others = LANGS.filter(([c]) => !bases.has(langBase(c)));
  return `${first ? `<div class="field"><span class="keep-en">🌐 App language · Idioma de la app</span>
        <div class="seg" style="margin-top:6px">${Object.entries(UI_LANGS).map(([v, n]) => `<label class="keep-en"><input type="radio" name="learnUi" value="${v}" ${uiLang() === v ? 'checked' : ''}>${n}</label>`).join('')}</div></div>
      <h4 style="margin:4px 0 0">What do you want to learn?</h4>` : ''}
      <p class="muted" style="margin:0">${first ? 'Pick one or more. You get a ready-made deck to start with, and you can change this later in Settings.' : 'New decks and games start with these languages. Decks you already have don’t change.'}</p>
      <div class="learn-grid">${shown.map(k => `<label class="learn-opt"><input type="checkbox" name="learn" value="${esc(k)}" ${on.has(k) ? 'checked' : ''}><span aria-hidden="true">${STARTERS[k].flag}</span><span><span>${esc(STARTERS[k].label)}</span>${k === 'en' && !es ? '<small class="muted">with Spanish meanings</small>' : ''}</span></label>`).join('')}
        <label class="learn-opt"><input type="checkbox" name="learnNone" ${none ? 'checked' : ''}><span aria-hidden="true">📚</span><span><span>Something else</span><small class="muted">math, science, history…</small></span></label></div>
      <label class="field">Another language<select name="learnOther"><option value="">No other language</option>${others.map(([c, n]) => `<option value="${c}" ${c === other ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><span class="hint muted">These don’t have a ready-made deck yet, but you can make your own.</span></label>
      ${ui !== 'en' ? '<p class="muted small" style="margin:0">For now, the ready-made decks for languages other than English have their meanings in English.</p>' : ''}
      ${first ? '' : '<label class="check"><input type="checkbox" name="addDecks" checked><span>Add a ready-made deck for each new language</span></label>'}`;
}
/* then: what comes after it (the profile window for someone brand new) */
function learnDialog({ first = false, then = null } = {}) {
  const old = learnList(), ticked = f => [...f.querySelectorAll('[name=learn]:checked')].map(b => b.value);
  openDialog({ title: first ? 'Welcome to Estudiamos!' : 'What do you want to learn?', ok: first ? 'Start' : 'Save', wide: true,
    body: learnBody(first, new Set(old), old.find(k => !STARTERS[k]) || '', S.settings.learn && !old.length),
    onOpen: dlg => {
      const f = dlg.querySelector('form');
      f.addEventListener('change', e => {
        const t = e.target;
        if (t.name === 'learnUi') {   // the menus' language: the window switches right away
          const seedDeck = learnSeed(); S.settings.uiLang = t.value;
          if (seedDeck) { S.cards = S.cards.filter(c => c.deckId !== seedDeck.id); S.decks = []; seed(S, t.value === 'es'); }
          const on = new Set(ticked(f)), other = f.learnOther.value, none = f.learnNone.checked;
          save(); render(); dlg.querySelector('.dlg-body').innerHTML = learnBody(first, on, other, none);
          f.querySelector('[name=learnUi]:checked')?.focus(); return;
        }
        if (t.name === 'learnNone' && t.checked) { f.querySelectorAll('[name=learn]').forEach(b => { b.checked = false; }); f.learnOther.value = ''; }
        else if (t.name === 'learn' && t.checked || t.name === 'learnOther' && t.value) f.learnNone.checked = false;
      });
      if (first) { dlg.querySelector('[data-dlg=cancel]').textContent = 'Skip'; dlg.addEventListener('close', () => { if (!S.settings.learn) { S.settings.learnSkip = true; save(); } then?.(); }, { once: true }); }
    },
    onOk: f => {
      const picked = ticked(f); if (f.learnOther.value) picked.push(f.learnOther.value);
      if (!picked.length && !f.learnNone.checked) { toast('Pick a language, or “Something else”'); return false; }
      const keep = learnList().filter(k => picked.includes(k)), list = [...keep, ...picked.filter(k => !keep.includes(k))];   // what you learned first stays first
      const made = learnSave(list, first || f.addDecks.checked);
      toast(made.length ? (made.length === 1 ? `Added “${made[0].name}” with ${cardsOf(made[0].id).length} cards` : `Added ${made.length} ready-made decks`) : 'Saved');
    } });
  const dlg = $('#dlg'); document.activeElement?.blur?.(); dlg.scrollTop = 0; dlg.querySelector('.dlg-body').scrollTop = 0;   // start at the top, not at the list further down
}
Object.assign(actions, { learnPick: () => learnDialog() });

/* before the tour, once */
if (typeof tourMaybe === 'function') {
  const tourBase = tourMaybe;
  tourMaybe = function () {
    if (S.settings.learnSkip || !learnNeeded()) return tourBase();
    const dlg = $('#dlg');
    if (dlg.open) { dlg.addEventListener('close', () => setTimeout(tourMaybe, 400), { once: true }); return; }
    if (view.name !== 'home') return;
    learnDialog({ first: true });
    dlg.addEventListener('close', () => setTimeout(tourMaybe, 700), { once: true });
  };
}
/* Settings → Appearance, under App language */
{ const base = views.settings, mark = '<div class="set-row"><div><b>Background theme and theme color</b>';
  views.settings = function () {
    const names = learnList().map(learnName), what = names.length ? names.map(n => `<span>${esc(n)}</span>`).join(', ') : S.settings.learn ? 'Something else' : 'Not chosen yet';
    return base.apply(this, arguments).replace(mark, () => `<div class="set-row" id="setLearn"><div><b>What you’re learning</b><div class="muted small">${what}</div></div>
      <div class="ctl"><button type="button" class="btn" data-act="learnPick">Change</button></div></div>` + mark);
  }; }
