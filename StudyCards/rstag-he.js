'use strict';
/* ================= Sentence Builder · 📖 Real sentences: Hebrew word types and meanings =================
   Hebrew sticks short words onto the front of the next word: ו (and), ה (the), ב (in), ל (to), מ (from), ש (that),
   כ (like / as), כש (when) — והילד, בבית, שאני, כשהגעתי. A word is looked up as it is first (the Sentence Builder's
   words, the list in rsdict-he.js, your own cards); if no list knows it, those letters are taken off the front one
   at a time and the rest is looked up again. The rest must be a known word of two letters or more (a two-letter noun, verb or describing word only after ו / ה), so a word that only
   looks as if it starts with one of them (למד, משהו) is found whole first. Vowel points are taken off before looking.
   No guessing: a word no list knows, with or without those letters, gets no label. Loaded after rstag.js,
   rsdict-he.js and builder-he.js. */
RS_LANGS.he = 'Hebrew';
RS_POS_BY.he = ['noun', 'verb', 'adj', 'adv', 'pron', 'det', 'prep', 'conj', 'part'];
const rsHeLow = s => String(s || '').normalize('NFC').replace(/[֑-ׇ]/g, '').replace(/[.,!?;:«»"“”()״׳]/g, (c) => c === '׳' ? "'" : '').replace(/[־–-]+$/, '');
RS_CLOSED.he = {
  pron: RS_W('אני אתה את הוא היא אנחנו אנו אתם אתן הם הן זה זאת זו אלה אלו מי מה משהו מישהו כלום כולם הכול הכל אותי אותך אותו אותה אותנו אתכם אותם אותן '
    + 'לי לך לו לה לנו לכם להם להן שלי שלך שלו שלה שלנו שלכם שלהם איתי איתך איתו איתה איתנו איתכם אתי אתך אתו עליי עלי עליך עליו עליה עלינו ממני ממך ממנו ממנה בי בך בו בה'),
  det: RS_W('כל שום איזה איזו אחד אחת שני שתי שתיים שתים שלוש שלושה ארבע ארבעה חמש חמישה שש שבע שמונה עשר עשרה כמה הרבה'),
  prep: RS_W('על עם של אל עד אחרי לפני ליד אצל בלי בין תחת מול נגד בשביל עבור במשך למרות בגלל כמו מן לגבי מאחורי מאשר'),
  conj: RS_W('ו או אבל אם כי אך אלא כאשר ש כש אז'),
  adv: RS_W('לא כן גם רק עוד כבר עדיין מאוד מאד היום אתמול מחר עכשיו כאן פה שם איפה איך למה מדוע מתי לאן תמיד לפעמים אולי יותר פחות קצת די מהר לאט ביחד יחד שוב'),
  part: RS_W('לא אף בבקשה תודה הנה'),
  verb: RS_W('יש אין היה הייתה היתה היו יהיה'),
};
// what the letters on the front mean (longest first)
const RS_HE_PRE = [
  ['וכשה', 'and when the'], ['ושה', 'and that the'], ['וכש', 'and when'], ['כשה', 'when the'], ['שכש', 'that when'],
  ['ומה', 'and from the'], ['וה', 'and the'], ['וב', 'and in (the)'], ['ול', 'and to (the)'], ['ומ', 'and from'], ['וש', 'and that'], ['וכ', 'and like'],
  ['שה', 'that the'], ['שב', 'that in (the)'], ['של', 'that to (the)'], ['שמ', 'that from'], ['מה', 'from the'], ['כש', 'when'],
  ['ו', 'and'], ['ה', 'the'], ['ב', 'in / at (the)'], ['ל', 'to / for (the)'], ['מ', 'from / than'], ['ש', 'that / who'], ['כ', 'like / as (the)'],
];
let RS_HE_LEX = null;   // the Sentence Builder's words: word → [type, meaning]
function rsHeBuilderLex() {
  if (RS_HE_LEX) return RS_HE_LEX;
  const m = new Map(), put = (w, t, g) => { if (w && !m.has(w)) m.set(w, [t, g || '']); };
  if (typeof heLex === 'function') {
    const T = { pron: 'pron', et: 'part', lpron: 'pron', shel: 'pron', noun: 'noun', adj: 'adj', verb: 'verb', haya: 'verb', yesh: 'verb', ein: 'verb', neg: 'part', mod: 'adv', prep: 'prep', num: 'det', one: 'det', dem: 'det', adv: 'adv' };
    for (const [w, L] of heLex()) {
      const r = L[0]; if (!T[r.k] || r.pre) continue;   // ב / ל / מ forms are found by taking the letter off
      let g = '';
      if (r.k === 'noun') g = r.n === 'p' ? r.e[5] : r.e[4];
      else if (r.k === 'adj') g = r.e[4];
      else if (r.k === 'verb') { const en = heVEn(r.e); g = r.tense === 'past' ? en[2] : en[0] + (r.g === 'f' ? ' (woman)' : ''); }
      else if (r.k === 'pron' || r.k === 'num' || r.k === 'dem') g = r.en;
      else if (r.k === 'lpron') g = 'to ' + r.en;
      else if (r.k === 'shel') g = r.en;
      else if (r.k === 'adv') g = r.e[1];
      if (r.k === 'noun' && r.def === true && !heName(r.e)) g = 'the ' + g;
      put(w, T[r.k], g);
    }
  }
  return (RS_HE_LEX = m);
}
// a word as it stands: [type, meaning] or null
function rsHeWhole(w) {
  const d = RS_DICT_GET('he', w); if (d) return d;
  const b = rsHeBuilderLex().get(w); if (b) return b;
  const C = RS_CLOSED.he; for (const k of ['pron', 'det', 'prep', 'conj', 'adv', 'part', 'verb']) if (C[k].has(w)) return [k, ''];
  const r = rsLex('he'); if (r.has(w)) return [r.get(w), ''];   // your own cards' word labels
  return null;
}
// the word, or the word with letters taken off the front: { t, g, pre, rest }
const RS_HE_MEMO = new Map();
function rsHeAnalyse(w) {
  if (!w) return null;
  if (RS_HE_MEMO.has(w)) return RS_HE_MEMO.get(w);
  let out = null;
  if (/^\d[\d.,:]*$/.test(w)) out = { t: 'det', g: '', pre: '', rest: w };
  const whole = out ? null : rsHeWhole(w);
  if (whole) out = { t: whole[0], g: whole[1], pre: '', rest: w };
  if (!out) for (const [p, pg] of RS_HE_PRE) {
    if (!w.startsWith(p) || w.length - p.length < 2) continue;
    let rest = w.slice(p.length), hit = rsHeWhole(rest);
    if (!hit && /^\d/.test(rest)) hit = ['det', ''];
    if (!hit && /[בלכ]$/.test(p)) { const r2 = 'ה' + rest; const h2 = rsHeWhole(r2); if (h2) { hit = h2; rest = r2; } }   // בבית = ב + הבית
    if (!hit) continue;
    if (rest.length === 2 && !/[וה]$/.test(p) && /^(noun|verb|adj)$/.test(hit[0]) && !RS_CLOSED.he.verb.has(rest)) continue;   // להגן is not ל + גן: a two-letter noun, verb or describing word only after ו / ה
    if (p !== 'ו' && (hit[0] === 'conj' || hit[0] === 'part' && !/^(לא|אי|אף|אין)/.test(rest))) continue;   // ש + אבל makes no sense (שלא, שאינני are fine)
    out = { t: hit[0], g: hit[1], pre: p, pg, rest };
    break;
  }
  if (!out && /[-־]/.test(w)) { const parts = w.split(/[-־]/).map(rsHeAnalyse); if (parts.every(Boolean)) out = { t: parts[parts.length - 1].t, g: '', pre: '', rest: w }; }   // סוף-סוף, בת-מזל
  RS_HE_MEMO.set(w, out);
  return out;
}
{ const prevTag = rsTagWord; rsTagWord = function (w, i, low, lang) { return lang === 'he' ? (rsHeAnalyse(rsHeLow(w))?.t || null) : prevTag(w, i, low, lang); }; }
{ const prevSent = rsTagSentence;
  rsTagSentence = function (words, lang) {
    if (lang !== 'he') return prevSent(words, lang);
    const low = words.map(rsHeLow);
    const out = low.map(w => rsHeAnalyse(w)?.t || null);
    for (let i = 0; i < out.length; i++) {
      // הזה / הזאת / האלה after a noun point at it; זה at the start stands for it
      if (/^(הזה|הזאת|הזו|האלה|ההוא|ההיא)$/.test(low[i]) && /^(noun|adj)$/.test(out[i - 1] || '')) out[i] = 'det';
      // אוכל (food / eats), משחק (game / plays): after the one doing it, it is the verb — תום אוכל תפוח
      if (/^(אוכל|משחק)$/.test(low[i]) && /^(noun|pron)$/.test(out[i - 1] || '') && !/^(של|את)$/.test(low[i - 1])) out[i] = 'verb';
      // את before a noun with ה is the object marker, not “you”
      if (low[i] === 'את' && (/^ה/.test(low[i + 1] || '') && out[i + 1] !== 'verb' || /^(זה|זאת|זו|כל|מה|מי|עצמי|עצמו|עצמה|עצמך|שני|שתי)$/.test(low[i + 1] || '') || out[i + 1] === 'noun' && RS_DICT_GET('he', low[i + 1])?.[1] && /^[A-Z]/.test(RS_DICT_GET('he', low[i + 1])[1]))) out[i] = 'part';   // את זה, את תום
    }
    return out;
  };
}
RS_GLOSS_COMMON.he = 'את:you (woman) / (marks the object)|זה:this / it|לא:not / no|כן:yes|גם:also|רק:only|כבר:already|עוד:more / still|יש:there is / have|אין:there isn’t / don’t have|של:of|ו:and|ש:that';
{ const prevMap = rsGlossMap;
  rsGlossMap = function (lang) {
    if (lang !== 'he' || RS_GLOSS.he) return prevMap(lang);
    const m = prevMap('he'), put = (w, g) => { if (w && g && !m.has(w)) m.set(w, String(g)); };
    for (const [w, [, g]] of rsHeBuilderLex()) put(w, g);
    return m;
  };
}
{ const prevGloss = rsGloss;
  rsGloss = function (word, lang) {
    if (lang !== 'he') return prevGloss(word, lang);
    const w = rsHeLow(word);
    const g = prevGloss(w, lang); if (g) return g;
    const a = rsHeAnalyse(w); if (!a) return '';
    const base = RS_DICT_GET('he', a.rest)?.[1] || rsGlossMap('he').get(a.rest) || rsHeBuilderLex().get(a.rest)?.[1] || '';
    if (!a.pre) return base;
    if (!base) return '';
    // ב / ל / כ that swallowed a ה already say “(the)”; a noun with ה drops its own “the”
    const b = a.pre.endsWith('ה') || /\(the\)$/.test(a.pg) ? base.replace(/^the /, '') : base;
    const pg = /^[A-Z]/.test(b) ? a.pg.replace(' (the)', '') : a.pg;   // names: לתום = to Tom
    return pg + ' ' + (a.t === 'verb' && /^to /.test(b) && /[לש]$/.test(a.pre) ? b.replace(/^to /, '') : b);
  };
}
