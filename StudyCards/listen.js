'use strict';
/* ================= 🎧 Listen & tap: start page, real sentences and what your ears catch =================
   The game itself (tiles, checking, results) is in games.js. This file adds the start page (words, the deck's sentences or real ones,
   how hard, how many), picks what is played, brings back words you keep missing, and saves how each word went in S.hearing,
   in the same shape as S.speech (see speakstats.js, which also draws the 📊 My listening page).
   Real sentences: data/real-<lang>.json (Tatoeba, CC BY 2.0 FR…), picked by skSentPick in speaksent.js. Loaded after speakstats.js. */
const lsCount = () => SK_COUNTS.includes(S.settings.lsCount) ? S.settings.lsCount : 10;
/* how hard: 0 any, 1 easier, 2 medium, 3 harder. Like Say it! it picks easier or harder sentences (real ones: commoner or rarer words; your cards': shorter or longer), and here also how many wrong choices
   there are and how close they look to the real words */
const lsLevel = () => [1, 2, 3].includes(S.settings.lsLevel) ? S.settings.lsLevel : 0;
const lsLong = n => n <= 5 ? 1 : n <= 7 ? 2 : 3;   // the same lengths as in skSentPick
const LS_HELP = { real: ['', 'Very common words, with only a wrong word or two.', 'Less common words, with a few wrong words, some of them close to the real ones.', 'Less common words and longer sentences, with more wrong words, most of them close to the real ones.'],
  tap: ['', 'Short sentences with only a wrong word or two.', 'Medium sentences with a few wrong words, some of them close to the real ones.', 'Longer sentences with more wrong words, most of them close to the real ones.'],
  pick: ['', '4 words to choose from.', '6 words to choose from, some of them close to the right one.', '8 words to choose from, more of them close to the right one.'] };
/* what is played: 'words' one word each time, 'deck' the deck's example sentences and phrases, 'sentences' real ones */
const lsMode = d => S.settings.lsMode === 'sentences' && skSentSource(d) ? 'sentences' : S.settings.lsMode === 'words' || listenItems(d).length < 3 ? 'words' : 'deck';
const lsWhy = d => !d.frontLang ? 'Set this deck’s front language first (deck settings), so Estudiamos knows which voice to use.' : d.tts === false ? 'Read aloud is turned off for this deck. Turn it on in the deck settings.' : '';
/* the deck's cards to hear one at a time: [{ card, text }]. Only single words ("el gato" counts, and "perro / can" gives perro);
   a deck with fewer than 2 of those gives its short phrases, and stacked cards like verb charts only when there is nothing else */
function lsWords(d) {
  const lang = skLang(d), seen = new Set(), uniq = list => list.filter(x => { const k = norm(x.text); return k && !seen.has(k) && seen.add(k); });
  const part = c => plainSent(c.front || '').replace(/[（(][^）)]*[）)]/g, ' ').split(/[\/,;|\n、，]|\bor\b/).map(x => x.trim()).filter(Boolean)[0] || '';
  const flat = cardsOf(d.id).filter(c => norm(c.front) && !/\n\s*\S/.test(c.front.trim()));
  const one = uniq(flat.filter(c => spCardWords(c, lang, '').length === 1 && /\p{L}/u.test(part(c))).map(c => ({ card: c, text: part(c) })));
  if (one.length >= 2) return one;
  seen.clear(); const some = uniq(flat.map(c => ({ card: c, text: plainSent(c.front) }))); if (some.length >= 2) return some;
  seen.clear(); return uniq(cardsOf(d.id).map(c => ({ card: c, text: plainSent(c.front || '') })));
}
function startListen(deckId) { go({ name: 'listenSetup', deckId }); }

/* ---------- picking what to play ---------- */
/* a rough "how it sounds" key, so a word that sounds the same as a real one (fille / filles, vaca / baca) is never offered as a wrong choice.
   It may treat a few different sounds as the same: that only leaves a possible wrong choice out */
const LS_SAME_EN = 'to too two|there their they’re|your you’re|its it’s|here hear|know no|right write|buy by bye|for four|son sun|see sea|where wear|one won|our hour|week weak|meet meat|whole hole|eight ate|new knew|piece peace'.split('|').map(x => x.split(' '));
const LS_SAME_JA = { は: 'わ', を: 'お', へ: 'え', 私: 'わたし', 僕: 'ぼく', 俺: 'おれ', 君: 'きみ', 事: 'こと', 物: 'もの', 時: 'とき', 人: 'ひと', 一人: 'ひとり', '1人': 'ひとり', 二人: 'ふたり', 今: 'いま', 何: 'なに', 良い: 'よい', 無い: 'ない', 下さい: 'ください', 子供: 'こども', 子ども: 'こども', 貴方: 'あなた', 彼方: 'あなた', 出来る: 'できる', 達: 'たち', 中: 'なか', 所: 'ところ', 方: 'ほう' };
const lsSwap = (w, list) => list.reduce((t, [a, b]) => t.replace(a, b), w);
const LS_SOUND = {
  fr: w => {   // 9 = the é sound; a final e keeps the consonant before it (grand / grande), and an n then isn't nasal (un / une)
    let x = fold(w.replace(/ç/g, 's').replace(/^(est|et|es|ai|aie|aies|ait)$/, '9').replace(/^([ldmtsc])es$/, '$19').replace(/(ées|ée|és|é|er|ez|ais|ait|aient|ai)$/, '9'));
    x = /[^9](es|e|ent)$/.test(x) && x.length > 2 ? x.replace(/(es|e|ent)$/, '').replace(/n+$/, 'N') : x.replace(/[stdxzp]+$/, '');
    return lsSwap(x, [[/eau|au/g, 'o'], [/ph/g, 'f'], [/ch/g, 'C'], [/h/g, ''], [/ai|ei/g, 'e'], [/en|em|am/g, 'an'], [/y/g, 'i'], [/qu|k/g, 'c'], [/c(?=[ei9])/g, 's']]);
  },
  es: w => lsSwap(fold(w.replace(/ñ/g, 'ny')), [[/ch/g, 'C'], [/h/g, ''], [/v/g, 'b'], [/ll/g, 'y'], [/z|c(?=[ei])/g, 's'], [/x/g, 's'], [/g(?=[ei])/g, 'j'], [/qu|k/g, 'c']]),
  it: w => lsSwap(fold(w), [[/^h/, '']]),
  pt: w => lsSwap(fold(w.replace(/ç/g, 's')), [[/^h/, ''], [/ss|c(?=[ei])/g, 's'], [/o(s?)$/, 'u$1'], [/e(s?)$/, 'i$1'], [/z$/, 's'], [/ch/g, 'x']]),
  ca: w => lsSwap(fold(w.replace(/ç/g, 's')), [[/h/g, ''], [/v/g, 'b'], [/ss|c(?=[ei])/g, 's'], [/r$/, ''], [/a(?=s?$)/, 'e'], [/o/g, 'u']]),
  de: w => lsSwap(w.replace(/ß/g, 'ss').replace(/ä/g, 'e'), [[/dt$|d$/, 't'], [/b$/, 'p'], [/g$/, 'k'], [/v/g, 'f'], [/ie|ih/g, 'i'], [/h(?![aeiouöü])/g, '']]),
  nl: w => lsSwap(fold(w), [[/dt$|d$/, 't'], [/ij/g, 'ei'], [/ou/g, 'au']]),
  sv: w => lsSwap(w, [[/^(de|dem)$/, 'dom'], [/^och$/, 'å']]),
  ru: w => lsSwap(fold(w), [[/ться$|тся$/, 'ца'], [/го$/, 'во'], [/o|о/g, 'а'], [/д$/, 'т'], [/б$/, 'п'], [/з$/, 'с'], [/в$/, 'ф'], [/г$/, 'к'], [/ж$/, 'ш']]),
  he: w => lsSwap(w, [[/ט/g, 'ת'], [/ק/g, 'כ'], [/ע/g, 'א'], [/ש/g, 'ס']]),
  ko: w => w.normalize('NFD').replace(/ᅢ/g, 'ᅦ').replace(/ᅤ/g, 'ᅨ').replace(/ᅫ|ᅬ/g, 'ᅰ'),
  zh: w => typeof zhPinyin === 'function' ? String(zhPinyin(w, '') || w).replace(/\s/g, '') : w,   // 他 and 她 are both tā
  ja: w => LS_SAME_JA[w] || w.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)),
  en: w => { const x = w.replace(/'/g, '’'), g = LS_SAME_EN.find(y => y.includes(x)); return g ? g[0] : x; },
};
LS_SOUND.gl = w => LS_SOUND.es(w).replace(/j/g, 's');
const lsSound = (word, lang) => { const w = sksBare(word).normalize('NFC').toLocaleLowerCase(), k = LS_SOUND[lang] ? LS_SOUND[lang](w) : fold(w); return (lang === 'it' || lang === 'ja' || lang === 'zh' ? k : (['es', 'ca', 'pt', 'gl'].includes(lang) ? k.replace(/rr/g, 'R') : k).replace(/(.)\1+/gu, '$1')) || w; };
/* words that look and sound close to this one (pero / perro), for trickier choices */
function lsNear(word, vocab, n) {
  const w = fold(word); if (w.length < 3) return [];
  return vocab.map(v => [v, fold(v)]).filter(([, f]) => f !== w && Math.abs(f.length - w.length) <= 1 && (f[0] === w[0] || f.at(-1) === w.at(-1)))
    .map(([v, f]) => [skLev(f, w), v]).filter(([x]) => x <= Math.max(1, Math.floor(w.length / 3))).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
}
/* the sentence as tiles, with a few words that weren't said: about half of them close to a real one */
function lsTiles(it, vocab, lang, level = 0) {
  const have = new Set(it.words.map(norm)), same = new Set(it.words.map(w => lsSound(w, lang))), pool = shuffle(vocab).slice(0, 2500).filter(w => norm(w) && !have.has(norm(w)) && !same.has(lsSound(w, lang))), n = it.words.length, count = level === 1 ? (n > 3 ? 2 : 1) : level === 3 ? Math.min(6, Math.max(3, Math.round(n / 2))) : Math.min(3, Math.max(1, Math.round(n / 3))), close = level === 1 ? 0 : Math.ceil(count * (level === 3 ? 0.75 : 0.5)), extra = [];
  const add = list => { for (const w of list) if (extra.length < count && !extra.some(x => norm(x) === norm(w))) extra.push(w); };
  for (const w of shuffle(it.words)) { if (extra.length >= close) break; add(lsNear(w, pool, 1)); }
  add(pool.slice(0, 12));
  return { ...it, mode: 'tap', tiles: shuffle([...it.words, ...extra]).map((t, k) => ({ k, t })), placed: [] };
}
const lsVocabs = {};
function lsVocab(d) {   // every word of the real sentences (not the first of each: it may only have a capital for that)
  const src = skSentSource(d), key = src.data + src.flip;
  return lsVocabs[key] ||= [...new Map((RS_DATA[src.data]?.items || []).flatMap(it => (src.flip ? it[2].split(/\s+/) : rsTokens(it[1], src.data)).slice(1)).map(sksBare).filter(w => /\p{L}/u.test(w)).map(w => [norm(w), w])).values()];
}
async function lsSentences(d, count, focus, level) {
  const list = await skSentPick(d, count, focus, level);
  return list.map(c => ({ card: c, text: c.front, tr: c.back, words: c.words.map(sksBare).filter(w => /[\p{L}\p{N}]/u.test(w)) })).filter(x => x.words.length >= 2 && x.words.length <= 16).map(x => lsTiles(x, lsVocab(d), skLang(d), level));
}
const lsItemWords = (it, lang) => it.words || spCardWords(it.card, lang, '');
/* from the deck: example sentences and phrases (tap), or single words (pick) */
function lsDeckItems(d, count, focus, tap = lsMode(d) !== 'words' && listenItems(d).length >= 3) {
  const lang = skLang(d), level = focus ? 0 : lsLevel(), all = tap ? [] : lsWords(d), every = tap ? listenItems(d) : [], li = level ? every.filter(x => lsLong(x.words.length) === level) : every, max = Math.round(count * 0.4);
  const pool = shuffle(tap ? li : all.map(x => ({ ...x, mode: 'pick', tr: x.card.back }))), order = new Map((focus || spOften(lang, 1e4, 'hearing')).map((k, i) => [k, i]));
  const weak = !order.size ? [] : pool.map(it => [Math.min(...lsItemWords(it, lang).map(w => order.get(rsKey(sksBare(w), lang)) ?? Infinity)), it]).filter(x => x[0] < Infinity).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const again = weak.slice(0, focus ? count : max), list = focus ? again : shuffle([...again, ...pool.filter(x => !again.includes(x)).slice(0, count - again.length)]);
  const words = tap ? [...new Set(every.flatMap(x => x.words))] : all.map(x => x.text);
  return { again, items: list.map(it => {
    const others = tap ? words : words.filter(w => lsSound(w, lang) !== lsSound(it.text, lang)), out = tap ? lsTiles(it, words, lang, level) : { ...it, options: pickOptions(it.text, others, 8) };
    if (!tap) { const near = lsNear(it.text, others, [2, 0, 2, 4][level]).filter(w => !out.options.includes(w)); out.options = shuffle([it.text, ...[...near, ...out.options.filter(o => norm(o) !== norm(it.text))].slice(0, [5, 3, 5, 7][level])]); }
    out.again = again.includes(it); return out;
  }) };
}
/* weak: the words to practice */
async function lsStart(deckId, weak) {
  const d = deckById(deckId); if (!d) return; const why = lsWhy(d); if (why) return toast(why);
  const count = lsCount(), src = skSentSource(d), lang = skLang(d), from = view; let items = [];
  try {
    if (weak) {
      items = lsDeckItems(d, src ? Math.round(count * 0.4) : count, weak).items;
      if (src) items.push(...(await lsSentences(d, count - items.length, weak, 0)));
      items.forEach(x => { x.again = true; });
      if (!items.length) return toast('No sentences with those words yet. Play a normal round instead.');
    } else if (lsMode(d) === 'sentences') {
      const level = lsLevel(), often = spOften(lang, Math.round(count * 0.4), 'hearing');
      const again = often.length ? await lsSentences(d, Math.round(count * 0.4), often, level) : [], had = new Set(again.map(x => x.card.id));
      again.forEach(x => { x.again = true; });
      items = [...again, ...(await lsSentences(d, count + 5, null, level)).filter(x => !had.has(x.card.id)).slice(0, count - again.length)];
      if (!items.length) return toast('No sentences at that level. Try another one.');
    } else {
      items = lsDeckItems(d, count).items;
      if (!items.length || (items.length < 2 && items[0].mode === 'pick')) return toast(lsLevel() && lsMode(d) === 'deck' ? 'This deck has no sentences of that length. Try another difficulty.' : 'Needs at least 2 cards with text on the front');
    }
  } catch (e) { console.error(e); return toast('The sentences couldn’t be loaded. Check the connection to your PC and try again.'); }
  if (view !== from) return;   // left while they were loading
  game = { type: 'listen', deckId, items: shuffle(items), i: 0, start: Date.now(), weak: !!weak };
  go({ name: 'game' }); setTimeout(playGameAudio, 250);
}

/* ---------- saving how it went ---------- */
/* which words were caught. Tapping a word counts even when it's in the wrong place: you did hear it */
function lsMarks(it) {
  const got = it.placed.map(k => it.tiles[k].t), left = got.map(norm), marks = it.words.map(w => { const i = left.indexOf(norm(w)); if (i < 0) return false; left[i] = null; return true; });
  const line = sksAlign(it.words.map(norm), got.map(norm), (a, b) => a === b ? 2 : 0, false), other = sksInstead(line, got.join(' '), got), mine = new Set(it.words.map(norm));
  return { marks, instead: it.words.map((_, i) => marks[i] || mine.has(norm(other[i])) ? '' : other[i]) };
}
function lsRecord(it) {
  const d = deckById(game.deckId), lang = skLang(d); if (!lang) return;
  if (it.mode === 'pick') {
    const words = spCardWords(it.card, lang, ''), ok = it.result === 'ok';
    return spSave('hearing', lang, words.map(w => [w, ok, !ok && words.length === 1 ? it.given : '']), ok);
  }
  const m = lsMarks(it); it.marks = it.placed.length ? m.marks : null;
  // nothing tapped ("I don't know"): the answer counts as missed, but not every single word in it
  spSave('hearing', lang, it.placed.length ? it.words.map((w, i) => [w, m.marks[i], m.instead[i]]) : [], it.result === 'ok');
}

/* ---------- on screen ---------- */
/* the sentence after answering: every word can be tapped to hear it, missed ones are underlined */
function lsText(it, at = 'card') {
  const words = it.words || [it.text], text = String(it.text); let from = 0, html = '';
  words.forEach((w, i) => {
    const p = text.indexOf(w, from); if (p < 0) return;
    html += esc(text.slice(from, p)) + `<button type="button" class="sks-w ${it.marks ? it.marks[i] ? 'sks-ok' : 'sks-miss' : ''} ${game.word?.at === at && game.word.i === i ? 'on' : ''}" data-act="lsWord" data-at="${at}" data-i="${i}" data-w="${esc(w)}" title="Hear this word">${esc(w)}</button>`;
    from = p + w.length;
  });
  return html + esc(text.slice(from));
}
const lsBar = at => game.word?.at === at ? spBar(skLang(deckById(game.deckId)), game.word.w, deckById(game.deckId).frontLang).replace('justify-content:flex-start;', '') : '';
const lsTag = it => it.again && !it.result ? '<div class="small" style="text-align:center"><span class="pill" title="You missed a word in this before, so it comes up more often until you catch it 3 times in a row">🎯 One to practice</span></div>' : '';
function lsMissedHtml(d) {
  const missed = game.items.map((x, k) => [x, 'm' + k]).filter(([x]) => x.result !== 'ok');
  return missed.length ? `<div class="panel" style="margin-top:18px"><h3>To review</h3><p class="muted small" style="margin:4px 0 8px">Underlined words are the ones you missed. Tap any word to hear it on its own.</p><div class="sp-list">${missed.map(([x, at]) => `<div class="sp-item">
      <div class="row" style="gap:8px;align-items:center;flex-wrap:nowrap">${speakBtn(x.text, d.frontLang)}<div><b dir="auto">${lsText(x, at)}</b><div class="muted">${esc(x.tr || '')}</div></div></div>${lsBar(at)}</div>`).join('')}</div></div>` : '';
}
views.listenSetup = () => {
  const d = deckById(view.deckId); if (!d) { view = { name: 'home' }; return views.home(); }
  const src = skSentSource(d), mode = lsMode(d), all = listenItems(d), li = all.length, lv = lsLevel(), sents = mode === 'sentences', words = mode === 'words', tap = !words, have = words ? lsWords(d).length : lv ? all.filter(x => lsLong(x.words.length) === lv).length : li, why = lsWhy(d);
  return `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d.id}">${esc(d.name)}</a> / <a data-act="games" data-id="${d.id}">Games</a> / Listen &amp; tap</div>
    <h2 style="margin-bottom:4px">🎧 Listen &amp; tap</h2>
    <p class="muted" style="margin:0 0 14px">Hear ${tap ? 'a sentence, then tap the words you heard in the right order' : 'a word, then pick the one you heard'}. You can play it again, or slower, as often as you like.</p>
    <div class="panel stack">
      ${why ? `<div class="banner"><span>${esc(why)}</span></div>` : ''}
      ${src || li >= 3 ? `<div class="seg" role="radiogroup" aria-label="What to listen to" style="margin:0">
        <label><input type="radio" name="lsMode" value="words" ${words ? 'checked' : ''}>🔤 Words from this deck</label>
        ${li >= 3 ? `<label><input type="radio" name="lsMode" value="deck" ${mode === 'deck' ? 'checked' : ''}>🗂️ This deck’s sentences</label>` : ''}
        ${src ? `<label><input type="radio" name="lsMode" value="sentences" ${sents ? 'checked' : ''}>💬 Real sentences</label>` : ''}</div>` : ''}
      <div class="row" style="gap:12px;flex-wrap:wrap;align-items:center">
        <label class="row" style="gap:8px;font-weight:400;align-items:center">Difficulty <select class="inp" id="lsLevel" style="margin:0;width:auto">${[[0, sents ? 'Any level' : tap ? 'Any length' : 'Normal'], [1, '⭐ Easier'], [2, '⭐⭐ Medium'], [3, '⭐⭐⭐ Harder']].map(([v, l]) => `<option value="${v}" ${v === lv ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="row" style="gap:8px;font-weight:400;align-items:center">How many ${words ? 'words' : 'sentences'} <select class="inp" id="lsCount" style="margin:0;width:auto">${SK_COUNTS.map(x => `<option value="${x}" ${x === lsCount() ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
        ${!sents && have < lsCount() ? `<span class="muted small">${have ? `This deck has ${have}${words ? ` word${have === 1 ? '' : 's'}` : lv ? ' of that length' : ''}, so you’ll get ${have === 1 ? 'that one' : 'those'}.` : words ? 'This deck has no words to play.' : 'This deck has no sentences of that length. Try another difficulty, or add longer or shorter example sentences.'}</span>` : ''}</div>
      ${lv ? `<p class="muted small" style="margin:0">${LS_HELP[sents ? 'real' : tap ? 'tap' : 'pick'][lv]}</p>` : ''}
      <p class="muted small" style="margin:0">${sents ? `Real sentences written by people, from <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR)${src.data === 'es' ? ' and <a href="https://zenodo.org/records/13936988" target="_blank" rel="noopener">Spanish Short Sentences</a> (CC BY 4.0)' : ''}${src.flip ? '' : ', plus the example sentences on this deck’s cards. Ones with your deck’s words come first'}. Your device’s voice reads them aloud.`
        : words ? `One word from your cards each time.${li < 3 ? ' Add example sentences to the cards to hear whole sentences too.' : ''}` : `${li} example sentences and phrases from your cards.`} Words you miss come up more often until you catch them.</p>
      <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-end">${spLangs('hearing').includes(skLang(d)) ? `<button type="button" class="btn" data-act="spOpen" data-kind="hearing" data-id="${d.id}">📊 Strengths and weaknesses</button>` : ''}
        <button type="button" class="btn primary big" data-act="lsStart" data-id="${d.id}" ${!why && (sents || have >= (words ? 2 : 1)) ? '' : 'disabled'}>Start 🎧</button></div>
    </div>`;
};
document.addEventListener('change', e => {
  if (view.name !== 'listenSetup') return;
  const t = e.target;
  if (t.name === 'lsMode') S.settings.lsMode = t.value;
  else if (t.id === 'lsLevel') S.settings.lsLevel = +t.value;
  else if (t.id === 'lsCount') S.settings.lsCount = +t.value;
  else return;
  save(); render();
});
Object.assign(actions, {
  lsOpen: el => { try { speechSynthesis.cancel(); } catch {} startListen(el.dataset.id); },
  lsStart: el => lsStart(el.dataset.id),
  lsWord: el => { if (!game) return; game.word = { at: el.dataset.at, i: +el.dataset.i, w: el.dataset.w }; render(); speak(game.word.w, deckById(game.deckId)?.frontLang); },
});
