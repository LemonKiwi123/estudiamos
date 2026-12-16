'use strict';
/* ================= 🎙️ Say it!: whole sentences =================
   The 💬 Sentences choice of Say it! (speakgame.js). Nothing is made up: the sentences are the example sentences on your
   own cards, then the real, people-written ones in data/real-<lang>.json (Tatoeba, CC BY 2.0 FR; see realsent.js).
   Sentences that use a word from the deck come first. What is heard is compared word by word, so the game can show which
   words were missed. Loaded after speakgame.js; everything else is looked up when the game runs. */
const SKS_OK = 0.8;   // this much of a sentence has to be heard
/* which sentences a deck can use. A deck in English (no set of its own) uses the English side of the other language's set */
function skSentSource(d) {
  if (typeof RS_LANGS === 'undefined') return null;
  const f = skLang(d), b = String(d?.backLang || '').split('-')[0].toLowerCase();
  if (f === 'en') return RS_LANGS[b] && b !== 'en' ? { data: b, flip: true } : null;
  return RS_LANGS[f] ? { data: f, flip: false } : null;
}
const skMode = d => S.settings.skMode === 'sentences' && skSentSource(d) ? 'sentences' : 'words';
const SK_COUNTS = [5, 10, 15, 20, 30, 50], skCount = () => SK_COUNTS.includes(S.settings.skCount) ? S.settings.skCount : 10;   // how many to say in one game
const skShow = () => S.settings.skShow !== false;   // see the sentence and read it aloud, or only its meaning
const skWordShow = () => S.settings.skWordShow === true;   // words: say the front from its meaning (the start), or read the front word aloud

/* names that fill Tatoeba but that a speech recognizer spells its own way */
const SKS_NAMES = /\b(Tom|Thomas|Mary|John|Ziri|Yanni|Skura|Mennad|Baya|Sami|Layla|Fadil|Rima|Walid|Boris|Taninna|Yuba|Ali|Dan|Linda)\b/;
const sksFold = (w, lang) => rsKey(w, lang).normalize('NFD').replace(/[̀-ͯ]/g, '');
/* focus: the words (rsKey) to practice; only sentences with them, spread over the words */
async function skSentPick(d, count = 10, focus, level = focus ? 0 : S.settings.skLevel || 0) {
  const src = skSentSource(d), lang = src.data, noSpace = RS_NOSPACE.has(lang), D = await rsLoad(lang);
  const own = new Set(cardsOf(d.id).map(c => 'card:' + c.id));
  const mine = src.flip || focus ? [] : rsFromCards(d.id, lang).filter(x => own.has(x.id))
    .map(x => ({ id: x.id, text: x.text, en: x.en, src: x.src, n: rsTokens(x.text, lang).length })).filter(x => x.n >= 3 && (!level || (x.n <= 5 ? 1 : x.n <= 7 ? 2 : 3) === level));
  // one-word cards of this deck, to prefer sentences that use them
  const words = new Set((focus || []).map(k => sksFold(k, lang))), used = {}, most = focus ? Math.ceil(count * 1.5 / Math.max(1, words.size)) : Infinity;
  if (!src.flip && !focus) for (const c of cardsOf(d.id)) for (const part of plainSent(c.front || '').replace(/[（(][^）)]*[）)]/g, ' ').split(/[\/,;|\n、，]/)) {
    const bits = part.trim().split(/\s+/).filter(Boolean), w = bits.length === 2 && (SK_ARTICLES[lang] || []).includes(bits[0].toLowerCase()) ? bits[1] : bits.length === 1 ? bits[0] : '';
    const k = w && sksFold(w, lang); if (k && k.length >= (noSpace ? 1 : 3)) words.add(k);
  }
  const region = /^pt-PT/i.test(d.frontLang || '') ? 'PT' : 'BR', fits = [], rest = [];
  for (const it of shuffle(D.items)) {
    if (level && it[3] !== level || SKS_NAMES.test(it[2])) continue;
    if (lang === 'pt' && !src.flip) { const v = it[4] || (typeof rsPtVariantOf === 'function' ? rsPtVariantOf(it[1]) : ''); if (v && v !== region) continue; }
    const toks = src.flip && focus ? it[2].split(/\s+/) : rsTokens(it[1], lang), hit = words.size ? toks.map(t => sksFold(t, lang)).filter(k => words.has(k)) : [];
    if (hit.some(k => (used[k] || 0) < most)) { hit.forEach(k => { used[k] = (used[k] || 0) + 1; }); fits.push(it); }
    else if (!focus) rest.push(it);
    if (fits.length >= count || (rest.length >= 600 && !words.size)) break;
  }
  const credit = it => String(it[0]).startsWith('z') ? 'Spanish Short Sentences (Zenodo), CC BY 4.0' : `Tatoeba #${it[0]}, CC BY 2.0 FR`;
  const real = it => src.flip ? { id: it[0], text: it[2], en: rsPlain(it[1], lang), src: credit(it) } : { id: it[0], text: it[1], en: it[2], src: credit(it) };
  const picked = [...shuffle(mine).slice(0, Math.ceil(count / 2)), ...fits.map(real)].slice(0, count);
  const texts = new Set(picked.map(x => x.text));
  for (const it of rest) { if (picked.length >= count) break; const r = real(it); if (!texts.has(r.text)) { texts.add(r.text); picked.push(r); } }
  const plainLang = src.flip ? 'en' : lang;
  return shuffle(picked).map(x => ({ id: 'sent:' + x.id, sentence: true, front: rsPlain(x.text, plainLang), back: x.en, src: x.src, words: plainLang === lang && noSpace ? String(x.text).split('|').filter(Boolean) : String(x.text).trim().split(/\s+/) }));
}

/* ---------- comparing ---------- */
const sksDigits = (t, lang) => String(t || '').replace(/\d{1,4}/g, n => +n <= 1000 && typeof NG_WORDS !== 'undefined' && typeof NG_WORDS[lang] === 'function' ? ' ' + NG_WORDS[lang](+n) + ' ' : n);
const SKS_CHARS = new Set(['ja', 'zh', 'ko']);   // compared sound by sound: the recognizer puts the spaces (and kanji) where it likes
function sksSounds(text, lang, full) {
  if (lang === 'zh') {
    const c = [...sksDigits(text, 'zh').normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu, '').toLowerCase()];
    return typeof zhMandarin === 'function' && zhMandarin(full) ? c.map(x => zhToneless(zhPinyin(x, '')) || x) : c;
  }
  return [...skNorm(sksDigits(text, lang), lang).normalize(lang === 'ko' ? 'NFD' : 'NFC')];
}
const sksWords = (text, lang) => sksDigits(text, lang).replace(/[-‐‑–—־/]/g, ' ').split(/\s+/).map(w => skNorm(w, lang).replace(/[^\p{L}\p{N}' ]/gu, '')).join(' ').split(' ').filter(Boolean);
/* two words: 2 = the same, 1 = a small slip, 0 = different */
function sksSame(a, b) {
  if (a === b) return 2;
  const n = Math.max(a.length, b.length);
  return n >= 5 && Math.abs(a.length - b.length) <= 2 && skLev(a, b) <= Math.floor(n / 5) ? 1 : 0;
}
/* lines up what should be said with what was heard (in order); gives a mark for each part of the answer */
function sksAlign(want, got, same, joins) {
  const W = want.length, G = got.length, T = Array.from({ length: W + 1 }, () => new Float64Array(G + 1)), how = Array.from({ length: W + 1 }, () => new Uint8Array(G + 1));
  for (let i = W - 1; i >= 0; i--) for (let j = G - 1; j >= 0; j--) {
    let best = T[i + 1][j], h = 1; if (T[i][j + 1] > best) { best = T[i][j + 1]; h = 2; }
    const m = same(want[i], got[j]); if (m) { const v = T[i + 1][j + 1] + (m === 2 ? 1 : 0.95); if (v > best) { best = v; h = m === 2 ? 3 : 4; } }
    if (joins && j + 1 < G && want[i] === got[j] + got[j + 1] && T[i + 1][j + 2] + 1 > best) { best = T[i + 1][j + 2] + 1; h = 5; }   // one word heard as two
    if (joins && i + 1 < W && got[j] === want[i] + want[i + 1] && T[i + 2][j + 1] + 2 > best) { best = T[i + 2][j + 1] + 2; h = 6; }   // two words heard as one
    T[i][j] = best; how[i][j] = h;
  }
  const marks = new Array(W).fill(0), at = new Array(W).fill(-1); let i = 0, j = 0;   // at: which heard word each one is
  while (i < W && j < G) switch (how[i][j]) {
    case 1: i++; break; case 2: j++; break;
    case 3: at[i] = j; marks[i++] = 2; j++; break; case 4: at[i] = j; marks[i++] = 1; j++; break;
    case 5: at[i] = j + 1; marks[i++] = 2; j += 2; break; case 6: at[i] = at[i + 1] = j; marks[i++] = 2; marks[i++] = 2; j++; break;
    default: i++;
  }
  marks.at = at; return marks;
}
/* what was heard for each small slip, and in the place of each missed word when that is clear (as many wrong words heard as were missed there) */
function sksInstead(marks, heard, got) {
  const raw = String(heard).split(/\s+/).map(sksBare).filter(Boolean), show = raw.length === got.length ? raw : got, out = marks.map(() => ''), at = marks.at || [];
  for (let i = 0; i < marks.length; i++) {
    if (marks[i]) { if (marks[i] === 1) out[i] = show[at[i]] || ''; continue; }
    let e = i; while (e < marks.length && !marks[e]) e++;
    const from = (i ? at[i - 1] : -1) + 1, to = e < marks.length ? at[e] : got.length;
    if (to - from === e - i) for (let k = i; k < e; k++) out[k] = show[from + k - i];
    i = e;
  }
  return out;
}
/* leaving out "not" turns the sentence around, so that word always has to be there */
const SKS_NOT = new Set('no nunca non mai não nao nu niet geen nicht nie kein keine keinen keiner keinem pas jamais jamai mai inte aldrig ikke aldri aldrig не ні никогда ніколи нет немає لا لم لن ليس ما לא אין tidak bukan jangan değil degil yok not never don\'t doesn\'t didn\'t isn\'t can\'t won\'t'.split(' '));
/* -> { ok, close, heard, said: [true/false for each shown word] } */
function skSentMatch(heard, card, lang, full) {
  const chars = SKS_CHARS.has(lang), cut = chars ? w => sksSounds(w, lang, full) : w => sksWords(w, lang);
  // a kanji word can read differently on its own, so Japanese is compared as a whole too
  const parts = card.words.map(cut), want = parts.flat(), owner = parts.flatMap((p, i) => p.map(() => i));
  let best = { ok: false, close: false, heard: heard[0] || '', score: -1, said: card.words.map(() => false) };
  if (!want.length) return best;
  for (const h of heard) {
    const got = cut(h); if (!got.length) continue;
    const marks = chars && want.join('') === got.join('') ? want.map(() => 2) : sksAlign(want, got, chars ? (a, b) => a === b ? 2 : 0 : sksSame, !chars);
    const hits = marks.filter(Boolean).length / want.length;
    if (hits <= best.score) continue;
    const said = card.words.map((_, i) => { const mine = marks.filter((m, k) => owner[k] === i); return !mine.length || mine.filter(Boolean).length / mine.length >= (chars ? 0.6 : 1); });
    const noNot = !chars && want.some((w, k) => !marks[k] && SKS_NOT.has(w));
    const other = chars ? [] : sksInstead(marks, h, got);
    best = { ok: hits >= SKS_OK && !noNot, close: hits < 1 || marks.includes(1), heard: h, score: hits, said, noNot, exact: chars ? said : card.words.map((_, i) => !marks.some((m, k) => owner[k] === i && m < 2)), instead: card.words.map((_, i) => parts[i].length === 1 ? other[owner.indexOf(i)] || '' : '') };
    if (hits === 1 && !best.close) break;
  }
  return best;
}
/* words or a sentence: the one check the game uses. While still listening (live), a sentence only counts when all of it was said */
function skJudge(list, card, lang, full, live) {
  if (!card.sentence) return skMatch(list, card, lang);
  const m = skSentMatch(list, card, lang, full);
  return live ? { ...m, ok: m.ok && !m.close } : m;
}

/* ---------- on screen ---------- */
const sksBare = w => String(w || '').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}\p{M}]+$/gu, '');
/* every word is a button: tap it to hear it. said colors the ones that came through and the ones that didn't; at says where it is shown */
function sksText(card, said, at = 'card') {
  const words = card.sentence ? card.words : plainSent(card.front).split(/\s+/).filter(Boolean), tight = card.sentence && RS_NOSPACE.has(sk?.base);
  if (sk?.state === 'listening') return esc(plainSent(card.front));   // the voice would go into the microphone
  return words.map((w, i) => !sksBare(w) ? esc(w) : `<button type="button" class="sks-w ${said ? said[i] ? 'sks-ok' : 'sks-miss' : ''} ${sk?.word?.at === at && sk.word.i === i ? 'on' : ''}" data-act="sksWord" data-at="${at}" data-i="${i}" data-w="${esc(sksBare(w))}" title="Hear this word">${esc(w)}</button>`).join(tight ? '' : ' ');
}
/* the tapped word: hear it again, slowly, or recorded by people who speak the language (Forvo; only opens when tapped) */
const SKS_FORVO = { nb: 'no' }, sksForvo = (w, lang) => `https://forvo.com/word/${encodeURIComponent(w.toLowerCase())}/#${SKS_FORVO[lang] || lang}`;
function sksWordBar(at) {
  const x = sk?.word; if (!x || x.at !== at || sk.state === 'listening') return '';
  return `<div class="sks-bar"><b dir="auto">${esc(x.w)}</b>
    <button type="button" class="btn sm" data-act="sksHear" data-rate="1">🔊 Hear it</button>
    <button type="button" class="btn sm" data-act="sksHear" data-rate="0.55">🐢 Slowly</button>
    <a class="btn sm" href="${esc(sksForvo(x.w, sk.base))}" target="_blank" rel="noopener noreferrer" title="Recordings by native speakers on forvo.com">🌐 Real people (Forvo)</a></div>`;
}
Object.assign(actions, {
  sksWord: el => { if (!sk || sk.state === 'listening') return; sk.word = { at: el.dataset.at, i: +el.dataset.i, w: el.dataset.w }; render(); speak(sk.word.w, sk.lang); },
  sksHear: el => { if (sk?.word && sk.state !== 'listening') speak(sk.word.w, sk.lang, +el.dataset.rate || 1); },
  skBack: () => { const rec = sk?.rec; sk = null; try { rec?.stop(); } catch {} try { speechSynthesis.cancel(); } catch {} render(); },   // ← back to the start of Say it!
});
const sksPinyin = card => sk?.base === 'zh' && typeof zhMandarin === 'function' && zhMandarin(sk.lang) ? `<div class="muted">${esc(zhPinyin(card.front))}</div>` : '';
/* 💡 for a sentence said from memory: one more word each time */
const sksHint = (card, n) => `<div class="sk-hint">💡 <b>${esc(card.words.slice(0, n).join(RS_NOSPACE.has(sk?.base) ? '' : ' '))}</b> ${card.words.slice(n).map(() => '＿').join(' ')}</div>`;
function sksSetup(d) {
  const src = skSentSource(d), mode = skMode(d);
  if (!src) return '';
  const lv = S.settings.skLevel || 0;
  return `<div class="seg" role="radiogroup" aria-label="What to say" style="margin:0">
      <label><input type="radio" name="skMode" value="words" ${mode === 'words' ? 'checked' : ''}>🔤 Words from this deck</label>
      <label><input type="radio" name="skMode" value="sentences" ${mode === 'sentences' ? 'checked' : ''}>💬 Whole sentences</label></div>
    ${mode === 'sentences' ? `<div class="row" style="gap:12px;flex-wrap:wrap;align-items:center">
      <select class="inp" id="skLevel" aria-label="How hard the sentences are" style="margin:0;width:auto">${[[0, 'Any level'], [1, '⭐ Easier'], [2, '⭐⭐ Medium'], [3, '⭐⭐⭐ Harder']].map(([v, l]) => `<option value="${v}" ${v === lv ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label class="row" style="gap:6px;font-weight:400"><input type="checkbox" id="skShow" ${skShow() ? 'checked' : ''}> Show me the sentence to read aloud</label></div>
      <p class="muted small" style="margin:4px 0 0">${skShow() ? 'You see the sentence and its meaning, and read it out loud.' : 'You only see the meaning and say the sentence from memory. There is often more than one right way to say it; this game listens for one of them, so use 💡 Hint if you get stuck.'}</p>
      <p class="muted small" style="margin:0">Real sentences written by people, from <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR)${src.data === 'es' ? ' and <a href="https://zenodo.org/records/13936988" target="_blank" rel="noopener">Spanish Short Sentences</a> (CC BY 4.0)' : ''}${src.flip ? '' : ', plus the example sentences on this deck’s cards. Ones with your deck’s words come first'}.</p>` : ''}`;
}
document.addEventListener('change', e => {
  if (view.name !== 'speakgame' || sk) return;
  const t = e.target;
  if (t.name === 'skMode') S.settings.skMode = t.value;
  else if (t.id === 'skLevel') S.settings.skLevel = +t.value;
  else if (t.id === 'skShow') S.settings.skShow = t.checked;
  else if (t.name === 'skWordShow') S.settings.skWordShow = t.value === 'read';
  else if (t.id === 'skCount') S.settings.skCount = +t.value;
  else return;
  save(); render();
});
