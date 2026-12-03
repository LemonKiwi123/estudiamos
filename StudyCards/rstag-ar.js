'use strict';
/* ================= Sentence Builder · 📖 Real sentences: Arabic word types and meanings =================
   Arabic writes small words onto the next one: و (and), ف (so), ب (with / in), ل (for / to), ك (like), ال (the), سـ (will)
   in front, and owner / object endings behind (كتابي my book, رأيته I saw him). A word is looked up as it is first
   (rsdict-ar.js, the Sentence Builder's own forms from builder-ar.js, your cards); if nothing knows it, those pieces are
   taken off one way after another until a known word is left. Only safe splits: the word that is left must be on a list,
   and if two readings disagree on the type the word gets no label. Vowel marks and the long dash (ـ) are ignored, and
   أ إ آ count as ا when nothing else fits. هذا / هذه / ذلك / تلك before a noun with ال point at it (det), on their own
   they stand for it (pron). Loaded after rstag.js, rsdict-ar.js and builder-ar.js. */
RS_LANGS.ar = 'Arabic';
RS_POS_BY.ar = ['noun', 'verb', 'adj', 'adv', 'pron', 'det', 'prep', 'conj', 'part'];
const rsArLow = s => String(s || '').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '').replace(/[.,!?;:«»"“”()،؛؟]/g, '');
const rsArFold = s => s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي');
RS_CLOSED.ar = {
  pron: RS_W('أنا أنت أنتِ هو هي نحن أنتم أنتن هم هن هما أنتما إياه إياها إياي إياك إياهم نفسي نفسك نفسه نفسها أنفسنا أنفسهم الذي التي الذين اللذين اللتين اللواتي ما ماذا من أحد لاشيء شيء الجميع كلنا كلهم كلها كله بعضهم بعضنا بعضكم'),
  dem: RS_W('هذا هذه ذلك تلك هؤلاء أولئك هذان هاتان'),
  det: RS_W('كل بعض أي جميع أية عدة كثير قليل'),
  prep: RS_W('في من إلى على عن مع عند لدى بين تحت فوق أمام خلف وراء قبل بعد حول ضد دون بدون منذ حتى خلال قرب بجانب مثل نحو عبر لدي لديك لديه لديها لدينا لديهم عندي عندك عنده عندها عندنا عندهم معي معك معه معها معنا معهم لي لك له لها لنا لهم بي بك به بها بنا بهم فيه فيها منه منها منك مني عليه عليها علي عليك عنه عنها إليه إليها إلي إليك'),
  conj: RS_W('و ف أو أم ثم لكن لكنه لكنها لكني لكنك ولكن بل لأن لأنه لأنها لأني لأنك إذا إن لو أن كي لكي حين عندما بينما كما حيث مما إلا كأن كأنه أنه أنها أني أنك أنهم أننا إنه إنها إني إنك'),
  adv: RS_W('هنا هناك هنالك الآن اليوم غدا أمس دائما أبدا أحيانا جدا فقط أيضا كذلك بعد قبل لماذا كيف أين متى كم مثلا تقريبا حقا ربما غالبا عادة سريعا ببطء معا كثيرا قليلا مجددا مرة مجددًا لاحقا قريبا بعيدا الليلة صباحا مساء حالا فعلا طبعا نعم بالطبع ليلا نهارا'),
  part: RS_W('لا لم لن ما هل أ قد لقد سوف ليس ليست لست لسنا لستم ليسوا يا إن أن ألا أليس أما إما'),
};
// the builder's own words in every form it makes: spelling → [type, meaning]
let RS_AR_FORMS = null;
function rsArForms() {
  if (RS_AR_FORMS) return RS_AR_FORMS;
  const m = new Map(), put = (w, t, g) => { if (w && !m.has(w)) m.set(w, [t, g]); };
  if (typeof AR_NOUN !== 'undefined') {
    const short = s => s.replace(/ \(([-+]|ال:|after|of …|she, or|they\)).*$/, '').replace(/ · a\S+-\S+…:.*$/, '');
    AR_NOUN.forEach(n => { put(n[0], 'noun', n[4]); if (n[1]) put(n[1], 'noun', n[5] || n[4]); for (const [w, r] of arNounReadings(n)) put(w, 'noun', short(arNounGloss(n, r[0]))); });
    AR_ADJ.forEach(a => { for (const w of arAdjReadings(a).keys()) put(w, 'adj', a[4]); });
    AR_VERB.forEach(v => {
      put(v.p, 'verb', v.en[3] + ' (he)');
      for (const [w, r] of arVerbReadings(v)) { const x = r[0], pers = [...new Set(r.map(y => y.per))].map(p => AR_PER_EN[p]);
        const who = [...new Set(pers)].slice(0, 2).join(' / '); put(w, 'verb', (x.tense === 'past' ? `${who} ${v.en[3]}` : x.tense === 'fut' ? `${who} will ${v.en[0]}` : `${who} ${v.en[0]}`).trim()); }
    });
  }
  return (RS_AR_FORMS = m);
}
// one known word: the list, the builder's forms, your cards. Returns [type, meaning] or null
function rsArKnown(w) {
  if (!w) return null;
  const d = RS_DICT_GET('ar', w); if (d) return d;
  const f = rsArForms().get(w); if (f) return f;
  const lx = rsLex('ar'); if (lx.has(w)) return [lx.get(w), rsGlossMap('ar').get(w) || ''];
  for (const k of ['pron', 'prep', 'conj', 'adv', 'det', 'part']) if (RS_CLOSED.ar[k].has(w)) return [k, rsGlossMap('ar').get(w) || ''];
  return null;
}
const RS_AR_SUF = { ي: 'my / me', ني: 'me', ك: 'your / you', ه: 'his / him / it', ها: 'her / it', نا: 'our / us', كم: 'your (all)', هم: 'their / them', هن: 'their (women)', هما: 'their (two)' };
const RS_AR_PRE = { و: 'and', ف: 'so', ب: 'with / in / by', ل: 'for / to', ك: 'like', س: 'will' };
// every way to read a word as small pieces + a known word, longest known word first
function rsArSplit(w) {
  const out = [], seen = new Set();
  const look = (stem, pre, al, suf, why) => {
    for (const s of new Set([stem, stem.replace(/ت$/, 'ة'), rsArFold(stem)])) {
      if (s.length < 2) continue;
      const k = rsArKnown(s) || (al ? rsArKnown('ال' + s) : null);
      if (!k) continue;
      // سـ (will) goes only on verbs; ال, ب, ك only on nouns and describing words; a small word (هل, في) never takes pieces
      if (pre.includes('س') ? k[0] !== 'verb' : (al || /[بك]/.test(pre)) && !/^(noun|adj)$/.test(k[0])) continue;
      if (/^(part|conj|det)$/.test(k[0]) || k[0] === 'pron' && suf) continue;
      const key = s + '|' + pre + al + suf; if (seen.has(key)) continue; seen.add(key);
      out.push({ t: k[0], g: k[1], stem: s, pre, al, suf, why });
    }
  };
  for (const pre of ['', 'و', 'ف']) {
    if (pre && !w.startsWith(pre)) continue;
    const a = w.slice(pre.length); if (a.length < 2) continue;
    // ب ل ك + (ال): بالسيارة, للمدرسة (ل + ال → لل), كالعادة
    for (const p2 of ['', 'ب', 'ل', 'ك', 'س']) {
      if (p2 && !a.startsWith(p2)) continue;
      let b = a.slice(p2.length), al = '';
      if (p2 === 'ل' && b.startsWith('ل') && b.length > 3) { al = 'ال'; b = b.slice(1); }
      else if (b.startsWith('ال') && b.length > 3 && p2 !== 'س') { al = 'ال'; b = b.slice(2); }
      const P = pre + p2;
      if (al) { look(b, P, al, '', 'al'); if (P) look('ال' + b, P, '', '', 'al-word'); continue; }
      if (P) look(b, P, '', '', 'pre');
      // owner / object endings: كتابي, سيارته, رأيتها
      for (const s of Object.keys(RS_AR_SUF)) if (b.endsWith(s) && b.length - s.length >= 2) {
        const st = b.slice(0, -s.length);
        look(st, P, '', s, 'suf');
        if (s === 'ه' || s === 'ها' || s === 'هم') { look(st.replace(/و$/, 'وا'), P, '', s, 'suf'); }   // كتبوه ← كتبوا
        if (/ت$/.test(st)) look(st.slice(0, -1) + 'ة', P, '', s, 'suf');   // سيارتي ← سيارة
      }
    }
  }
  return out;
}
function rsArAnalyse(w) {
  const all = rsArSplit(w); if (!all.length) return null;
  const types = new Set(all.map(a => a.t === 'adj' ? 'noun' : a.t));
  const best = all.reduce((a, b) => b.stem.length > a.stem.length ? b : a);
  if (types.size > 1 && !all.every(a => a === best || a.stem.length + 1 < best.stem.length)) return null;
  return best;
}
function rsArTag(w) {
  if (!w) return null;
  const C = RS_CLOSED.ar;
  if (C.dem.has(w)) return null;   // decided from the next word
  const d = RS_DICT_GET('ar', w); if (d) return d[0];
  for (const k of ['part', 'pron', 'prep', 'conj', 'adv', 'det']) if (C[k].has(w)) return k;
  const f = rsArForms().get(w); if (f) return f[0];
  const r = rsLex('ar'); if (r.has(w)) return r.get(w);
  const fd = RS_DICT_GET('ar', rsArFold(w)); if (fd) return fd[0];
  const a = rsArAnalyse(w); if (a) return a.t;
  return null;
}
{ const prevTag = rsTagWord; rsTagWord = function (w, i, low, lang) { return lang === 'ar' ? rsArTag(rsArLow(w)) : prevTag(w, i, low, lang); }; }
{ const prevSent = rsTagSentence;
  rsTagSentence = function (words, lang) {
    if (lang !== 'ar') return prevSent(words, lang);
    const low = words.map(rsArLow), out = low.map(w => rsArTag(w));
    for (let i = 0; i < out.length; i++) {
      // هذا الكتاب (this book): det; هذا كتاب (this is a book) and هذا on its own: pron
      if (RS_CLOSED.ar.dem.has(low[i])) out[i] = /^ال/.test(low[i + 1] || '') && /^(noun|adj)$/.test(out[i + 1] || '') ? 'det' : 'pron';
    }
    return out;
  };
}
/* meanings for the word tags */
RS_GLOSS_COMMON.ar = 'أنا:I|أنت:you|هو:he / it|هي:she / it|نحن:we|أنتم:you (all)|هم:they|هن:they (women)|هذا:this|هذه:this|ذلك:that|تلك:that|هؤلاء:these|أولئك:those|'
  + 'و:and|ف:so|أو:or|ثم:then|لكن:but|لأن:because|إذا:if|لو:if|أن:that|أنه:that he / it|عندما:when|بينما:while|'
  + 'لا:no / not|لم:did not|لن:will not|ما:what / not|هل:(yes/no question)|ليس:is not|ليست:is not|لست:I am not / you are not|قد:may / has (already)|لقد:has / did (indeed)|سوف:will|يا:O (calling someone)|إن:indeed / if|'
  + 'في:in / at|من:from / who|إلى:to|على:on|عن:about / from|مع:with|عند:at / has|لدي:I have|لديك:you have|لديه:he has|لديها:she has|عندي:I have|عندك:you have|عنده:he has|عندها:she has|بين:between|تحت:under|فوق:above|قبل:before|بعد:after / yet|حتى:until / even|منذ:since / ago|'
  + 'هنا:here|هناك:there / there is|الآن:now|اليوم:today|غدا:tomorrow|أمس:yesterday|دائما:always|أبدا:never / ever|أحيانا:sometimes|جدا:very|فقط:only|أيضا:also|لماذا:why|كيف:how|أين:where|متى:when|كم:how many / how much|نعم:yes|كل:every / all|بعض:some|أي:any / which';
{ const prevMap = rsGlossMap;
  rsGlossMap = function (lang) {
    if (lang !== 'ar' || RS_GLOSS.ar) return prevMap(lang);
    const m = prevMap('ar'), put = (w, g) => { if (w && g && !m.has(w)) m.set(w, String(g)); };
    if (typeof AR_PRON !== 'undefined') { AR_PRON.forEach(p => put(p[0], p[2])); AR_ADV.forEach(a => put(a[0], a[1])); AR_DEM.forEach(d => put(d[0], d[3])); }
    return m;
  };
}
// what the small pieces add, in a few words
function rsArNote(a) {
  const n = [];
  for (const c of a.pre) n.push(RS_AR_PRE[c]);
  if (a.al) n.push('the');
  if (a.suf) n.push(RS_AR_SUF[a.suf]);
  return n.filter(Boolean).join(' + ');
}
{ const prevGloss = rsGloss;
  rsGloss = function (word, lang) {
    if (lang !== 'ar') return prevGloss(word, lang);
    const w = rsArLow(word);
    const g = prevGloss(w, lang); if (g) return g;
    const f = rsArForms().get(w); if (f?.[1]) return f[1];
    const fd = RS_DICT_GET('ar', rsArFold(w)); if (fd?.[1]) return fd[1];
    const a = rsArAnalyse(w); if (!a || !a.g) return '';
    const note = rsArNote(a);
    return note ? `${a.g} (${note})` : a.g;
  };
}
