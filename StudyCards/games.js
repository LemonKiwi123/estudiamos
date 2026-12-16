'use strict';
/* ================= Memory games: Match words, Finish the sentence, Listen & tap ================= */
const ARTICLES = new Set('el la los las un una unos unas lo the a an to le les l der die das den dem des ein eine einen il gli i o os as het een de'.split(' '));
const NOSPACE = l => /^(ja|zh|th|lo|km|my)(-|$)/i.test(l || '');
function plainSent(s) { return String(s || '').replace(/\[([^\]]+)\]/g, '$1'); }
function wordTokens(s) { return [...String(s || '').matchAll(/[\p{L}\p{M}\p{N}'’-]+/gu)].map(m => ({ t: m[0], i: m.index })); }
const fold = s => String(s).toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function commonPrefix(a, b) { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; }
const coreOf = front => wordTokens(front).map(x => x.t).filter(w => !ARTICLES.has(w.toLowerCase()));
function fmtTime(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

/* Find which word of an example sentence to blank out. [brackets] in the sentence mark it explicitly. */
function findBlank(sentence, front, lang) {
  if (!sentence) return null;
  const br = sentence.match(/\[([^\]]+)\]/);
  if (br) return { before: plainSent(sentence.slice(0, br.index)), word: br[1], after: plainSent(sentence.slice(br.index + br[0].length)) };
  const s = sentence, cut = (i, len) => ({ before: s.slice(0, i), word: s.slice(i, i + len), after: s.slice(i + len) });
  if (NOSPACE(lang)) { const f = front.trim(), i = s.indexOf(f); return i < 0 ? null : cut(i, f.length); }
  const cores = coreOf(front);
  if (!cores.length) return null;
  if (cores.length > 1) { const m = s.match(new RegExp(cores.map(escRe).join('[\\s,]+'), 'iu')); if (m) return cut(m.index, m[0].length); }
  const toks = wordTokens(s);
  for (const w of [...cores].sort((a, b) => b.length - a.length)) {
    const t = toks.find(t => fold(t.t) === fold(w)); if (t) return cut(t.i, t.t.length);
  }
  if (cores.length === 1 && cores[0].length >= 4) {      // conjugated / inflected forms: comer → como, hablar → hablas
    const w = fold(cores[0]); let best = null, bestLen = 0;
    for (const t of toks) {
      const tt = fold(t.t), p = commonPrefix(tt, w), need = Math.max(3, Math.min(w.length, tt.length) - 2);
      if (p >= need && p > bestLen) { best = t; bestLen = p; }
    }
    if (best) return cut(best.i, best.t.length);
  }
  return null;
}
function pickOptions(correct, pool, n) {
  const seen = new Set([norm(correct)]), others = [];
  for (const t of shuffle(pool)) { const k = norm(t); if (k && !seen.has(k)) { seen.add(k); others.push(t); } if (others.length >= n - 1) break; }
  return shuffle([correct, ...others]);
}
function sentenceItems(d) {
  return cardsOf(d.id).map(c => { const b = c.example && findBlank(c.example, c.front, d.frontLang); return b ? { card: c, blank: b } : null; }).filter(Boolean);
}
/* the other way round: the blank goes in the sentence's translation, where the card's meaning is (any one of its meanings) */
function sentenceItemsBack(d) {
  return cardsOf(d.id).map(c => {
    if (!c.example || !c.exampleTr) return null;
    for (const m of [c.back, ...String(c.back || '').replace(/\([^)]*\)/g, ' ').split(/[\/;,\n]/)]) { const b = String(m || '').trim() && findBlank(c.exampleTr, m, d.backLang); if (b) return { card: c, blank: b, back: true }; }
    return null;
  }).filter(Boolean);
}
const SN_DIRS = ['fb', 'bf', 'mixed'], snDir = () => SN_DIRS.includes(S.settings.snDir) ? S.settings.snDir : 'fb';
/* the sentences for the order picked; "Both" takes one side of each card at random */
function snItems(d, dir = snDir()) {
  if (dir === 'fb') return sentenceItems(d); const back = sentenceItemsBack(d); if (dir === 'bf') return back;
  const by = new Map(); for (const x of shuffle([...sentenceItems(d), ...back])) if (!by.has(x.card.id)) by.set(x.card.id, x); return [...by.values()];
}
function listenItems(d) {
  if (NOSPACE(d.frontLang)) return [];
  const out = [];
  for (const c of cardsOf(d.id)) {
    const ex = plainSent(c.example), wt = wordTokens(ex);
    if (ex && wt.length >= 2 && wt.length <= 14) out.push({ card: c, text: ex, tr: c.exampleTr, words: wt.map(x => x.t) });
    else { const fw = /\n\s*\S/.test(String(c.front || '').trim()) ? [] : wordTokens(c.front); if (fw.length >= 2 && fw.length <= 10) out.push({ card: c, text: c.front, tr: c.back, words: fw.map(x => x.t) }); }
  }
  return out;
}
function gameAvail(d) {
  const n = cardsOf(d.id).length, sent = sentenceItems(d).length, lis = listenItems(d).length, rp = runnerPool(d.id).length, rw = runWordPool(d.id).length, best = (S.runnerBest || {})[d.id];
  return {
    trails: { ok: rp >= 4, info: rp >= 4 ? '🗺️ Adventure · saves your progress' : 'Needs at least 4 cards with text on both sides' },
    saga: { ok: rp >= 4, info: rp >= 4 ? '⚔️ Turn-based RPG · saves your progress' : 'Needs at least 4 cards with text on both sides' },
    wordtown: { ok: rp >= 4, info: rp >= 4 ? '👥 2–4 players · play the computer' : 'Needs at least 4 cards with text on both sides' },
    priceparty: { ok: rp >= 4, info: rp >= 4 ? '👤 or 👥 · win real peanuts' : 'Needs at least 4 cards with text on both sides' },
    spinspell: { ok: ssUsable(d.id).length >= 3 || ssSentences(d.id).length >= 3, info: ssUsable(d.id).length >= 3 || ssSentences(d.id).length >= 3 ? '👤 or 👥 · words or sentences' : 'Needs 3+ words with letters (not available for character-based languages)' },
    millionaire: { ok: rp >= 6, info: rp >= 6 ? 'Win real peanuts for the shop!' : 'Needs at least 6 cards with text on both sides' },
    showdown: { ok: rp >= 5, info: rp >= 5 ? '👥 2 players on ' + HERE : 'Needs at least 5 cards with text on both sides' },
    tower: { ok: rp >= 3, info: rp >= 3 ? '👥 2 players on ' + HERE : 'Needs at least 3 cards with text on both sides' },
    runner: { ok: rw >= 3, info: rw >= 3 ? (best ? `Your best: ${best} jumps` : `Endless: how far can you go? (${rw} cards)`) : 'Needs at least 3 cards with one line on each side (not stacked like a verb chart)' },
    chess: { ok: true, info: '🤖 vs computer or 👥 2 players' },
    numbers: { ok: true, info: '🎧 Listening, reading and writing · no cards needed' },
    match: { ok: n >= 3, info: n >= 3 ? `${mtRounds()} round${mtRounds() === 1 ? '' : 's'} of up to ${MT_PAIRS} pairs` : 'Needs at least 3 cards' },
    builder: { ok: true, info: '📖 Your cards’ sentences come first' },
    sentence: { ok: sent >= 1 && n >= 2, info: sent ? `${sent} sentence${sent > 1 ? 's' : ''} ready` : 'Add example sentences to your cards first' },
    speak: (() => { const n = skPool(d.id).length, sup = skSupport(), sents = !!skSentSource(d); return { ok: (n >= 1 || sents) && !!d.frontLang && sup.ok, info: !d.frontLang ? 'Set a front language for this deck first' : !sup.ok ? 'Needs Chrome, Edge or Safari on a secure address' : `🎙️ ${n} card${n === 1 ? '' : 's'}${sents ? ' or real sentences' : ''}` }; })(),
    listen: { ok: !!d.frontLang && d.tts !== false && (n >= 2 || !!skSentSource(d)), info: d.tts === false ? 'Read aloud is turned off for this deck' : !d.frontLang ? 'Set a front language for this deck first' : `${lis >= 3 ? `${lis} sentences & phrases` : `${n} card${n === 1 ? '' : 's'}`}${skSentSource(d) ? ' or real sentences' : ''}` },
  };
}

let game = null;
const GAMES = {
  match: { emoji: '🧩', title: 'Match words', desc: 'Tap a word, then tap its meaning. Clear the board as fast as you can.' },
  sentence: { emoji: '✏️', title: 'Finish the sentence', desc: 'Pick the missing word in an example sentence.' },
  builder: { emoji: '🧩', title: 'Sentence Builder', desc: 'Put real sentences, written by people, back together word by word. See what each word is and what it means.' },
  speak: { emoji: '🎙️', title: 'Say it!', desc: 'Say words or whole sentences out loud. Estudiamos listens through your microphone and checks them.' },
  listen: { emoji: '🎧', title: 'Listen & tap', desc: 'Hear a word or a whole sentence, then tap what you heard.' },
  priceparty: { emoji: '🏷️', title: 'Price Party', desc: 'Name the products to win drop chips, then bounce them down the peg board for prizes! 1–2 players.' },
  saga: { emoji: '🗡️', title: 'Lexicon Saga', desc: 'A turn-based word RPG! Lead a knight, a scribe and a cantor through towns, fields and dungeons. Fight by picking meanings, cast spells by spelling words.' },
  trails: { emoji: '🌿', title: 'Wordling Trails', desc: 'A pixel adventure! Explore towns and tall grass, battle and catch word-spirits by answering cards, level them up and beat Deck Master Iris.' },
  wordtown: { emoji: '🎲', title: 'Word Town', desc: 'Roll the dice, travel the board and answer words to buy places, build bookshelves and collect rent. 2–4 players, animal pieces!' },
  spinspell: { emoji: '🎡', title: 'Spin & Spell', desc: 'Spin the wheel, guess letters and solve the hidden word. Beware of Bankrupt! 1–2 players.' },
  millionaire: { emoji: '🥜', title: 'Peanut Millionaire', desc: 'Answer 15 harder-and-harder questions to climb to 1,000,000 peanuts. Use your lifelines wisely!' },
  showdown: { emoji: '🎤', title: 'Word Showdown', desc: 'A quiz-show board for 2 players: pick tiles worth 100–500, steal wrong answers, and find the Double Down!' },
  tower: { emoji: '🧱', title: 'Word Tower', desc: 'Two players take turns pulling the block with the right meaning. One wrong pick and the tower crashes!' },
  numbers: { emoji: '🔢', title: 'Numbers & ABC', desc: 'Hear, read and write numbers and letters in the language you’re learning. Works without any cards.' },
  chess: { emoji: '♟️', title: 'Chess', desc: 'Play chess against the computer (easy, medium or hard) or a friend. Turn on 📚 study mode to answer a card before each move.' },
  runner: { emoji: '🐘', title: 'Elephant run', desc: 'Help the elephant jump over stacks of books by picking the right meaning before they arrive.' },
};

/* when each game was last played, for all decks together: opened from the Games page, or finished (🕘 history) */
const gamePlayed = type => Math.max(S.gameLast?.[type] || 0, (S.history || []).find(h => h.type === type)?.when || 0);
function gameAgo(t) {
  const day = x => new Date(x).setHours(12, 0, 0, 0), n = Math.round((day(Date.now()) - day(t)) / 864e5);
  return n <= 0 ? 'Played today' : n === 1 ? 'Played yesterday' : n < 14 ? `Played ${n} days ago` : n < 60 ? `Played ${Math.round(n / 7)} weeks ago` : 'Played a while ago';
}
/* the Games page: the ones played last come first, then the others in their usual order. Games this deck can't play yet stay in place */
function gameOrder(list, av) {
  const recent = list.filter(([k]) => av[k].ok && gamePlayed(k)).sort((a, b) => gamePlayed(b[0]) - gamePlayed(a[0]));
  return [...recent, ...list.filter(x => !recent.includes(x))];
}
function startGame(type, deckId, direct) {
  if (type === 'match' && !direct) { go({ name: 'matchSetup', deckId }); return; }   // 🧩 its start page: rounds, pictures, stats
  if (type === 'sentence' && !direct) { go({ name: 'sentenceSetup', deckId }); return; }   // ✏️ its start page: which side has the blank
  (S.gameLast ||= {})[type] = Date.now(); save();
  if (type === 'builder') { typeof startSentenceBuilder === 'function' ? startSentenceBuilder(deckId) : startBuilder(deckId); return; }
  if (type === 'runner') { startRunner(deckId); return; }
  if (type === 'chess') { chessSetupDialog(deckId); return; }
  if (type === 'numbers') { startNumGame(deckId); return; }
  if (type === 'speak') { startSpeak(deckId); return; }
  if (type === 'listen') { startListen(deckId); return; }   // listen.js
  if (type === 'tower') { go({ name: 'towerSetup', deckId }); return; }
  if (type === 'showdown') { go({ name: 'showdownSetup', deckId }); return; }
  if (type === 'millionaire') { startMillionaire(deckId); return; }
  if (type === 'priceparty') { go({ name: 'priceSetup', deckId }); return; }
  if (type === 'wordtown') { go({ name: 'townSetup', deckId }); return; }
  if (type === 'trails') { go({ name: 'trailsTitle', deckId }); return; }
  if (type === 'saga') { go({ name: 'sagaTitle', deckId }); return; }
  if (type === 'spinspell') { go({ name: 'spinSetup', deckId }); return; }
  const d = deckById(deckId), all = cardsOf(deckId);
  if (type === 'match') {
    // words you keep mixing up come first (up to 4 of every 10 pairs), then the rest of the deck at random
    const want = mtRounds() * MT_PAIRS, again = new Set(spOften(mtLang(d), Math.round(want * 0.4), 'matching'));
    const mixed = shuffle(all), picked = mtPick([...mixed.filter(c => again.has(c.id)), ...mixed.filter(c => !again.has(c.id))], want);
    if (picked.length < 3) { toast(S.settings.mtNoPics ? 'Need at least 3 cards with different words (pictures are hidden)' : 'Need at least 3 cards with different words'); return; }
    mtBegin(deckId, shuffle(picked));
  } else {
    // ✏️ words you keep missing come first (up to 4 of 10). 🎯 practice: only the cards asked for
    let pool0 = snItems(d); if (direct?.cards && !pool0.some(x => direct.cards.includes(x.card.id))) pool0 = sentenceItems(d);
    const every = shuffle(pool0), again = new Set(spOften(mtLang(d), 4, 'sentence')), only = direct?.cards && new Set(direct.cards);
    const items = (only ? every.filter(x => only.has(x.card.id)) : [...every.filter(x => again.has(x.card.id)), ...every.filter(x => !again.has(x.card.id))]).slice(0, 10);
    if (!items.length) { toast(only ? 'Those cards have no example sentences any more' : 'Add example sentences to your cards first'); return; }
    items.forEach(it => {
      const pool = all.filter(c => c.id !== it.card.id).map(c => coreOf(it.back ? String(c.back || '').replace(/\([^)]*\)/g, ' ').split(/[\/;,\n]/)[0] : c.front).join(' ').toLocaleLowerCase()).filter(Boolean);
      it.options = pickOptions(it.blank.word.toLocaleLowerCase(), pool, 4);
    });
    game = { type, deckId, items: shuffle(items), i: 0, start: Date.now(), practice: !!only };
  }
  go({ name: 'game' });
}
/* ✏️ 🎯 Finish the sentence with only the words you keep missing (from the deck that has most of them) */
function snPractice(ids) {
  const cards = ids.map(id => S.cards.find(c => c.id === id)).filter(c => c && deckById(c.deckId)); if (!cards.length) return toast('Those cards were deleted. Play a normal game instead.');
  const count = new Map(); for (const c of cards) count.set(c.deckId, (count.get(c.deckId) || 0) + 1);
  const d0 = deckById(view.deckId), deckId = d0 && count.has(d0.id) ? d0.id : [...count].sort((a, b) => b[1] - a[1])[0][0];
  startGame('sentence', deckId, { cards: cards.filter(c => c.deckId === deckId).map(c => c.id) });
}
/* ---------- 🧩 Match words: rounds, hidden pictures, and which words get mixed up ---------- */
const MT_PAIRS = 6, MT_ROUNDS = [1, 2, 3, 4, 5, 6, 8, 10];
const mtRounds = () => MT_ROUNDS.includes(S.settings.mtRounds) ? S.settings.mtRounds : 3;   // a round = one board of 6 pairs
const mtLang = d => skLang(d) || '@other';   // stats are kept per language, like Say it! and Listen & tap
const mtText = (c, side) => String(c[side] || '').trim();
/* cards that can be told apart on the board: no two with the same front or the same back. Hidden pictures: only cards with words on both sides */
function mtPick(cards, max) {
  const noPics = !!S.settings.mtNoPics, picked = [], fs = new Set(), bs = new Set();
  const key = (c, side) => norm(c[side]) || (!noPics && /<img /.test(c[side + 'Html'] || '') ? 'img:' + c.id : '');
  for (const c of cards) {
    const f = key(c, 'front'), b = key(c, 'back');
    if (!f || !b || fs.has(f) || bs.has(b)) continue;
    fs.add(f); bs.add(b); picked.push(c); if (picked.length >= max) break;
  }
  return picked;
}
function mtBegin(deckId, picked, practice) {
  const boards = []; for (let i = 0; i < picked.length; i += MT_PAIRS) boards.push(picked.slice(i, i + MT_PAIRS));
  if (boards.length > 1 && boards.at(-1).length < 3) boards.at(-2).push(...boards.pop());
  game = { type: 'match', deckId, boards, b: 0, start: Date.now(), mistakes: 0, missed: new Set(), wrongWith: {}, boardMiss: 0, matched: new Set(), sel: null, total: picked.length, noPics: !!S.settings.mtNoPics, practice: !!practice };
  setupBoard();
}
/* the word on a card, for the stats: its first line, or nothing for a picture-only card */
const mtWord = c => mtText(c, 'front').split('\n')[0].trim().slice(0, 60);
/* one pair matched: right if it was matched without a wrong try first. Stored like the Say it! stats (speakstats.js), by card */
function mtSave(c, ok) {
  const d = deckById(game.deckId), w = mtWord(c); if (!w || !d) return;
  const L = ((S.matching ||= {})[mtLang(deckById(c.deckId) || d)] ||= { w: {}, d: {} }), now = Date.now(), day = dateKey(now); L.w ||= {}; L.d ||= {};
  const old = Object.hasOwn(L.w, c.id) ? L.w[c.id] : [w, 0, 0, 0, '', ''], other = ok ? '' : String(game.wrongWith[c.id] || '').slice(0, 40);
  L.w[c.id] = [w, old[1] + 1, old[2] + (ok ? 1 : 0), now, (old[4] + (ok ? '1' : '0')).slice(-SP_RECENT), other || old[5] || ''];
  const t = [...(L.d[day] || [0, 0, 0, 0])]; t[0]++; if (ok) t[1]++; L.d[day] = t;
}
/* a board cleared: counts as one try, right if it had no mistakes */
function mtBoardDone() {
  const d = deckById(game.deckId); if (!d) return;
  const L = S.matching?.[mtLang(d)]; if (L) { const day = dateKey(Date.now()), t = [...(L.d[day] || [0, 0, 0, 0])]; t[2]++; if (!game.boardMiss) t[3]++; L.d[day] = t; }
  game.boardMiss = 0; save();
}
/* 🎯 from the stats page: a game made of the words you mix up most, topped up with other cards so there are enough pairs */
function mtPractice(lang, keys) {
  const weak = keys.map(id => S.cards.find(c => c.id === id)).filter(c => c && deckById(c.deckId));
  if (!weak.length) return toast('Those cards were deleted. Play a normal game instead.');
  const d0 = deckById(view.deckId), deckId = d0 && weak.some(c => c.deckId === d0.id) ? d0.id : weak[0].deckId;
  const want = Math.max(MT_PAIRS, Math.min(weak.length, mtRounds() * MT_PAIRS));
  let picked = mtPick(weak, want);
  if (picked.length < 3 || picked.length % MT_PAIRS) picked = mtPick([...picked, ...shuffle(cardsOf(deckId))], Math.max(3, Math.ceil(picked.length / MT_PAIRS) * MT_PAIRS));
  if (picked.length < 3) return toast('Need at least 3 cards with different words');
  (S.gameLast ||= {}).match = Date.now(); save();
  mtBegin(deckId, shuffle(picked), true); go({ name: 'game' });
}
views.matchSetup = () => {
  const d = deckById(view.deckId); if (!d) { view = { name: 'home' }; return views.home(); }
  const have = mtPick(shuffle(cardsOf(d.id)), 1e4).length, want = mtRounds() * MT_PAIRS, pics = cardsOf(d.id).some(c => /<img /.test((c.frontHtml || '') + (c.backHtml || '')));
  const stats = spLangs('matching').includes(mtLang(d)), weak = stats ? spStats(mtLang(d), 'matching').weak.filter(x => S.cards.some(c => c.id === x.k && c.deckId === d.id)).length : 0;
  return `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d.id}">${esc(d.name)}</a> / <a data-act="games" data-id="${d.id}">Games</a> / Match words</div>
    <h2 style="margin-bottom:4px">🧩 Match words</h2>
    <p class="muted" style="margin:0 0 14px">Tap a word, then tap its meaning. Clear each board as fast as you can.</p>
    <div class="panel stack">
      <div class="row" style="gap:12px;flex-wrap:wrap;align-items:center">
        <label class="row" style="gap:8px;font-weight:400;align-items:center">Rounds <select class="inp" id="mtRounds" style="margin:0;width:auto">${MT_ROUNDS.map(x => `<option value="${x}" ${x === mtRounds() ? 'selected' : ''}>${x} (${x * MT_PAIRS} pairs)</option>`).join('')}</select></label>
        <label class="row" style="gap:8px;font-weight:400;align-items:center"><input type="checkbox" id="mtNoPics" ${S.settings.mtNoPics ? 'checked' : ''}> Hide pictures</label></div>
      ${have < want ? `<p class="muted small" style="margin:0">${have >= 3 ? `This deck has ${have} pairs${S.settings.mtNoPics && pics ? ' with words on both sides' : ''}, so you’ll get ${have <= MT_PAIRS + 2 ? '1 round' : `${Math.ceil((have - 2) / MT_PAIRS)} rounds`}.` : S.settings.mtNoPics ? 'With pictures hidden, this deck has fewer than 3 cards with words on both sides.' : 'This deck needs at least 3 cards with different words.'}</p>` : ''}
      <p class="muted small" style="margin:0">Each round is a board of ${MT_PAIRS} pairs. ${S.settings.mtNoPics ? 'Pictures are hidden: you match the words only, and cards with just a picture are left out.' : pics ? 'Turn on <b>Hide pictures</b> to match the words without their pictures.' : ''} Words you mix up come up more often until you match them right 3 times in a row.</p>
      <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-end">
        ${stats ? `<button type="button" class="btn" data-act="spOpen" data-kind="matching" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        ${weak ? `<button type="button" class="btn" data-act="mtWeak" data-id="${d.id}">🎯 Practice my ${weak} mixed-up word${weak === 1 ? '' : 's'}</button>` : ''}
        <button type="button" class="btn primary big" data-act="startGame" data-type="match" data-id="${d.id}" data-direct="1" ${have >= 3 ? '' : 'disabled'}>Start 🧩</button></div>
    </div>`;
};
document.addEventListener('change', e => {
  if (view.name !== 'matchSetup') return;
  if (e.target.id === 'mtRounds') S.settings.mtRounds = +e.target.value;
  else if (e.target.id === 'mtNoPics') S.settings.mtNoPics = e.target.checked;
  else return;
  save(); render();
});
views.sentenceSetup = () => {
  const d = deckById(view.deckId); if (!d) { view = { name: 'home' }; return views.home(); }
  const n = Object.fromEntries(SN_DIRS.map(k => [k, snItems(d, k).length])), dir = snDir(), have = n[dir], name = (l, side) => l ? langName(l) : side;
  const ex = snItems(d, dir).slice(0, 1).map(x => `<p class="muted small" style="margin:0">Example: <span class="keep-en" dir="auto">${esc(x.blank.before)}<b>____</b>${esc(x.blank.after)}</span></p>`).join('');
  const same = d.frontLang && d.frontLang === d.backLang, f = same ? 'Front' : name(d.frontLang, 'Front'), b = same ? 'Back' : name(d.backLang, 'Back');
  const radio = (v, label) => `<label><input type="radio" name="snDir" value="${v}" ${dir === v ? 'checked' : ''}><span>${esc(label)}</span></label>`;
  const stats = spLangs('sentence').includes(mtLang(d));
  return `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d.id}">${esc(d.name)}</a> / <a data-act="games" data-id="${d.id}">Games</a> / Finish the sentence</div>
    <h2 style="margin-bottom:4px">✏️ Finish the sentence</h2>
    <p class="muted" style="margin:0 0 14px">Pick the word that is missing from the sentence.</p>
    <div class="panel stack">
      <div><b>Missing word in</b><div class="seg" id="snDirs" style="margin-top:6px">${radio('fb', f)}${radio('bf', b)}${radio('mixed', 'Both')}</div></div>
      ${ex}
      <p class="muted small" style="margin:0"><span>${have} sentence${have === 1 ? '' : 's'} ready</span>${dir !== 'fb' && have < n.fb ? '. <span>Cards whose meaning isn’t in the translated sentence are left out.</span>' : ''}</p>
      <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-end">
        ${stats ? `<button type="button" class="btn" data-act="spOpen" data-kind="sentence" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        <button type="button" class="btn primary big" data-act="startGame" data-type="sentence" data-id="${d.id}" data-direct="1" ${have ? '' : 'disabled'}>Start ✏️</button></div>
    </div>`;
};
document.addEventListener('change', e => { if (view.name === 'sentenceSetup' && e.target.name === 'snDir') { S.settings.snDir = e.target.value; save(); render(); } });
function setupBoard() {
  const bd = game.boards[game.b];
  game.left = shuffle(bd.map(c => c.id)); game.right = shuffle(bd.map(c => c.id)); game.sel = null;
}
const gItem = () => game?.items?.[game.i];
function playGameAudio(slow) {
  const it = gItem(), d = deckById(game?.deckId); if (!it || !d) return;
  speak(it.text, d.frontLang, slow ? 0.65 : 1);
}

function matchPick(side, id, el) {
  if (!game || game.type !== 'match' || game.matched.has(id) || game.lock) return;
  const d = deckById(game.deckId), c = S.cards.find(x => x.id === id);
  if (side === 'L' && autoplayOn()) speak(c.front, d.frontLang);
  if (!game.sel || game.sel.side === side) { game.sel = game.sel && game.sel.side === side && game.sel.id === id ? null : { side, id }; render(); return; }
  const other = game.sel; game.sel = null;
  const elA = document.querySelector(`.mtile[data-side="${other.side}"][data-id="${other.id}"]`);
  elA?.classList.remove('sel'); game.lock = true;
  if (other.id === id) {
    game.matched.add(id); el.classList.add('right'); elA?.classList.add('right');
    mtSave(S.cards.find(x => x.id === id), !game.missed.has(id));   // 📊 first try right?
    setTimeout(() => {
      game.lock = false;
      if (game.boards[game.b].every(c => game.matched.has(c.id))) {
        if (typeof playFanfare === 'function') playFanfare();   // 🎺 board cleared
        mtBoardDone();
        if (game.b < game.boards.length - 1) { game.b++; setupBoard(); render(); }
        else { game.time = Date.now() - game.start; recordGame(); go({ name: 'gameResults' }); }
      } else render();
    }, 350);
  } else {
    game.mistakes++; game.boardMiss++; const left = side === 'L' ? id : other.id, right = side === 'L' ? other.id : id;
    game.missed.add(left); game.wrongWith[left] ||= mtText(S.cards.find(x => x.id === right) || {}, 'back').split('\n')[0];   // what it was mixed up with
    el.classList.add('wrong'); elA?.classList.add('wrong');
    setTimeout(() => { game.lock = false; render(); }, 450);
  }
}
function gameAnswer(result) {
  const it = gItem(); if (!it || it.result) return;
  it.result = result; if (game.type === 'listen' && typeof lsRecord === 'function') lsRecord(it);   // 📊 which words were caught
  if (game.type === 'sentence') { gsSave('sentence', mtLang(deckById(game.deckId)), it.card.id, it.back ? mtWord(it.card) : it.blank.word, result === 'ok', it.back ? '' : it.given); save(); }   // 📊 found the missing word?
  render();
  const d = deckById(game.deckId), wait = result === 'ok' && typeof rightSound === 'function' ? rightSound() : 0;   // 🎺 then read it out
  const say = (t, l) => setTimeout(() => { if (gItem() === it) speak(t, l); }, wait);
  if (game.type === 'sentence' && autoplayOn()) say(plainSent(it.card.example), d.frontLang);
  if (game.type === 'listen' && it.mode === 'pick' && autoplayOn()) say(it.card.front, d.frontLang);
  setTimeout(() => $('#gameNextBtn')?.focus({ preventScroll: true }), 0);
}
function gamePick(i) {
  const it = gItem(); if (!it || it.result || !it.options[i]) return;
  it.given = it.options[i];
  const correct = game.type === 'sentence' ? it.blank.word : it.text;
  gameAnswer(norm(it.given) === norm(correct) ? 'ok' : 'bad');
}
function gameCheck() {
  const it = gItem(); if (!it || it.result || it.mode !== 'tap' || !it.placed.length) return;
  const got = it.placed.map(k => it.tiles[k].t);
  gameAnswer(got.length === it.words.length && got.every((w, i) => norm(w) === norm(it.words[i])) ? 'ok' : 'bad');
}
function gamePlace(k) { const it = gItem(); if (!it || it.result || it.placed.includes(k)) return; it.placed.push(k); render(); }
function gameUnplace(k) { const it = gItem(); if (!it || it.result) return; it.placed = it.placed.filter(x => x !== k); render(); }
function gameNext() {
  if (!game?.items) return;
  if (game.i < game.items.length - 1) { game.i++; game.word = null; render(); if (game.type === 'listen') setTimeout(playGameAudio, 150); }
  else { game.word = null; game.time = Date.now() - (game.start || Date.now());
    if (game.type === 'sentence') gsTry('sentence', mtLang(deckById(game.deckId)), game.items.every(x => x.result === 'ok'));
    recordGame(); go({ name: 'gameResults' }); }
}
setInterval(() => { const t = $('#gTimer'); if (t && game?.type === 'match' && view.name === 'game') t.textContent = '⏱ ' + fmtTime(Date.now() - game.start); }, 500);

/* ---------- Views ---------- */
views.games = () => {
  const d = deckById(view.deckId); if (!d) { view = { name: 'home' }; return views.home(); }
  const av = gameAvail(d);
  return `
    <div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d.id}">${esc(d.name)}</a> / Games</div>
    <h2 style="margin-bottom:4px">Memory games</h2>
    <div class="row-between" style="gap:10px;flex-wrap:wrap;margin:0 0 18px"><p class="muted" style="margin:0">Practice with the cards in “${esc(d.name)}”. Games don’t change your study schedule. The ones you played last come first.</p>
      <button type="button" class="btn" data-act="spOpen" data-kind="all" data-id="${d.id}">📊 Stats</button></div>
    ${friendTip('monkey', 'games')}
    <div class="game-grid">${gameOrder(Object.entries(GAMES).filter(([k]) => typeof gameFitsSubject !== 'function' || gameFitsSubject(k, d)), av).map(([k, g]) => `
      <article class="game-card"><div class="emoji">${k === 'runner' ? (mascot(40) || g.emoji) : g.emoji}${gamePlayed(k) ? `<span class="game-ago muted">${gameAgo(gamePlayed(k))}</span>` : ''}</div><h3>${g.title}</h3>
        <p class="muted small" style="margin:0">${g.desc}</p>
        ${(k === 'sentence' || k === 'listen') && (typeof deckSubject !== 'function' || deckSubject(d) === 'lang') && cardsOf(d.id).some(c => !c.example && c.front) ? `<button type="button" class="btn sm" data-act="fillExamples" data-id="${d.id}">✨ Add example sentences</button>` : ''}
        <div class="small game-info" style="color:${av[k].ok ? 'var(--muted)' : 'var(--hard)'}">${esc(av[k].info)}</div>
        <button type="button" class="btn ${av[k].ok ? 'primary' : ''}" data-act="startGame" data-type="${k}" data-id="${d.id}" ${av[k].ok ? '' : 'disabled'}>Play</button>
      </article>`).join('')}</div>
    <div class="panel" style="margin-top:18px"><h3>Tip: add example sentences</h3>
      <p class="muted small" style="margin:6px 0 0">“Finish the sentence” and “Listen &amp; tap” work best when your cards have example sentences.
      Edit a card and fill in <b>Example sentence</b>. The game finds the word in the sentence automatically. If the word is spelled differently there
      (for example a verb form), put it in square brackets: <i>Yo [como] pan.</i></p></div>`;
};

views.game = () => {
  if (!game) { view = { name: 'home' }; return views.home(); }
  const d = deckById(game.deckId); if (!d) { view = { name: 'home' }; return views.home(); }
  const g = GAMES[game.type];
  if (game.type === 'match') {
    const byId = id => S.cards.find(c => c.id === id);
    const done = game.boards.slice(0, game.b).reduce((a, b) => a + b.length, 0) + game.boards[game.b].filter(c => game.matched.has(c.id)).length;
    const tile = (side, id) => {
      const c = byId(id), sel = game.sel && game.sel.side === side && game.sel.id === id;
      return `<button type="button" class="mtile${game.matched.has(id) ? ' done' : ''}${sel ? ' sel' : ''}" data-act="mpick" data-side="${side}" data-id="${id}">${game.noPics ? esc(mtText(c, side === 'L' ? 'front' : 'back')).replace(/\n/g, '<br>') : sideHtml(c, side === 'L' ? 'front' : 'back', d)}</button>`;
    };
    return `
      <div class="study-top">
        <button type="button" class="btn ghost" data-act="games" data-id="${d.id}">← Games</button>
        <div class="progress"><div style="width:${Math.round(done / game.total * 100)}%"></div></div>
        <span class="timer" id="gTimer">⏱ ${fmtTime(Date.now() - game.start)}</span>
        ${typeof fanfarePicker === 'function' ? fanfarePicker() : ''}
      </div>
      <div class="row-between"><div class="prompt-label muted">${g.emoji} ${game.practice ? '🎯 Words you mix up: match' : 'Match'} each word with its meaning</div>
        <span class="muted small">Round ${game.b + 1} of ${game.boards.length} · ${game.mistakes} mistake${game.mistakes === 1 ? '' : 's'}</span></div>
      <div class="match"><div class="col">${game.left.map(id => tile('L', id)).join('')}</div><div class="col">${game.right.map(id => tile('R', id)).join('')}</div></div>`;
  }
  const it = gItem(), total = game.items.length, pct = Math.round((game.i + (it.result ? 1 : 0)) / total * 100);
  const top = `
    <div class="study-top">
      ${game.type === 'listen' ? `<button type="button" class="btn ghost" data-act="lsOpen" data-id="${d.id}" title="Stop this round and go back to the start of Listen & tap">← Back</button>` : `<button type="button" class="btn ghost" data-act="games" data-id="${d.id}">← Games</button>`}
      <div class="progress"><div style="width:${pct}%"></div></div>
      <span class="muted small" style="font-variant-numeric:tabular-nums">${game.i + 1} / ${total}</span>
      ${typeof fanfarePicker === 'function' ? fanfarePicker() : ''}
    </div>`;
  const nextBtn = `<button type="button" class="btn primary" id="gameNextBtn" data-act="gameNext">${game.i < total - 1 ? 'Next' : 'See results'} <kbd style="background:transparent;color:inherit;border-color:currentColor;opacity:.7">Enter</kbd></button>`;
  const feedback = (extra = '') => !it.result ? '' : `<div class="feedback ${it.result === 'ok' ? 'ok' : 'bad'}">
      <div>${it.result === 'ok' ? '<b class="ok">Correct!</b>' : `<b class="bad">${it.given == null ? 'Answer:' : 'Not quite.'}</b>`} ${extra}</div>
      <div class="row">${nextBtn}</div></div>`;
  const options = (opts, correct) => `<div class="options">${opts.map((o, i) => {
      let cls = ''; if (it.result) { if (norm(o) === norm(correct)) cls = 'correct'; else if (o === it.given) cls = 'wrong'; }
      return `<button type="button" class="opt ${cls}" data-act="gpick" data-i="${i}" ${it.result ? 'disabled' : ''}><span class="k">${i + 1}</span><span>${esc(o)}</span></button>`;
    }).join('')}</div>`;

  if (game.type === 'sentence') {
    const b = it.blank, sent = plainSent(it.card.example), hint = it.back ? sent : it.card.exampleTr;
    return `${top}
      <div class="flash" style="min-height:230px">
        <div class="prompt-label">${g.emoji} Choose the missing word</div>
        <div class="sentence">${esc(b.before)}<span class="blank">${it.result ? esc(b.word) : '&nbsp;'}</span>${esc(b.after)}</div>
        ${hint ? `<div class="muted keep-en" dir="auto">${esc(hint)}</div>` : `<div class="muted small">Hint: ${esc(it.card.back)}</div>`}
        ${it.result ? speakBtn(sent, d.frontLang, true) : ''}
      </div>
      ${options(it.options, b.word)}
      ${feedback(it.result === 'ok' ? `<span class="muted">${esc(it.card.front)} = ${esc(it.card.back)}</span>` : `The missing word is <b>${esc(b.word)}</b> (${esc(it.card.front)} = ${esc(it.card.back)}).`)}
      <div class="shortcuts">Keys 1–4 to answer · Enter for next</div>`;
  }
  // listen
  const audio = `<div class="row" style="justify-content:center">
      <button type="button" class="icon-btn speak lg" data-act="gplay" title="Play again (R)">${ICON.speak}</button>
      <button type="button" class="btn sm" data-act="gplay" data-slow="1" title="Play slowly (S)">🐢 Slower</button></div>`;
  if (it.mode === 'pick') {
    return `${top}
      <div class="flash" style="min-height:200px">
        ${lsTag(it)}<div class="prompt-label">${g.emoji} Which word did you hear?</div>${audio}
        ${it.result ? `<div class="word sm" dir="auto">${lsText(it)}</div>${lsBar('card')}<div class="muted">${esc(it.tr)}</div>` : ''}
      </div>
      ${options(it.options, it.text)}
      ${feedback(it.result === 'ok' ? '' : `You heard <b>${esc(it.text)}</b>.`)}
      <div class="shortcuts">Keys 1–6 to answer · R replay · S slower · Enter for next</div>`;
  }
  const placed = it.placed.map(k => `<button type="button" class="tile" data-act="gunplace" data-k="${k}" ${it.result ? 'disabled' : ''}>${esc(it.tiles[k].t)}</button>`).join('');
  return `${top}
    <div class="flash" style="min-height:190px">
      ${lsTag(it)}<div class="prompt-label">${g.emoji} Tap the words you hear, in order</div>${audio}
      ${it.result ? `<div class="sentence" dir="auto">${lsText(it)}</div>${lsBar('card')}${it.tr ? `<div class="muted">${esc(it.tr)}</div>` : ''}` : ''}
    </div>
    <div class="answer-line ${it.result ? (it.result === 'ok' ? 'ok' : 'bad') : ''}">${placed || '<span class="hint">Tap the words below to build what you heard</span>'}</div>
    <div class="tiles">${it.tiles.map(t => `<button type="button" class="tile ${it.placed.includes(t.k) ? 'used' : ''}" data-act="gplace" data-k="${t.k}" ${it.result ? 'disabled' : ''}>${esc(t.t)}</button>`).join('')}</div>
    ${it.result ? feedback(it.result === 'ok' ? '' : it.marks?.every(Boolean) ? 'You caught every word, but the order was different.' : it.placed.length ? 'The underlined words are the ones you missed. Tap one to hear it.' : 'Tap any word to hear it.') : `
      <div class="answer-bar"><button type="button" class="btn" data-act="gskip">I don’t know</button>
        <button type="button" class="btn primary" data-act="gcheck" ${it.placed.length ? '' : 'disabled'}>Check <kbd style="background:transparent;color:inherit;border-color:currentColor;opacity:.7">Enter</kbd></button></div>`}
    <div class="shortcuts">Click a placed word to remove it · Backspace undo · R replay · S slower</div>`;
};

views.gameResults = () => {
  if (!game) { view = { name: 'home' }; return views.home(); }
  const d = deckById(game.deckId), g = GAMES[game.type];
  let score, sub, missed;
  if (game.type === 'match') {
    const acc = Math.round(game.total / (game.total + game.mistakes) * 100);
    score = fmtTime(game.time || 0); sub = `${game.total} pairs matched · ${game.mistakes} mistake${game.mistakes === 1 ? '' : 's'} · ${acc}% accuracy`;
    missed = [...game.missed].map(id => S.cards.find(c => c.id === id)).filter(Boolean).map(c => ({ a: c.front, b: c.back + (game.wrongWith[c.id] ? ` · you matched it with “${game.wrongWith[c.id]}”` : '') }));
  } else {
    const right = game.items.filter(x => x.result === 'ok').length;
    score = Math.round(right / game.items.length * 100) + '%'; sub = `${right} of ${game.items.length} correct`;
    missed = game.items.filter(x => x.result !== 'ok').map(x => game.type === 'sentence' ? { a: plainSent(x.card.example), b: x.card.exampleTr || `${x.card.front} = ${x.card.back}` } : { a: x.text, b: x.tr });
  }
  return `
    <div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d.id}">${esc(d.name)}</a> / <a data-act="games" data-id="${d.id}">Games</a> / Results</div>
    <div class="flash" style="min-height:0">
      ${mascot(100, game.type === 'match' ? (game.mistakes <= 2 ? 'party' : 'happy') : (game.items.filter(x => x.result === 'ok').length / game.items.length >= 0.8 ? 'party' : 'happy'))}
      <div class="score">${score}</div>
      <div class="muted">${sub}</div>
      ${friendTip('monkey', 'result', { pct: game.type === 'match' ? Math.round(game.total / (game.total + game.mistakes) * 100) : Math.round(game.items.filter(x => x.result === 'ok').length / game.items.length * 100) }, { compact: true })}
      <div class="row" style="justify-content:center;margin-top:8px">
        <button type="button" class="btn primary" data-act="${game.type === 'listen' ? 'lsStart' : 'startGame'}" data-type="${game.type}" data-id="${d.id}" data-direct="1">Play again</button>
        ${game.type === 'match' ? `<button type="button" class="btn" data-act="mtOpen" data-id="${d.id}">🧩 Change rounds</button><button type="button" class="btn" data-act="spOpen" data-kind="matching" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        ${game.type === 'sentence' ? `<button type="button" class="btn" data-act="startGame" data-type="sentence" data-id="${d.id}">✏️ Change the order</button><button type="button" class="btn" data-act="spOpen" data-kind="sentence" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        ${game.type === 'listen' ? `<button type="button" class="btn" data-act="lsOpen" data-id="${d.id}">🎧 Change what to hear</button><button type="button" class="btn" data-act="spOpen" data-kind="hearing" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        <button type="button" class="btn" data-act="games" data-id="${d.id}">Other games</button>
        <button type="button" class="btn" data-act="openDeck" data-id="${d.id}">Back to deck</button>
      </div>
    </div>
    ${game.type === 'listen' ? lsMissedHtml(d) : missed.length ? `<div class="panel" style="margin-top:18px"><h3>${game.type === 'match' ? 'Pairs you mixed up' : 'To review'}</h3><div class="missed">
      ${missed.map(m => `<div class="item"><div class="cell">${speakBtn(m.a, d.frontLang)}<b>${esc(m.a)}</b></div><div class="muted">${esc(m.b || '')}</div></div>`).join('')}</div></div>` : ''}`;
};

Object.assign(actions, {
  games: el => go({ name: 'games', deckId: el.dataset.id }),
  startGame: el => startGame(el.dataset.type, el.dataset.id, !!el.dataset.direct),
  mtOpen: el => go({ name: 'matchSetup', deckId: el.dataset.id }),
  mtWeak: el => { const d = deckById(el.dataset.id); if (!d) return; view.deckId = d.id; mtPractice(mtLang(d), spStats(mtLang(d), 'matching').weak.map(x => x.k).filter(k => S.cards.some(c => c.id === k && c.deckId === d.id))); },
  mpick: el => matchPick(el.dataset.side, el.dataset.id, el),
  gpick: el => gamePick(+el.dataset.i),
  gplace: el => gamePlace(+el.dataset.k),
  gunplace: el => gameUnplace(+el.dataset.k),
  gcheck: () => gameCheck(),
  gskip: () => gameAnswer('bad'),
  gplay: el => playGameAudio(!!el.dataset.slow),
  gameNext: () => gameNext(),
});

document.addEventListener('keydown', e => {
  if (view.name !== 'game' || !game || $('#dlg').open || e.ctrlKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (game.type === 'match') return;
  const it = gItem(); if (!it) return;
  const k = e.key.toLowerCase();
  if (it.result) { if (e.key === 'Enter') { e.preventDefault(); gameNext(); } return; }
  if (it.options && /^[1-9]$/.test(e.key)) { e.preventDefault(); gamePick(+e.key - 1); }
  else if (game.type === 'listen') {
    if (k === 'r') playGameAudio(false);
    else if (k === 's') playGameAudio(true);
    else if (it.mode === 'tap' && e.key === 'Backspace') { e.preventDefault(); it.placed.pop(); render(); }
    else if (it.mode === 'tap' && e.key === 'Enter') { e.preventDefault(); gameCheck(); }
  }
});
