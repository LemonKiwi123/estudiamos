'use strict';
/* ================= Hebrew (he): what the whole app needs =================
   Hebrew (he-IL voice) in the shared lists, registered from here so no shared file has to change: 🔢 Numbers & ABC,
   🎙️ Say it!, typed answers, the starter deck, the word card packs, 🌐 Auto-translate (the Sentence Builder's Hebrew words
   and the Hebrew real sentences), the voice sample and the games page. The deck language list (he-IL) and ISO3 (heb) already
   have Hebrew. Right to left, and ignoring vowel points (niqqud) in answers, come from rtl.js.
   Hebrew is written two ways: with extra ו and י for the vowels (שתיים, מאוד, תוכנית) or without (שתים, מאד, תכנית). Both are
   fine in everyday writing, so a typed answer that only differs in ו / י counts, marked as “close”.
   Loaded after translate.js and the other Hebrew files (builder-he.js, rsdict-he.js, rstag-he.js, gametr-he*.js). */

if (typeof SAMPLE_SAY !== 'undefined') SAMPLE_SAY.he = 'שלום! ככה נשמע הקול שלי.';
if (typeof ISO3 !== 'undefined') ISO3.he ||= 'heb';
const heIsHeb = s => /[א-ת]/.test(String(s || ''));
const heNoPoints = s => String(s || '').normalize('NFC').replace(/[֑-ׇ]/g, '');
const HE_FINAL = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
// the letters without the vowel helpers ו / י, and final letters as plain ones: שתיים = שתים, מאוד = מאד
const heBare = s => heNoPoints(s).replace(/[ךםןףץ]/g, c => HE_FINAL[c]).replace(/[וי]/g, '');

/* ---------- 🔢 Numbers & ABC ----------
   Counting uses the feminine numbers: אחת, שתיים, שלוש… עשרים ואחת, מאה עשרים ושלוש. ו (and) goes on the last part. */
const HE_U_F = ['אפס', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר', 'אחת עשרה', 'שתים עשרה', 'שלוש עשרה', 'ארבע עשרה', 'חמש עשרה', 'שש עשרה', 'שבע עשרה', 'שמונה עשרה', 'תשע עשרה'];
const HE_U_M = ['אפס', 'אחד', 'שניים', 'שלושה', 'ארבעה', 'חמישה', 'שישה', 'שבעה', 'שמונה', 'תשעה', 'עשרה', 'אחד עשר', 'שנים עשר', 'שלושה עשר', 'ארבעה עשר', 'חמישה עשר', 'שישה עשר', 'שבעה עשר', 'שמונה עשר', 'תשעה עשר'];
const HE_T = ['', '', 'עשרים', 'שלושים', 'ארבעים', 'חמישים', 'שישים', 'שבעים', 'שמונים', 'תשעים'];
const HE_H = ['', 'מאה', 'מאתיים', 'שלוש מאות', 'ארבע מאות', 'חמש מאות', 'שש מאות', 'שבע מאות', 'שמונה מאות', 'תשע מאות'];
function heNumWords(n, U = HE_U_F) {
  if (n === 1000) return 'אלף';
  const two = x => x < 20 ? U[x] : HE_T[Math.floor(x / 10)] + (x % 10 ? ' ו' + U[x % 10] : '');
  if (n < 100) return two(n);
  const h = HE_H[Math.floor(n / 100)], r = n % 100;
  if (!r) return h;
  return r < 20 || r % 10 === 0 ? h + ' ו' + two(r) : h + ' ' + two(r);   // מאה וחמש, מאה ועשרים, מאה עשרים ושלוש
}
if (typeof NG_LANGS !== 'undefined') {
  NG_LANGS.he = { name: 'Hebrew', flag: '🇮🇱', tts: 'he-IL', kana: true };   // kana: letters are shown as they are (Hebrew has no capitals)
  NG_WORDS.he = n => heNumWords(n);
  // the 22 letters, then the five end-of-word forms
  NG_ABC.he = 'א:אלף ב:בית ג:גימל ד:דלת ה:הא ו:וו ז:זין ח:חית ט:טית י:יוד כ:כף ל:למד מ:מם נ:נון ס:סמך ע:עין פ:פא צ:צדי ק:קוף ר:ריש ש:שין ת:תו ך:כף סופית ם:מם סופית ן:נון סופית ף:פא סופית ץ:צדי סופית';
}
// 🔢 the letter's name is what gets said (a lone letter is hard for a voice to say), and spelling says each letter's name
if (typeof ngQuestion === 'function') {
  const prevQ = ngQuestion;
  ngQuestion = function () {
    const q = prevQ.apply(this, arguments);
    const Q = q || (typeof ng !== 'undefined' ? ng?.q : null);
    if (typeof ng !== 'undefined' && ng?.lang === 'he' && Q) {
      const names = Object.fromEntries(ngAbc('he'));
      if (Q.mode === 'abcHear' || Q.mode === 'abcName') Q.say = Q.name || names[Q.letter] || Q.say;
      if (Q.mode === 'abcSpell' && Q.spell) Q.say = Q.spell.map(ch => names[ch] || ch).join(', ');
    }
    return q;
  };
}
// typed numbers: the masculine numbers (אחד, שניים, עשרים ואחד) count too, and so does writing a word with or without ו / י
if (typeof ngAnswer === 'function') {
  const prevAnswer = ngAnswer;
  ngAnswer = function (given) {
    if (typeof ng !== 'undefined' && ng?.lang === 'he' && ng.mode === 'type' && ng.q && typeof given === 'string' && ng.q.n != null) {
      const clean = s => heNoPoints(s).trim().replace(/[-־\s]+/g, ' ');
      const alts = [ng.q.answer, heNumWords(ng.q.n, HE_U_M), ng.q.answer.replace(/שתיים/g, 'שתים'), ng.q.answer.replace(/שתים/g, 'שתיים')];
      if (alts.some(a => clean(a) === clean(given))) given = ng.q.answer;
      else if (alts.some(a => heBare(clean(a)) === heBare(clean(given)))) given = ng.q.answer;   // only a ו / י apart (שתים / שתיים): both spellings are right
    }
    return prevAnswer(given);
  };
}

/* ---------- ✍️ typed answers: ו / י spelled in or left out counts (as a small typo) ---------- */
if (typeof checkTyped === 'function') {
  const prevTyped = checkTyped;
  checkTyped = function (input, ans) {
    const r = prevTyped(input, ans);
    if (r.ok && !r.typo || !heIsHeb(ans) || typeof norm !== 'function' || typeof variants !== 'function') return r;
    const n = heBare(norm(input)); if (!n) return r;
    for (const v of variants(ans)) if (heBare(v) === n) return { ok: true, typo: true };
    return r;
  };
}

// ⚔️ Lexicon Saga spells: the same, a ו / י difference is a near miss (the spell works at partial power), not a miss
if (typeof sgGrade === 'function') {
  const prevGrade = sgGrade;
  sgGrade = function (given, answer) {
    const r = prevGrade(given, answer);
    if (r !== 'wrong' || !heIsHeb(answer) || typeof norm !== 'function') return r;
    const g = heBare(norm(given)); if (!g) return r;
    return String(answer).split(/[,;/]/).concat(String(answer)).some(a => heBare(norm(a)) === g) ? 'close' : r;
  };
}

/* ---------- 🎙️ Say it!: no articles to drop (ה is part of the word); numbers heard as digits count ---------- */
if (typeof SK_ARTICLES !== 'undefined') SK_ARTICLES.he = [];
if (typeof skNorm === 'function') {
  const prevNorm = skNorm;
  skNorm = function (text, lang) {
    if (String(lang || '').split(/[-_]/)[0].toLowerCase() !== 'he') return prevNorm(text, lang);
    return prevNorm(String(text || '').replace(/\b\d{1,3}\b|\b1000\b/g, d => +d <= 1000 ? heNumWords(+d) : d), lang);
  };
}
if (typeof skMatch === 'function') {
  const prevMatch = skMatch;
  skMatch = function (heard, card, lang) {
    const r = prevMatch(heard, card, lang);
    if (r.ok || String(lang || '').split(/[-_]/)[0].toLowerCase() !== 'he') return r;
    // the recognizer may write a word with or without the ו / י vowel helpers: the same word, a close match
    const answers = skAnswers(card, lang).map(heBare);
    for (const h of heard) { const said = heBare(skNorm(h, lang)); if (said && answers.some(a => a && (said === a || (' ' + said + ' ').includes(' ' + a + ' ')))) return { ok: true, close: true, heard: h }; }
    return r;
  };
}

/* ---------- a Hebrew starter deck (New deck window) ---------- */
if (typeof STARTERS !== 'undefined') STARTERS.he = { name: 'Hebrew basics (sample)', flag: '🇮🇱', label: 'Hebrew', frontLang: 'he-IL', backLang: 'en-US', cards: [
  ['שלום', 'hello / goodbye', 'It also means “peace”'], ['בוקר טוב', 'good morning'], ['תודה', 'thank you'], ['בבקשה', 'please / you’re welcome'], ['סליחה', 'excuse me / sorry'], ['להתראות', 'see you / goodbye'],
  ['כן', 'yes'], ['לא', 'no / not'], ['אני', 'I'], ['אתה / את', 'you', 'אתה to a man or a boy, את to a woman or a girl'], ['הוא / היא', 'he / she'], ['אנחנו', 'we'],
  ['אבא', 'dad'], ['אמא', 'mom'], ['כלב', 'dog', 'the dog: הכלב'], ['חתול', 'cat', 'the cat: החתול'], ['בית', 'house / home', 'at home: בבית · going home: הביתה'],
  ['מים', 'water', 'Always plural: המים קרים (the water is cold)'], ['לחם', 'bread'], ['ספר', 'book', 'I read the book: אני קורא את הספר'], ['בית ספר', 'school'],
  ['חבר / חברה', 'friend', 'חבר for a man or a boy, חברה for a woman or a girl'],
  ['לאכול', 'to eat', 'Now: אוכל (he), אוכלת (she), אוכלים, אוכלות (they)'], ['לשתות', 'to drink', 'Now: שותה, שותים, שותות'], ['לקרוא', 'to read', 'Now: קורא, קוראת, קוראים, קוראות'],
  ['ללכת', 'to go / to walk', 'Now: הולך, הולכת, הולכים, הולכות'], ['לאהוב', 'to love / to like', 'Now: אוהב, אוהבת, אוהבים, אוהבות'], ['לדבר', 'to speak', 'Now: מדבר, מדברת, מדברים, מדברות'],
  ['גדול', 'big', 'גדולה, גדולים, גדולות'], ['קטן', 'small', 'קטנה, קטנים, קטנות'], ['טוב', 'good', 'טובה, טובים, טובות'], ['יפה', 'beautiful / nice'],
  ['היום', 'today'], ['מחר', 'tomorrow'], ['אתמול', 'yesterday'], ['יש', 'there is', 'יש לי כלב = I have a dog'], ['אין', 'there isn’t', 'אין לי כלב = I don’t have a dog'],
  ['מה שלומך?', 'How are you?', 'Written the same to a man and to a woman, but said a little differently'], ['איפה השירותים?', 'Where is the bathroom?']] };

/* ---------- 🎴 Word card packs: the Hebrew name of every card ---------- */
// in card order (1–150)
const HE_PACK = ('חתול|כלב|תפוח|לחם|מים|שמש|ירח|עץ|פרח|בית|ספר|מכונית|גשם|חלב|דג|ציפור|ביצה|כיסא|דלת|בית ספר|'
  + 'חבר|שמח|אדום|כחול|ירוק|גבינה|מיטה|נעל|יד|לב|סוס|ארנב|תות|עוגה|שלג|הר|ים|רכבת|מטוס|מוזיקה|'
  + 'כוכב|מטרייה|עוגייה|רופא|אמיץ|פיל|פינגווין|פרפר|קשת|אי|טירה|גיטרה|ברק|אוצר|הר געש|טיל|לווייתן|חד קרן|דרקון|יקום|'
  + 'עכבר|פרה|חזיר|תרנגולת|צפרדע|ברווז|בננה|תפוז|אורז|מרק|קפה|תה|מלח|חלון|ספה|מפתח|שעון|עיפרון|נייר|תרמיל|'
  + 'מורה|תינוק|משפחה|אמא|אבא|עצוב|כועס|עייף|צהוב|שחור|לבן|עין|אף|פה|אוזן|רגל|ענן|רוח|אש|אבן|'
  + 'אוטובוס|אופניים|מפה|חולצה|כובע|כדור|אריה|נמר|דוב|קוף|שועל|צב|פיצה|גלידה|שוקולד|אבטיח|חמנייה|עלה|חוף|ספינה|'
  + 'פסנתר|תוף|טבח|כבאי|שוטר|מופתע|כדורסל|מעיל|ג׳ירפה|זברה|ינשוף|תמנון|תוכי|קקטוס|מדבר|טורנדו|כינור|מצפן|כתר|קוסם|'
  + 'כוכב לכת|כריש|נשר|שביט|בת ים|פיה|חללית|אלוף|דינוזאור|כוכב נופל').split('|');
if (typeof WORD_CARDS !== 'undefined' && typeof LANG_COL !== 'undefined' && !LANG_COL.he) {
  const col = WORD_CARDS[0].length;   // a new column at the end, whatever other languages were added before it
  WORD_CARDS.forEach(c => { c[col] = HE_PACK[c[0] - 1] || c[2]; });
  LANG_COL.he = col; PACK_LANGS.push(['he', 'עברית', 'he-IL']);
}

/* ---------- 🌐 Auto-translate: the Hebrew real sentences help pick between meanings, and the builder's words are "built-in words" ---------- */
if (typeof txCorpus === 'function') {
  const prevCorpus = txCorpus;
  txCorpus = async function (lang) {
    if (lang !== 'he') return prevCorpus(lang);
    return (txCorpusCache.he ||= fetch('data/real-he.json').then(r => r.ok ? r.json() : null).then(j => (j?.items || []).map(it => ({ src: heNoPoints(it[1] || ''), en: String(it[2] || '').toLowerCase() }))).catch(() => null));
  };
}
if (typeof txAppIndex === 'function') {
  const prevIndex = txAppIndex;
  txAppIndex = function (lang) {
    if (lang !== 'he' || txAppCache.he?.hebrew) return prevIndex(lang);
    const idx = prevIndex('he'), fwd = idx.fwd;   // RS_DICT.he and the starter deck are already in it
    const add = (w, en) => { w = heNoPoints(w).trim(); if (!w || !en) return; for (const g of String(en).split(/\s*\/\s*/)) { const t = g.trim(); if (!t || /^\(/.test(t)) continue; if (!fwd.has(w)) fwd.set(w, []); if (!fwd.get(w).includes(t)) fwd.get(w).push(t); } };
    if (typeof HE_NOUN !== 'undefined') {
      for (const n of HE_NOUN) { add(n[0], n[4]); if (n[1]) add(n[1], n[5]); }
      for (const a of HE_ADJ) for (const w of a.slice(0, 4)) add(w, a[4]);
      for (const v of HE_VERB) { const en = String(v.en).split('|'); add(v.inf, 'to ' + en[0]); for (const f of String(v.pres).split(' ')) add(f, en[0]); }
      for (const p of HE_PRON) add(p[0], p[4]);
      for (const a of HE_ADV) add(a[0], a[1]);
    }
    const back = new Map(); for (const [w, list] of fwd) for (const t of list) { const k = txKey(t); if (!k) continue; if (!back.has(k)) back.set(k, []); if (!back.get(k).includes(w)) back.get(k).push(w); }
    return (txAppCache.he = { fwd, back, hebrew: true });
  };
}

/* ---------- the games page names the languages with real sentences ---------- */
if (typeof GAMES !== 'undefined' && GAMES.builder && !/Hebrew/.test(GAMES.builder.desc)) GAMES.builder.desc = GAMES.builder.desc.replace(/,? and (\p{L}+)\.$/u, ', $1 and Hebrew.');
