'use strict';
/* ================= Arabic (ar): what the whole app needs =================
   Modern Standard Arabic (ar-SA voice) in the shared lists, registered from here so no shared file has to change:
   🔢 Numbers & ABC, 🎙️ Say it!, typed answers, the starter deck, the word card packs, 🌐 Auto-translate (the Sentence
   Builder's Arabic words and the Arabic real sentences), the voice sample and the games page. The deck language list
   already has ar-SA, and rtl.js lays Arabic out right to left.
   Typed and spoken answers: vowel marks and ـ never count (rtl.js); here أ إ آ count as ا, ى as ي, and the Arabic-Indic
   digits ٠–٩ (and Persian ۰–۹) as 0–9, so a card written either way matches. The app shows Western digits (0–9), as
   most of the Arab world's apps and the Maghreb do. Loaded after the other Arabic files (builder-ar.js, rsdict-ar.js,
   rstag-ar.js, gametr-ar*.js). */

if (typeof SAMPLE_SAY !== 'undefined') SAMPLE_SAY.ar = 'مرحبا! هكذا يبدو صوتي.';
if (typeof ISO3 !== 'undefined') ISO3.ar ||= 'ara';
const AR_MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
const arDigits = s => String(s ?? '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6F0);
// the forms answers are compared in: no vowel marks, hamza seats on alif and alif maqsura folded, Western digits
const arFoldLetters = s => arDigits(s).replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
const arPlain = s => arFoldLetters(String(s ?? '').replace(AR_MARKS, ''));
if (typeof LANG_FOLD !== 'undefined') {
  const prev = LANG_FOLD.ar || (s => s.replace(AR_MARKS, ''));
  LANG_FOLD.ar = s => arFoldLetters(prev(s));   // only Arabic letters and digits change, so it is safe on text of any language
}

/* ---------- 🔢 Numbers & ABC ----------
   The counting form (as read aloud on its own): واحد، اثنان، ثلاثة… عشرة، أحد عشر، اثنا عشر، ثلاثة عشر… عشرون،
   واحد وعشرون (the ones come first, joined with و), مئة، مئتان، ثلاثمئة، مئة وخمسة وعشرون، ألف. */
const AR_NUM_U = ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
const AR_NUM_T = ['', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const AR_NUM_H = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];
function arNumber(n) {
  const two = x => x < 10 ? AR_NUM_U[x] : x === 10 ? 'عشرة' : x === 11 ? 'أحد عشر' : x === 12 ? 'اثنا عشر' : x < 20 ? AR_NUM_U[x - 10] + ' عشر'
    : x % 10 ? AR_NUM_U[x % 10] + ' و' + AR_NUM_T[Math.floor(x / 10)] : AR_NUM_T[x / 10];
  if (n === 1000) return 'ألف'; if (n < 100) return two(n);
  const c = Math.floor(n / 100), r = n % 100;
  return AR_NUM_H[c] + (r ? ' و' + two(r) : '');
}
// the old spelling مائة (and ثلاث مئة written apart) is just as right; “و عشرون” with a space too
const arNumLoose = s => arPlain(s).replace(/ما[ئي]ة/g, 'مئة').replace(/ما[ئي]تان/g, 'مئتان').replace(/مايه/g, 'مئة').replace(/(ثلاث|اربع|خمس|ست|سبع|ثمان|تسع) +مئة/g, '$1مئة').replace(/ثمانيمئة/g, 'ثمانمئة')
  .replace(/(^| )و +/g, '$1و').replace(/\s+/g, ' ').trim();
if (typeof NG_LANGS !== 'undefined') {
  NG_LANGS.ar = { name: 'Arabic', flag: '🇸🇦', tts: 'ar-SA', kana: true };   // kana: no capital letters to show
  NG_WORDS.ar = arNumber;
  // the 28 letters in their usual (hijāʼī) order, with their names
  NG_ABC.ar = 'ا:ألف ب:باء ت:تاء ث:ثاء ج:جيم ح:حاء خ:خاء د:دال ذ:ذال ر:راء ز:زاي س:سين ش:شين ص:صاد ض:ضاد ط:طاء ظ:ظاء ع:عين غ:غين ف:فاء ق:قاف ك:كاف ل:لام م:ميم ن:نون ه:هاء و:واو ي:ياء';
}
if (typeof ngAnswer === 'function') {
  const prevAnswer = ngAnswer;
  ngAnswer = function (given) {
    if (typeof ng !== 'undefined' && ng?.lang === 'ar' && ng.mode === 'type' && ng.q && typeof given === 'string') {
      const a = ng.q.answer;
      if (arNumLoose(given) === arNumLoose(a)) given = arPlain(given) === arPlain(a) ? given : a;   // مائة for مئة: fully right
    }
    return prevAnswer(given);
  };
}

/* ---------- 🎙️ Say it!: a number heard as digits counts; ال (the) said or not both count ---------- */
if (typeof SK_ARTICLES !== 'undefined') SK_ARTICLES.ar = [];
if (typeof skNorm === 'function') {
  const prevNorm = skNorm;
  skNorm = function (text, lang) {
    if (String(lang || '').split('-')[0].toLowerCase() !== 'ar') return prevNorm(text, lang);
    const t = arDigits(String(text || '')).replace(/\b\d{1,3}\b|\b1000\b/g, n => +n <= 1000 ? arNumber(+n) : n);
    return arNumLoose(prevNorm(t, lang));
  };
}
if (typeof skMatch === 'function') {
  const prevMatch = skMatch;
  const noAl = s => s.split(' ').map(w => w.length > 3 ? w.replace(/^(و?)ال/, '$1') : w).join(' ');
  skMatch = function (heard, card, lang) {
    const r = prevMatch(heard, card, lang);
    if (r.ok || String(lang || '').split('-')[0].toLowerCase() !== 'ar') return r;
    const answers = skAnswers(card, lang).map(noAl);
    for (const h of heard) { const said = noAl(skNorm(h, lang)); for (const a of answers) if (said === a || (' ' + said + ' ').includes(' ' + a + ' ')) return { ok: true, close: true, heard: h }; }
    return r;
  };
}

/* ---------- an Arabic starter deck (New deck window) ---------- */
if (typeof STARTERS !== 'undefined') STARTERS.ar = { name: 'Arabic basics (sample)', flag: '🇸🇦', label: 'Arabic', frontLang: 'ar-SA', backLang: 'en-US', cards: [
  ['مرحبا', 'hello'], ['صباح الخير', 'good morning', 'The answer is صباح النور'], ['مساء الخير', 'good evening'], ['شكرا', 'thank you'], ['عفوا', 'you’re welcome / excuse me'], ['من فضلك', 'please', 'To a woman: من فضلك too, said min faḍliki'],
  ['آسف', 'I’m sorry', 'A woman says آسفة'], ['مع السلامة', 'goodbye'], ['نعم', 'yes'], ['لا', 'no / not'],
  ['أنا', 'I'], ['أنت', 'you', 'The same letters for a man (anta) and a woman (anti)'], ['هو', 'he / it'], ['هي', 'she / it', 'Also for things in the plural: هي جميلة (they’re nice)'], ['نحن', 'we'], ['هم', 'they'],
  ['قطة', 'cat', 'the cat: القطة'], ['كلب', 'dog'], ['بيت', 'house / home', 'at home: في البيت'], ['ماء', 'water'], ['خبز', 'bread'], ['شاي', 'tea'],
  ['كتاب', 'book', 'Plural: كتب · my book: كتابي'], ['مدرسة', 'school', 'to school: إلى المدرسة'], ['صديق', 'friend', 'A woman friend: صديقة'], ['معلم', 'teacher', 'A woman teacher: معلمة'],
  ['أكل', 'to eat', 'He ate. Present: يأكل (he eats), آكل (I eat)'], ['شرب', 'to drink', 'He drank. Present: يشرب'], ['قرأ', 'to read', 'He read. Present: يقرأ'], ['ذهب', 'to go', 'He went. Present: يذهب'], ['كتب', 'to write', 'He wrote. Present: يكتب'], ['أحب', 'to love / to like', 'Present: يحب, أحب (I love)'],
  ['كبير', 'big', 'With a feminine noun: كبيرة'], ['صغير', 'small'], ['جديد', 'new'], ['جميل', 'beautiful / nice'], ['اليوم', 'today'], ['غدا', 'tomorrow'], ['أمس', 'yesterday'],
  ['عندي', 'I have', 'عندي قطة = I have a cat'], ['هناك', 'there is / there'], ['كيف حالك؟', 'How are you?'], ['أين الحمام؟', 'Where is the bathroom?']] };

/* ---------- 🎴 Word card packs: the Arabic name of every card (plain, without ال) ---------- */
// in card order (1–150)
const AR_PACK = ('قطة|كلب|تفاحة|خبز|ماء|شمس|قمر|شجرة|زهرة|بيت|كتاب|سيارة|مطر|حليب|سمكة|طائر|بيضة|كرسي|باب|مدرسة|'
  + 'صديق|سعيد|أحمر|أزرق|أخضر|جبن|سرير|حذاء|يد|قلب|حصان|أرنب|فراولة|كعكة|ثلج|جبل|بحر|قطار|طائرة|موسيقى|'
  + 'نجمة|مظلة|بسكويت|طبيب|شجاع|فيل|بطريق|فراشة|قوس قزح|جزيرة|قلعة|غيتار|برق|كنز|بركان|صاروخ|حوت|حصان وحيد القرن|تنين|كون|'
  + 'فأر|بقرة|خنزير|دجاجة|ضفدع|بطة|موزة|برتقالة|أرز|حساء|قهوة|شاي|ملح|نافذة|أريكة|مفتاح|ساعة|قلم رصاص|ورقة|حقيبة ظهر|'
  + 'معلم|طفل رضيع|عائلة|أم|أب|حزين|غاضب|متعب|أصفر|أسود|أبيض|عين|أنف|فم|أذن|قدم|غيمة|ريح|نار|حجر|'
  + 'حافلة|دراجة|خريطة|قميص|قبعة|كرة|أسد|نمر|دب|قرد|ثعلب|سلحفاة|بيتزا|بوظة|شوكولاتة|بطيخ|عباد الشمس|ورقة شجر|شاطئ|سفينة|'
  + 'بيانو|طبل|طباخ|رجل إطفاء|شرطي|متفاجئ|كرة السلة|معطف|زرافة|حمار وحشي|بومة|أخطبوط|ببغاء|صبار|صحراء|إعصار|كمان|بوصلة|تاج|ساحر|'
  + 'كوكب|سمك القرش|نسر|مذنب|حورية البحر|جنية|مركبة فضائية|بطل|ديناصور|شهاب').split('|');
if (typeof WORD_CARDS !== 'undefined' && typeof LANG_COL !== 'undefined' && !LANG_COL.ar) {
  const col = WORD_CARDS[0].length;   // a new column at the end, whatever other languages were added before it
  WORD_CARDS.forEach(c => { c[col] = AR_PACK[c[0] - 1] || c[2]; });
  LANG_COL.ar = col; PACK_LANGS.push(['ar', 'العربية', 'ar-SA']);
}

/* ---------- 🌐 Auto-translate: the Arabic real sentences help pick between meanings, and the builder's words are "built-in words" ---------- */
if (typeof txCorpus === 'function') {
  const prevCorpus = txCorpus;
  txCorpus = async function (lang) {
    if (lang !== 'ar') return prevCorpus(lang);
    return (txCorpusCache.ar ||= fetch('data/real-ar.json').then(r => r.ok ? r.json() : null).then(j => (j?.items || []).map(it => ({ src: String(it[1] || '').replace(AR_MARKS, ''), en: String(it[2] || '').toLowerCase() }))).catch(() => null));
  };
}
if (typeof txAppIndex === 'function') {
  const prevIndex = txAppIndex;
  txAppIndex = function (lang) {
    if (lang !== 'ar' || txAppCache.ar?.arabic) return prevIndex(lang);
    const idx = prevIndex('ar'), fwd = idx.fwd;   // RS_DICT.ar and the starter deck are already in it
    const add = (w, en) => { w = String(w || '').replace(AR_MARKS, '').trim(); if (!w || !en) return; for (const g of String(en).split(/\s*\/\s*/)) { const t = g.trim(); if (!t || /^\(/.test(t)) continue; if (!fwd.has(w)) fwd.set(w, []); if (!fwd.get(w).includes(t)) fwd.get(w).push(t); } };
    if (typeof AR_NOUN !== 'undefined') {
      for (const n of AR_NOUN) { add(n[0], n[4]); if (n[1]) add(n[1], n[5]); }
      for (const a of AR_ADJ) { add(a[0], a[4]); add(a[1], a[4]); }
      for (const v of AR_VERB) add(v.p, 'to ' + v.en[0]);
      for (const p of AR_PRON) add(p[0], p[2]);
      for (const a of AR_ADV) add(a[0], a[1]);
    }
    const back = new Map(); for (const [w, list] of fwd) for (const t of list) { const k = txKey(t); if (!k) continue; if (!back.has(k)) back.set(k, []); if (!back.get(k).includes(w)) back.get(k).push(w); }
    return (txAppCache.ar = { fwd, back, arabic: true });
  };
}

/* ---------- the games page names the languages with real sentences ---------- */
if (typeof GAMES !== 'undefined' && GAMES.builder && !/Arabic/.test(GAMES.builder.desc)) GAMES.builder.desc = GAMES.builder.desc.replace(/,? and (\p{L}+)\.$/u, ', $1 and Arabic.');
