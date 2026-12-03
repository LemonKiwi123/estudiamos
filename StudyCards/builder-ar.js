'use strict';
/* ================= Sentence Builder: Arabic (Modern Standard Arabic) =================
   Everyday sentences, written without short-vowel marks (as in most books and papers). What the checker teaches:
   • ال (the) is written joined to its word. Before a “sun letter” (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) the l is not said: الشاي = ash-shāy
   • و (and), ب (with, by, in) and ل (for, to) are written joined to the next word: والخبز, بالسيارة; ل + ال is written لل: للمعلمة
   • describing words come after the noun and match it: gender, number and ال (البيت الكبير = the big house)
     but with no ال after a noun with ال, it says what the thing is like: البيت كبير = the house is big
   • plurals of things and animals count as “she”: الكتب جديدة, القطط تلعب
   • the thing you act on gets ا at the end when it has no ال and no ة: أقرأ كتابا, أشرب شايا (but: أقرأ رسالة)
   • the verb says who: أكتب, تكتب, تكتبين, يكتب, تكتب, نكتب, تكتبون, يكتبون, يكتبن
   • when the verb comes first it stays singular: يلعب الأولاد; after the noun it agrees fully: الأولاد يلعبون
   • not: لا before the present, لن + the future (it drops ن: لن يذهبوا), لم + the past meaning (لم أذهب), ليس for “is not”
     (ليس takes ا on the describing word: الولد ليس طويلا)
   • will: سـ joined to the verb (سأذهب) or سوف before it; questions start with هل and end with ؟
   • “of”: two nouns side by side, only the second one has ال: كتاب الولد = the boy’s book; ة becomes ت before -ي, -ك, -ه…: سيارتي
   • I have: عندي (at me), عندك, عنده, عندها…; “there is” with a thing that has no ال: the place comes first: في البيت قطة
   Every chip is a whole written word, with whatever is joined to it. The tray also has the same word in a wrong form.
   Loaded after builder.js; rtl.js makes the line and tray run right to left. */

/* ---------------- letters ---------------- */
const AR_SUN = 'تثدذرزسشصضطظلن';
const AR_SUN_LAT = { ت: 't', ث: 'th', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh', ص: 'ṣ', ض: 'ḍ', ط: 'ṭ', ظ: 'ẓ', ل: 'l', ن: 'n' };
const arStrip = s => String(s || '').normalize('NFC').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '');   // vowel marks, shadda, sukun, tatweel
const AR_PERS = ['1s', '2ms', '2fs', '3ms', '3fs', '1p', '2mp', '3mp', '3fp'];
const AR_PER_EN = { '1s': 'I', '2ms': 'you', '2fs': 'you', '3ms': 'he', '3fs': 'she', '1p': 'we', '2mp': 'you', '3mp': 'they', '3fp': 'they' };
const AR_PER_GL = { '1s': 'I', '2ms': 'you (a man)', '2fs': 'you (a woman)', '3ms': 'he', '3fs': 'she', '1p': 'we', '2mp': 'you (all)', '3mp': 'they', '3fp': 'they (women)' };
const AR_POSS_SUF = { '1s': 'ي', '2ms': 'ك', '2fs': 'ك', '3ms': 'ه', '3fs': 'ها', '1p': 'نا', '2mp': 'كم', '3mp': 'هم', '3fp': 'هن' };
const AR_POSS_EN = { '1s': 'my', '2ms': 'your', '2fs': 'your', '3ms': 'his', '3fs': 'her', '1p': 'our', '2mp': 'your', '3mp': 'their', '3fp': 'their' };
// a person as gender and number: 1s and 1p can be either gender
const arPerG = p => /m/.test(p) ? 'm' : /f/.test(p) ? 'f' : null;
const arPerN = p => /s$/.test(p) ? 's' : 'p';
// does an indefinite word take ا in the “thing you act on” form? Not after ة, ء, ى or ا, and not on “diptotes” (أحمر, رسائل, سعداء)
const arAlif = (w, dip, spl) => !dip && !/[ةءاى]$/.test(w) && !(spl && /(ات|ين|ون)$/.test(w));   // spl: a plural in -ات / -ين

/* ---------------- words ---------------- */
/* nouns: [singular, plural, gender, kind, English, English plural, flags]
   flags: h a person · M no plural (bread, water) · D the plural takes no ا (رسائل) · S plural in -ون/-ين · P no my/your endings · o you can open it */
const AR_NOUN = [
  ['ولد', 'أولاد', 'm', 'person', 'boy', 'boys', 'h'], ['بنت', 'بنات', 'f', 'person', 'girl', 'girls', 'h'], ['رجل', 'رجال', 'm', 'person', 'man', 'men', 'h'],
  ['معلم', 'معلمون', 'm', 'person', 'teacher', 'teachers', 'hS'], ['معلمة', 'معلمات', 'f', 'person', 'teacher', 'teachers', 'h'],
  ['طالب', 'طلاب', 'm', 'person', 'student', 'students', 'h'], ['طالبة', 'طالبات', 'f', 'person', 'student', 'students', 'h'],
  ['طبيب', 'أطباء', 'm', 'person', 'doctor', 'doctors', 'h'], ['طبيبة', 'طبيبات', 'f', 'person', 'doctor', 'doctors', 'h'],
  ['صديق', 'أصدقاء', 'm', 'person', 'friend', 'friends', 'h'], ['صديقة', 'صديقات', 'f', 'person', 'friend', 'friends', 'h'],
  ['طفل', 'أطفال', 'm', 'person', 'child', 'children', 'h'], ['مهندس', 'مهندسون', 'm', 'person', 'engineer', 'engineers', 'hS'],
  ['أم', 'أمهات', 'f', 'person', 'mother', 'mothers', 'hF'], ['أخت', 'أخوات', 'f', 'person', 'sister', 'sisters', 'hF'],
  ['قطة', 'قطط', 'f', 'animal', 'cat', 'cats', ''], ['كلب', 'كلاب', 'm', 'animal', 'dog', 'dogs', ''], ['حصان', 'أحصنة', 'm', 'animal', 'horse', 'horses', ''],
  ['طائر', 'طيور', 'm', 'animal', 'bird', 'birds', ''], ['سمكة', 'أسماك', 'f', 'animal', 'fish', 'fish', ''], ['أرنب', 'أرانب', 'm', 'animal', 'rabbit', 'rabbits', 'D'],
  ['خبز', '', 'm', 'food', 'bread', '', 'M'], ['تفاحة', 'تفاحات', 'f', 'food', 'apple', 'apples', ''], ['جبن', '', 'm', 'food', 'cheese', '', 'M'],
  ['أرز', '', 'm', 'food', 'rice', '', 'M'], ['لحم', '', 'm', 'food', 'meat', '', 'M'], ['كعكة', 'كعكات', 'f', 'food', 'cake', 'cakes', ''],
  ['بيضة', 'بيض', 'f', 'food', 'egg', 'eggs', ''], ['سلطة', 'سلطات', 'f', 'food', 'salad', 'salads', ''], ['برتقالة', 'برتقالات', 'f', 'food', 'orange', 'oranges', ''],
  ['ماء', '', 'm', 'drink', 'water', '', 'MP'], ['شاي', '', 'm', 'drink', 'tea', '', 'MP'], ['قهوة', '', 'f', 'drink', 'coffee', '', 'M'],
  ['حليب', '', 'm', 'drink', 'milk', '', 'M'], ['عصير', '', 'm', 'drink', 'juice', '', 'M'],
  ['كتاب', 'كتب', 'm', 'read', 'book', 'books', ''], ['رسالة', 'رسائل', 'f', 'read', 'letter', 'letters', 'D'], ['جريدة', 'جرائد', 'f', 'read', 'newspaper', 'newspapers', 'D'],
  ['مجلة', 'مجلات', 'f', 'read', 'magazine', 'magazines', ''], ['قصة', 'قصص', 'f', 'read', 'story', 'stories', ''],
  ['قلم', 'أقلام', 'm', 'thing', 'pen', 'pens', ''], ['حقيبة', 'حقائب', 'f', 'thing', 'bag', 'bags', 'Do'], ['سيارة', 'سيارات', 'f', 'thing', 'car', 'cars', ''],
  ['هاتف', 'هواتف', 'm', 'thing', 'phone', 'phones', 'D'], ['باب', 'أبواب', 'm', 'thing', 'door', 'doors', 'o'], ['نافذة', 'نوافذ', 'f', 'thing', 'window', 'windows', 'Do'],
  ['كرة', 'كرات', 'f', 'thing', 'ball', 'balls', ''], ['مفتاح', 'مفاتيح', 'm', 'thing', 'key', 'keys', 'D'], ['طاولة', 'طاولات', 'f', 'thing', 'table', 'tables', ''],
  ['كرسي', 'كراسي', 'm', 'thing', 'chair', 'chairs', 'DP'], ['ساعة', 'ساعات', 'f', 'thing', 'watch', 'watches', ''], ['هدية', 'هدايا', 'f', 'thing', 'present', 'presents', 'D'],
  ['فيلم', 'أفلام', 'm', 'watch', 'film', 'films', ''], ['أغنية', 'أغاني', 'f', 'hear', 'song', 'songs', 'D'], ['موسيقى', '', 'f', 'hear', 'music', '', 'MP'],
  ['بيت', 'بيوت', 'm', 'place', 'house', 'houses', ''], ['مدرسة', 'مدارس', 'f', 'place', 'school', 'schools', 'D'], ['حديقة', 'حدائق', 'f', 'place', 'garden', 'gardens', 'D'],
  ['سوق', 'أسواق', 'm', 'place', 'market', 'markets', ''], ['مطبخ', 'مطابخ', 'm', 'place', 'kitchen', 'kitchens', 'D'], ['غرفة', 'غرف', 'f', 'place', 'room', 'rooms', ''],
  ['مكتب', 'مكاتب', 'm', 'place', 'office', 'offices', 'D'], ['مستشفى', 'مستشفيات', 'm', 'place', 'hospital', 'hospitals', 'P'], ['مكتبة', 'مكتبات', 'f', 'place', 'library', 'libraries', ''],
  ['بحر', 'بحار', 'm', 'place', 'sea', 'seas', ''], ['مطعم', 'مطاعم', 'm', 'place', 'restaurant', 'restaurants', 'D'], ['مدينة', 'مدن', 'f', 'place', 'city', 'cities', ''],
  ['جامعة', 'جامعات', 'f', 'place', 'university', 'universities', '']];
/* describing words: [he, she, they (men), they (women), English, fits (p people, a animals, f food and drink, t things, l places), flags]
   flags: C a color (أحمر takes no ا) · S plural in -ون/-ين. An empty plural: not used for people. */
const AR_ADJ = [
  ['كبير', 'كبيرة', 'كبار', 'كبيرات', 'big', 'atl'], ['صغير', 'صغيرة', 'صغار', 'صغيرات', 'small', 'patl'], ['جديد', 'جديدة', '', '', 'new', 'tl'],
  ['قديم', 'قديمة', '', '', 'old', 'tl'], ['جميل', 'جميلة', '', '', 'beautiful', 'patl'], ['سعيد', 'سعيدة', 'سعداء', 'سعيدات', 'happy', 'pa'],
  ['متعب', 'متعبة', 'متعبون', 'متعبات', 'tired', 'pa', 'S'], ['مريض', 'مريضة', 'مرضى', 'مريضات', 'ill', 'pa'], ['طويل', 'طويلة', 'طوال', 'طويلات', 'tall', 'p'],
  ['قصير', 'قصيرة', 'قصار', 'قصيرات', 'short', 'p'], ['ذكي', 'ذكية', 'أذكياء', 'ذكيات', 'clever', 'pa'], ['مشغول', 'مشغولة', 'مشغولون', 'مشغولات', 'busy', 'p', 'S'],
  ['لذيذ', 'لذيذة', '', '', 'delicious', 'f'], ['ساخن', 'ساخنة', '', '', 'hot', 'f'], ['بارد', 'باردة', '', '', 'cold', 'f'], ['نظيف', 'نظيفة', '', '', 'clean', 'tl'],
  ['رخيص', 'رخيصة', '', '', 'cheap', 'ft'], ['سريع', 'سريعة', '', '', 'fast', 'at'], ['هادئ', 'هادئة', 'هادئون', 'هادئات', 'quiet', 'pl', 'S'],
  ['أحمر', 'حمراء', '', '', 'red', 't', 'C'], ['أزرق', 'زرقاء', '', '', 'blue', 't', 'C'], ['أبيض', 'بيضاء', '', '', 'white', 'at', 'C'], ['أسود', 'سوداء', '', '', 'black', 'at', 'C']];
/* verbs: p past (he), s present stem (يكتب → كتب), en [base, -s, -ing, past], t acc (a thing you act on) · to (إلى a place) · in (nothing),
   o kinds of things it goes with, who p people · a people and animals, opt the thing can be left out, st English says it in the simple present,
   sh short stem (ينام → لم ينم, ينمن), d the stem ends in ي / ى (يشتري, يرى), past the nine past forms when they aren't regular */
const AR_VERB = [
  { p: 'قرأ', s: 'قرأ', en: ['read', 'reads', 'reading', 'read'], t: 'acc', o: ['read'], who: 'p', opt: 1 },
  { p: 'كتب', s: 'كتب', en: ['write', 'writes', 'writing', 'wrote'], t: 'acc', o: ['read'], who: 'p', opt: 1 },
  { p: 'أكل', s: 'أكل', en: ['eat', 'eats', 'eating', 'ate'], t: 'acc', o: ['food'], who: 'a', opt: 1 },
  { p: 'شرب', s: 'شرب', en: ['drink', 'drinks', 'drinking', 'drank'], t: 'acc', o: ['drink'], who: 'a', opt: 1 },
  { p: 'اشترى', s: 'شتري', d: 1, en: ['buy', 'buys', 'buying', 'bought'], t: 'acc', o: ['food', 'drink', 'read', 'thing'], who: 'p',
    past: 'اشتريت اشتريت اشتريت اشترى اشترت اشترينا اشتريتم اشتروا اشترين' },
  { p: 'أحب', s: 'حب', fp: 'حبب', en: ['love', 'loves', 'loving', 'loved'], t: 'acc', o: ['*'], who: 'a', st: 1, past: 'أحببت أحببت أحببت أحب أحبت أحببنا أحببتم أحبوا أحببن' },
  { p: 'رأى', s: 'رى', d: 1, en: ['see', 'sees', 'seeing', 'saw'], t: 'acc', o: ['person', 'animal', 'thing', 'read', 'place'], who: 'a', st: 1,
    past: 'رأيت رأيت رأيت رأى رأت رأينا رأيتم رأوا رأين' },
  { p: 'شاهد', s: 'شاهد', en: ['watch', 'watches', 'watching', 'watched'], t: 'acc', o: ['watch'], who: 'p' },
  { p: 'سمع', s: 'سمع', en: ['hear', 'hears', 'hearing', 'heard'], t: 'acc', o: ['hear', 'person', 'animal'], who: 'a', st: 1 },
  { p: 'فتح', s: 'فتح', en: ['open', 'opens', 'opening', 'opened'], t: 'acc', o: ['open'], who: 'p' },
  { p: 'أغلق', s: 'غلق', en: ['close', 'closes', 'closing', 'closed'], t: 'acc', o: ['open'], who: 'p' },
  { p: 'انتظر', s: 'نتظر', en: ['wait for', 'waits for', 'waiting for', 'waited for'], t: 'acc', o: ['person', 'animal'], who: 'a' },
  { p: 'طبخ', s: 'طبخ', en: ['cook', 'cooks', 'cooking', 'cooked'], t: 'acc', o: ['food'], who: 'p', opt: 1 },
  { p: 'غسل', s: 'غسل', en: ['wash', 'washes', 'washing', 'washed'], t: 'acc', o: ['thing'], who: 'p' },
  { p: 'أخذ', s: 'أخذ', en: ['take', 'takes', 'taking', 'took'], t: 'acc', o: ['thing', 'read', 'food'], who: 'p' },
  { p: 'عرف', s: 'عرف', en: ['know', 'knows', 'knowing', 'knew'], t: 'acc', o: ['person', 'place'], who: 'p', st: 1 },
  { p: 'أراد', s: 'ريد', sh: 'رد', en: ['want', 'wants', 'wanting', 'wanted'], t: 'acc', o: ['food', 'drink', 'read', 'thing'], who: 'a', st: 1,
    past: 'أردت أردت أردت أراد أرادت أردنا أردتم أرادوا أردن' },
  { p: 'زار', s: 'زور', sh: 'زر', en: ['visit', 'visits', 'visiting', 'visited'], t: 'acc', o: ['person', 'place'], who: 'p', past: 'زرت زرت زرت زار زارت زرنا زرتم زاروا زرن' },
  { p: 'ذهب', s: 'ذهب', en: ['go', 'goes', 'going', 'went'], t: 'to', who: 'a' },
  { p: 'رجع', s: 'رجع', en: ['go back', 'goes back', 'going back', 'went back'], t: 'to', who: 'a' },
  { p: 'سكن', s: 'سكن', en: ['live', 'lives', 'living', 'lived'], t: 'in', who: 'p', st: 1, need: 1 },
  { p: 'نام', s: 'نام', sh: 'نم', en: ['sleep', 'sleeps', 'sleeping', 'slept'], t: 'in', who: 'a', past: 'نمت نمت نمت نام نامت نمنا نمتم ناموا نمن' },
  { p: 'لعب', s: 'لعب', en: ['play', 'plays', 'playing', 'played'], t: 'in', who: 'a' },
  { p: 'عمل', s: 'عمل', en: ['work', 'works', 'working', 'worked'], t: 'in', who: 'p' },
  { p: 'ركض', s: 'ركض', en: ['run', 'runs', 'running', 'ran'], t: 'in', who: 'a' },
  { p: 'سبح', s: 'سبح', en: ['swim', 'swims', 'swimming', 'swam'], t: 'in', who: 'a' },
  { p: 'درس', s: 'درس', en: ['study', 'studies', 'studying', 'studied'], t: 'in', who: 'p' },
  { p: 'جلس', s: 'جلس', en: ['sit', 'sits', 'sitting', 'sat'], t: 'in', who: 'a' },
  { p: 'ضحك', s: 'ضحك', en: ['laugh', 'laughs', 'laughing', 'laughed'], t: 'in', who: 'p' },
  { p: 'مشى', s: 'مشي', d: 1, en: ['walk', 'walks', 'walking', 'walked'], t: 'in', who: 'a', past: 'مشيت مشيت مشيت مشى مشت مشينا مشيتم مشوا مشين' }];
// [word, persons, English]
const AR_PRON = [['أنا', ['1s'], 'I'], ['أنت', ['2ms', '2fs'], 'you'], ['هو', ['3ms'], 'he'], ['هي', ['3fs'], 'she'], ['نحن', ['1p'], 'we'],
  ['أنتم', ['2mp'], 'you (all)'], ['هم', ['3mp'], 'they'], ['هن', ['3fp'], 'they (women)']];
// time words: [word, English, which tense: now (present), fut, past, hab (present or will), any]
const AR_ADV = [['الآن', 'now', 'now'], ['اليوم', 'today', 'any'], ['غدا', 'tomorrow', 'fut'], ['أمس', 'yesterday', 'past'], ['كل يوم', 'every day', 'hab'],
  ['دائما', 'always', 'hab'], ['أحيانا', 'sometimes', 'hab'], ['صباحا', 'in the morning', 'any'], ['مساء', 'in the evening', 'any']];
// demonstratives: [word, gender, number, people]
const AR_DEM = [['هذا', 'm', 's', 'this'], ['هذه', 'f', 's', 'this'], ['هؤلاء', '', 'p', 'these']];
const AR_PREP = { في: ['in', 'in, at'], إلى: ['to', 'to'], من: ['from', 'from'], مع: ['with', 'with'], على: ['on', 'on'] };
const AR_LAYSA = { '1s': 'لست', '2ms': 'لست', '2fs': 'لست', '3ms': 'ليس', '3fs': 'ليست', '1p': 'لسنا', '2mp': 'لستم', '3mp': 'ليسوا', '3fp': 'لسن' };
// where things can be: a thing “on” (على) the table, people “in” places; sitting on a chair
const AR_ON = /^(طاولة|كرسي|مكتب)$/;

/* ---------------- forms ---------------- */
/* a noun: o = { num: 's' | 'p', def: 'none' | 'al' | 'cons' (first noun of “X of Y”) | 'poss', poss, cs: nom | acc | gen, pre: 'ب' | 'ل' | null, wa } */
function arNF(n, o = {}) {
  const fl = n[6] || '', pl = o.num === 'p';
  if (pl && !n[1]) return null;
  let b = pl ? n[1] : n[0];
  const sm = pl && fl.includes('S');
  if (sm && o.cs && o.cs !== 'nom') b = b.replace(/ون$/, 'ين');
  if (o.def === 'cons' && sm) return null;
  if (o.def === 'poss') { if (pl || fl.includes('P') || /[اىيء]$/.test(b)) return null; b = b.replace(/ة$/, 'ت') + AR_POSS_SUF[o.poss]; }
  else if (o.def === 'al') b = 'ال' + b;
  else if (o.def !== 'cons' && o.cs === 'acc' && arAlif(b, pl && fl.includes('D'), pl)) b += 'ا';
  if (o.pre) { if (o.pre !== 'ب' && o.pre !== 'ل') return null; if (o.pre === 'ل' && o.def === 'al') { if (b[2] === 'ل') return null; b = 'ل' + b.slice(1); } else b = o.pre + b; }
  if (o.wa) b = 'و' + b;
  return b;
}
// a describing word: o = { g, num, def (true/false), cs }
function arAF(a, o) {
  let b = o.num === 's' ? (o.g === 'm' ? a[0] : a[1]) : (o.g === 'm' ? a[2] : a[3]); if (!b) return null;
  if (o.num === 'p' && o.g === 'm' && (a[6] || '').includes('S') && o.cs !== 'nom') b = b.replace(/ون$/, 'ين');
  if (o.def) b = 'ال' + b; else if (o.cs === 'acc' && arAlif(b, (a[6] || '').includes('C') && o.num === 's' && o.g === 'm', o.num === 'p')) b += 'ا';
  return b;
}
/* a verb. tense: pres (mood ind | sub after لن | jus after لم), fut (سـ + present), past */
const AR_PRE = { '1s': 'أ', '2ms': 'ت', '2fs': 'ت', '3ms': 'ي', '3fs': 'ت', '1p': 'ن', '2mp': 'ت', '3mp': 'ي', '3fp': 'ي' };
function arVF(v, tense, mood, per) {
  if (tense === 'past') {
    if (v.past) return v.past.split(' ')[AR_PERS.indexOf(per)];
    const P = v.p, n = P.endsWith('ن');
    return { '1s': P + 'ت', '2ms': P + 'ت', '2fs': P + 'ت', '3ms': P, '3fs': P + 'ت', '1p': n ? P + 'ا' : P + 'نا', '2mp': P + 'تم', '3mp': P.endsWith('أ') ? P.slice(0, -1) + 'ؤوا' : P + 'وا', '3fp': n ? P : P + 'ن' }[per];
  }
  if (tense === 'fut') return 'س' + arVF(v, 'pres', 'ind', per);
  const pre = AR_PRE[per], glue = st => pre === 'أ' && st[0] === 'أ' ? 'آ' + st.slice(1) : pre + st;
  let st = v.s;
  if (per === '3fp') return glue((v.fp || v.sh || st.replace(/ى$/, 'ي')) + 'ن');
  const suf = { '2fs': mood === 'ind' ? 'ين' : 'ي', '2mp': mood === 'ind' ? 'ون' : 'وا', '3mp': mood === 'ind' ? 'ون' : 'وا' }[per];
  if (suf) {
    if (v.d) st = st.slice(0, -1);
    else if (st.endsWith('أ')) st = st.slice(0, -1) + (suf[0] === 'و' ? 'ؤ' : 'ئ');
    return glue(st + suf);
  }
  if (mood === 'jus') { if (v.sh) st = v.sh; else if (v.d) st = st.slice(0, -1); }
  return glue(st);
}
const AR_VREAD = new Map();   // verb → spelling → its readings [{ tense, mood, per }]
function arVerbReadings(v) {
  if (AR_VREAD.has(v)) return AR_VREAD.get(v);
  const m = new Map(), add = (w, r) => { if (!w) return; if (!m.has(w)) m.set(w, []); m.get(w).push(r); };
  for (const per of AR_PERS) {
    for (const mood of ['ind', 'sub', 'jus']) add(arVF(v, 'pres', mood, per), { tense: 'pres', mood, per });
    add(arVF(v, 'fut', 'ind', per), { tense: 'fut', mood: 'ind', per });
    add(arVF(v, 'past', null, per), { tense: 'past', mood: null, per });
  }
  AR_VREAD.set(v, m); return m;
}
const AR_NREAD = new Map();   // noun → spelling → readings
function arNounReadings(n) {
  if (AR_NREAD.has(n)) return AR_NREAD.get(n);
  const m = new Map(), add = (w, r) => { if (!w) return; if (!m.has(w)) m.set(w, []); m.get(w).push(r); };
  for (const num of ['s', 'p']) for (const def of ['none', 'al', 'cons', 'poss']) for (const poss of def === 'poss' ? AR_PERS : [null]) for (const cs of ['nom', 'acc', 'gen'])
    for (const pre of cs === 'gen' ? [null, 'ب', 'ل'] : [null]) for (const wa of [false, true]) add(arNF(n, { num, def, poss, cs, pre, wa }), { num, def, poss, cs, pre, wa });
  AR_NREAD.set(n, m); return m;
}
const AR_AREAD = new Map();
function arAdjReadings(a) {
  if (AR_AREAD.has(a)) return AR_AREAD.get(a);
  const m = new Map(), add = (w, r) => { if (!w) return; if (!m.has(w)) m.set(w, []); m.get(w).push(r); };
  for (const g of ['m', 'f']) for (const num of ['s', 'p']) for (const def of [false, true]) for (const cs of ['nom', 'acc', 'gen']) add(arAF(a, { g, num, def, cs }), { g, num, def, cs });
  AR_AREAD.set(a, m); return m;
}

/* ---------------- chips ---------------- */
const arAn = x => (/^[aeiou]/i.test(x) && !/^(uni|use|eu)/i.test(x) ? 'an ' : 'a ') + x;
const arMass = n => (n[6] || '').includes('M');
const arSunNote = w => { const c = w[0]; return AR_SUN.includes(c) ? ` · a${AR_SUN_LAT[c]}-${AR_SUN_LAT[c]}…: sun letter, the l is silent` : ''; };
const AR_PRE_EN = { ب: 'with / by / in', ل: 'for / to' };
function arNounGloss(n, o) {
  const pl = o.num === 'p', en = pl ? n[5] : n[4];
  let s = o.def === 'al' ? 'the ' + en + arSunNote(pl ? n[1] : n[0]) : o.def === 'poss' ? AR_POSS_EN[o.poss] + ' ' + en : o.def === 'cons' ? en + ' (of …)' : pl || arMass(n) ? en : arAn(en);
  if (o.def === 'none' && o.cs === 'acc' && /ا$/.test(arNF(n, o)) && !/ا$/.test(pl ? n[1] : n[0])) s += ' (+ا: the thing you act on)';
  if (pl && (n[6] || '').includes('S')) s += o.cs === 'nom' ? ' (-ون)' : ' (-ين: after a verb or a little word)';
  if (o.pre) s = AR_PRE_EN[o.pre] + ' ' + s;
  if (o.wa) s = 'and ' + s;
  return s;
}
function arN(n, o = {}) {
  o = { num: 's', def: 'none', cs: 'nom', pre: null, wa: false, poss: null, ...o };
  const w = arNF(n, o); if (!w) return null;
  return chip({ k: 'noun', w, e: n, cat: n[3], r: arNounReadings(n).get(w), gloss: arNounGloss(n, o) });
}
function arA(a, o) {
  o = { g: 'm', num: 's', def: false, cs: 'nom', ...o };
  const w = arAF(a, o); if (!w) return null;
  const extra = o.def ? ' (ال: after a noun with ال)' + arSunNote(w.slice(2)) : o.cs === 'acc' && /ا$/.test(w) ? ' (+ا)' : '';
  return chip({ k: 'adj', w, e: a, r: arAdjReadings(a).get(w), gloss: a[4] + (o.num === 'p' ? ' (they)' : o.g === 'f' ? ' (she, or things)' : '') + extra });
}
function arV(v, tense, mood, per) {
  const w = arVF(v, tense, mood, per); if (!w) return null;
  const r = arVerbReadings(v).get(w), pers = [...new Set(r.map(x => x.per))];
  const who = pers.length > 2 ? '' : pers.map(p => AR_PER_GL[p]).join(' / ') + ' · ';
  const what = tense === 'past' ? v.en[3] : tense === 'fut' ? 'will ' + v.en[0] : r.every(x => x.mood !== 'ind') ? v.en[0] + ' (after لن / لم)' : v.en[0];
  return chip({ k: 'verb', w, e: v, r, gloss: who + what });
}
const arPron = p => chip({ k: 'pron', w: p[0], pers: p[1], en: p[2], gloss: p[1].length > 1 ? 'you (one person)' : p[2] });
const arDem = d => chip({ k: 'det', w: d[0], dem: d, gloss: d[3] + (d[0] === 'هذه' ? ' (she, or things)' : d[0] === 'هؤلاء' ? ' (people)' : '') });
const arAdv = w => { const a = AR_ADV.find(x => x[0] === w); return chip({ k: 'adv', w, time: a, gloss: a[1] }); };
const arPrep = p => chip({ k: 'prep', w: p, p, gloss: AR_PREP[p][1] });
const arPart = (w, gloss, o = {}) => chip({ k: 'part', w, gloss, ...o });
const arNeg = w => arPart(w, { لا: 'not (+ present)', لن: 'will not (+ verb without ن)', لم: 'did not (+ verb without ن)', ما: 'did not (+ past)' }[w], { neg: w });
const arSawfa = () => arPart('سوف', 'will', { fut: true });
const arHal = () => arPart('هل', 'question word (yes / no)', { hal: true });
const arQw = w => chip({ k: 'pron', w, qw: w, gloss: w === 'أين' ? 'where' : 'what' });
const arLaysa = per => { const w = AR_LAYSA[per], pers = AR_PERS.filter(p => AR_LAYSA[p] === w); return chip({ k: 'verb', w, laysa: true, pers, gloss: (pers.length > 1 ? 'I / you' : AR_PER_GL[per]) + ' · is not' }); };
const AR_OBJ_EN = { '1s': 'me', '2ms': 'you', '2fs': 'you', '3ms': 'him', '3fs': 'her', '1p': 'us', '2mp': 'you', '3mp': 'them', '3fp': 'them' };
const arInd = per => { const w = 'عند' + AR_POSS_SUF[per], pers = AR_PERS.filter(p => AR_POSS_SUF[p] === AR_POSS_SUF[per]);
  return chip({ k: 'prep', w, have: true, pers, gloss: (pers.length > 1 ? 'you' : AR_PER_EN[per]) + (per === '3ms' || per === '3fs' ? ' has' : ' have') + ' (at ' + AR_OBJ_EN[per] + ')' }); };
const arHunak = () => chip({ k: 'adv', w: 'هناك', hunak: true, gloss: 'there is / there are' });
const arJiddan = () => chip({ k: 'adv', w: 'جدا', very: true, gloss: 'very (after the describing word)' });
const arJoin = words => words.map(w => w.w).join(' ') + (words.some(w => w.hal || w.qw) ? '؟' : '.');

/* ---------------- the checker ----------------
   Each chip knows every way its spelling can be read (كتبت = I / you / she wrote). The parser tries the sentence shapes Arabic uses;
   a shape that fits but breaks an agreement rule gives a “soft” problem with its explanation. The reading with the fewest problems wins. */
const AR_KIND = { person: 'p', animal: 'a', food: 'f', drink: 'f', thing: 't', read: 't', watch: 't', hear: 't', place: 'l' };
const arHum = n => (n[6] || '').includes('h');
const arOpen = n => (n[6] || '').includes('o') || /^(كتاب|مجلة)$/.test(n[0]);
// what a noun phrase agrees with: gender and number (plurals of things and animals: “she”)
const arAgr = np => np.pron ? null : np.num === 'p' && !np.hum ? { g: 'f', num: 's' } : { g: np.g, num: np.num };
const arNpPer = np => np.num === 's' ? (np.g === 'm' ? '3ms' : '3fs') : np.hum ? (np.g === 'm' ? '3mp' : '3fp') : '3fs';
// the verb when it comes before its noun: singular, “she” for anything feminine or a plural of things
const arVsoPer = np => np.g === 'm' && (np.num === 's' || np.hum) ? '3ms' : '3fs';
function arAdjRight(a, agr, def, cs) { return arAF(a, { g: agr.g, num: agr.num, def, cs }) || arAF(a, { g: agr.g, num: 's', def, cs }); }
function arAgrMsg(np, a, agr, def, cs) {
  const right = arAdjRight(a, agr, def, cs), hw = np.head?.c.w || '';
  if (np.num === 'p' && !np.hum) return `Plurals of things and animals take the “she” form: “${hw} … ${right}”.`;
  if (np.num === 'p') return `“${hw}” is more than one person, so: “${right}”.`;
  return `“${hw}” is ${agr.g === 'f' ? 'feminine' : 'masculine'}, so: “${right}”.`;
}
const AR_TIME_OK = { now: t => t === 'pres', fut: t => t === 'fut', past: t => t === 'past', hab: t => t !== 'past', any: () => true };
function arCheck(words) {
  const T = words, L = T.length;
  for (let i = 0; i < L; i++) if (T[i]?.wrong) return { ok: false, at: i, msg: T[i].wrong };
  let far = -1, farMsg = '';
  const fail = (i, msg) => { if (i > far || (i === far && (!farMsg || farMsg === 'end'))) { far = i; farMsg = msg; } return []; };
  const E = (at, msg) => ({ at, msg });
  const isN = i => T[i]?.k === 'noun', isQ = !!T[0]?.hal || !!T[0]?.qw;

  // ---- noun phrases ----
  // ctx: cs, pre ('ب' | 'ل' | 'att' any attached | null), wa, pron, dem, noAdj
  function np(i, ctx) {
    const out = [], c = T[i];
    if (!c) return fail(i, 'end');
    if (c.k === 'pron' && !c.qw && ctx.pron && !ctx.pre && !ctx.wa) out.push({ i: i + 1, node: { pron: c, pers: c.pers, at: i }, errs: [] });
    if (c.k === 'det' && c.dem && ctx.dem && !ctx.pre && !ctx.wa && isN(i + 1)) {
      for (const r of np(i + 1, { ...ctx, dem: false, pron: false })) {
        if (r.node.pron || r.node.def !== 'al') continue;
        const d = c.dem, n = r.node, errs = [...r.errs];
        const want = n.num === 'p' ? (n.hum ? 'هؤلاء' : 'هذه') : n.g === 'm' ? 'هذا' : 'هذه';
        if (d[0] !== want) errs.push(E(i, n.num === 'p' && !n.hum ? `Plurals of things and animals take the “she” word: “هذه ${n.head.c.w}”.` : `“${n.head.c.w}” goes with “${want}”.`));
        out.push({ i: r.i, node: { ...n, dem: c, at: i }, errs });
      }
    }
    if (c.k !== 'noun' || !c.r) return out.length ? out : fail(i, ctx.cs === 'gen' ? `After a word like في, إلى or من comes a noun.` : `“${c.w}” can’t go here.`);
    const n = c.e;
    const fit = c.r.filter(r => (ctx.pre === 'att' ? !!r.pre : (r.pre || null) === (ctx.pre || null)) && !!r.wa === !!ctx.wa);
    if (!fit.length) return out.length ? out : fail(i, c.r.some(r => r.wa) ? `“${c.w}” starts with و (and): it adds a second thing.` : c.r.some(r => r.pre) ? `“${c.w}” already has ${c.r.find(r => r.pre).pre} joined to it, so it can’t go here.` : `“${c.w}” can’t go here.`);
    const base = { head: { c, n, at: i }, g: n[2], hum: arHum(n), cat: n[3], at: i };
    // the first noun of “X of Y”: كتاب الولد (a first noun with ال is a mistake, explained)
    if (!ctx.noAdj && isN(i + 1)) for (const r of fit.filter(r => r.def === 'cons' || r.def === 'al')) {
      for (const d of np(i + 1, { cs: 'gen', pre: null, wa: false, pron: false, dem: false, noAdj: true })) {
        const errs = [...d.errs];
        if (r.def === 'al') { if (d.node.def !== 'al' && d.node.def !== 'poss') continue; errs.push(E(i, `In “the ${d.node.head.n[4]}’s ${n[4]}” (or “the ${n[4]} of the ${d.node.head.n[4]}”), only the second noun has ال: “${arNF(n, { ...r, def: 'cons' })} ${d.node.head.c.w}”.`)); }
        const node = { ...base, num: r.num, def: d.node.def === 'none' ? 'none' : 'cons', of: d.node, pre: r.pre, wa: r.wa, cs: ctx.cs };
        out.push(...adjs(d.i, node, ctx, errs));
      }
    }
    // one noun: pick the reading in the right case; if there is none, say what the ending should be
    const one = fit.filter(r => r.def !== 'cons');
    const good = one.filter(r => r.cs === ctx.cs), use = good.length ? good : one;
    for (const def of ['none', 'al', 'poss']) {
      const rs = use.filter(r => r.def === def); if (!rs.length) continue;
      const r = rs[0], errs = [];
      if (!good.length) {
        const right = arNF(n, { ...r, cs: ctx.cs });
        if (right && right !== c.w) errs.push(E(i, ctx.cs === 'acc' && /ا$/.test(right) && !/ا$/.test(c.w) ? `“${c.w}” is the thing you act on and has no ال, so it ends in ا: “${right}”.`
          : r.num === 'p' && /(ين|ون)$/.test(right) ? (ctx.cs === 'nom' ? `Here “${c.w}” is the one doing it or being described: -ون, “${right}”.` : `After a verb or a little word like في, the -ون ending becomes -ين: “${right}”.`)
          : `No ا here: “${right}” (${ctx.cs === 'gen' ? 'it comes after a little word like في or من' : 'it isn’t the thing you act on'}).`));
      }
      const node = { ...base, num: r.num, def, poss: def === 'poss' ? rs.map(x => x.poss) : null, pre: r.pre, wa: r.wa, cs: ctx.cs };
      out.push(...(ctx.noAdj ? [{ i: i + 1, node: { ...node, adjs: [] }, errs }] : adjs(i + 1, node, ctx, errs)));
    }
    return out;
  }
  // describing words after a noun phrase (0, 1 or 2, then جدا)
  function adjs(i, node, ctx, errs0) {
    const out = [{ i, node: { ...node, adjs: [] }, errs: errs0 }];
    let cur = out[0];
    for (let k = 0; k < 2; k++) {
      const c = T[cur.i]; if (!c || c.k !== 'adj') break;
      const a = c.e, def = node.def !== 'none', errs = [...cur.errs];
      const agrs = [arAgr(node)]; if (node.of && !node.of.pron) agrs.push(arAgr(node.of));
      const ok = c.r.filter(r => r.def === def && r.cs === ctx.cs && agrs.some(g => g.g === r.g && g.num === r.num));
      if (!ok.length) {
        const agr = agrs.find(g => c.r.some(r => r.g === g.g && r.num === g.num)) || agrs[0];
        const sameAgr = c.r.filter(r => r.g === agr.g && r.num === agr.num);
        if (!sameAgr.length) errs.push(E(cur.i, arAgrMsg(node, a, agr, def, ctx.cs)));
        else if (!sameAgr.some(r => r.def === def)) errs.push(E(cur.i, def ? `“${node.head.c.w}” means “the …”${node.def === 'poss' ? ' (the ending -ي, -ك… makes it “my, your…”)' : node.def === 'cons' ? ' (the noun after it has ال)' : ''}, so the describing word takes ال too: “${arAdjRight(a, agr, true, ctx.cs)}”.`
          : `“${node.head.c.w}” has no ال, so the describing word has none either: “${arAdjRight(a, agr, false, ctx.cs)}”.`));
        else errs.push(E(cur.i, ctx.cs === 'acc' && !def && /ا$/.test(arAdjRight(a, agr, false, 'acc')) ? `The describing word matches its noun, so it ends in ا too: “${arAdjRight(a, agr, false, 'acc')}”.` : `Here it is “${arAdjRight(a, agr, def, ctx.cs)}”.`));
      }
      const cat = node.of && !node.of.pron && !a[5].includes(AR_KIND[node.cat]) && a[5].includes(AR_KIND[node.of.cat]) ? node.of.cat : node.cat;
      if (!a[5].includes(AR_KIND[cat])) errs.push(E(cur.i, `“${a[0]}” (${a[4]}) doesn’t fit “${node.head.n[4]}”.`));
      let ni = cur.i + 1, very = false;
      if (T[ni]?.very) { very = true; ni++; }
      cur = { i: ni, node: { ...node, adjs: [...cur.node.adjs, { c, a, very }] }, errs };
      out.push(cur);
      if (very) break;
    }
    return out;
  }
  // a little word + noun: في البيت, مع صديقي; or a noun with ب / ل joined: بالسيارة, للمعلمة
  function pp(i) {
    const c = T[i]; if (!c) return fail(i, 'end');
    const out = [];
    if (c.k === 'prep' && c.p) for (const r of np(i + 1, { cs: 'gen', pre: null, wa: false, pron: false, dem: true })) out.push({ i: r.i, node: { p: c.p, np: r.node, at: i }, errs: r.errs });
    if (c.k === 'noun' && c.r?.some(r => r.pre)) for (const r of np(i, { cs: 'gen', pre: 'att', wa: false, pron: false, dem: false })) out.push({ i: r.i, node: { p: r.node.pre, np: r.node, at: i }, errs: r.errs });
    return out;
  }
  const ppPlace = (x, on) => on ? AR_ON.test(x.np.head?.n[0] || '') : x.np.cat === 'place' || /^(حقيبة|سيارة)$/.test(x.np.head?.n[0] || '');
  const bare = w => w.replace(/^(لل|بال|ب|ل)/, m => m === 'لل' || m === 'بال' ? 'ال' : '');

  // ---- “is”: الولد طويل, أنا طالبة, القطة في البيت, هذا كتاب ----
  function predicate(i, subj, neg) {
    const out = [], c = T[i]; if (!c) return fail(i, 'end');
    const cs = neg ? 'acc' : 'nom';
    const agrs = subj.pron ? subj.pers.map(p => ({ g: arPerG(p), num: arPerN(p) })) : subj.demOnly ? [{ g: subj.demOnly.dem[1] || null, num: subj.demOnly.dem[2] }] : [arAgr(subj)];
    const sw = subj.pron ? subj.pron.w : subj.demOnly ? subj.demOnly.w : subj.head?.c.w;
    if (c.k === 'adj' && !subj.demOnly) {
      const a = c.e, errs = [];
      const ok = c.r.filter(r => !r.def && r.cs === cs && agrs.some(g => (!g.g || g.g === r.g) && g.num === r.num));
      if (!ok.length) {
        const agr = agrs.find(g => c.r.some(r => (!g.g || g.g === r.g) && g.num === r.num));
        const g0 = { g: agr?.g || agrs[0].g || 'm', num: (agr || agrs[0]).num };
        if (!agr) errs.push(E(i, subj.pron ? `With “${sw}” the describing word is “${arAdjRight(a, g0, false, cs)}”.` : arAgrMsg(subj, a, g0, false, cs)));
        else if (c.r.every(r => r.def)) errs.push(E(i, `To say what “${sw}” is like, the describing word has no ال: “${arAdjRight(a, g0, false, cs)}”. (With ال it is only “the ${a[4]} ${subj.head?.n[4] || '…'}”.)`));
        else errs.push(E(i, neg ? `After ليس the describing word ends in ا: “${arAdjRight(a, g0, false, 'acc')}”.` : `No ا here (that is for after ليس): “${arAdjRight(a, g0, false, 'nom')}”.`));
      }
      const cat = subj.pron ? 'person' : subj.cat;
      if (!a[5].includes(AR_KIND[cat] || 'p')) errs.push(E(i, subj.pron ? `“${a[0]}” (${a[4]}) is for things, not people.` : `“${a[0]}” (${a[4]}) doesn’t fit “${subj.head?.n[4]}”.`));
      let ni = i + 1, very = false; if (T[ni]?.very) { very = true; ni++; }
      out.push({ i: ni, node: { kind: 'adj', a, c, very }, errs });
    }
    if (c.k === 'noun' && !c.r.some(r => r.pre)) {
      for (const r of np(i, { cs, pre: null, wa: false, pron: false, dem: false })) {
        const n = r.node, errs = [...r.errs];
        if (n.of || n.def === 'poss') continue;
        if (n.def !== 'none') { if (!subj.pron || !n.hum) continue; errs.push(E(i, `To say what someone is, no ال: “${subj.pron.w} ${arNF(n.head.n, { num: n.num, cs })}”.`)); }
        if (subj.demOnly) {
          const d = subj.demOnly.dem, want = n.num === 'p' ? (n.hum ? 'هؤلاء' : 'هذه') : n.g === 'm' ? 'هذا' : 'هذه';
          if (d[0] !== want) errs.push(E(subj.demOnly.at, n.num === 'p' && !n.hum ? `Plurals of things and animals take the “she” word: “هذه ${n.head.c.w}”.` : `“${n.head.c.w}” goes with “${want}”.`));
        } else {
          if (!n.hum) continue;
          const pers = subj.pron ? subj.pers : [arNpPer(subj)];
          if (!pers.some(p => (!arPerG(p) || arPerG(p) === n.g) && arPerN(p) === n.num)) {
            const p = pers[0], want = AR_NOUN.find(x => x[3] === 'person' && x[4] === n.head.n[4] && (!arPerG(p) || x[2] === arPerG(p))) || n.head.n;
            errs.push(E(i, `With “${sw}”: “${arNF(want, { num: arPerN(p), cs }) || n.head.c.w}”.`));
          }
        }
        out.push({ i: r.i, node: { kind: 'noun', np: n }, errs });
      }
    }
    if (!subj.demOnly) for (const r of pp(i)) {
      const x = r.node, errs = [...r.errs];
      const ok = x.p === 'في' ? ppPlace(x) : x.p === 'على' ? ppPlace(x, true) : x.p === 'مع' ? x.np.cat === 'person' || x.np.cat === 'animal'
        : x.p === 'ل' ? x.np.cat === 'person' && !subj.pron && /thing|read/.test(subj.cat) : false;
      if (!ok) errs.push(E(x.at, (x.p === 'إلى' || x.p === 'من') && x.np.cat === 'place' ? `To say where something is, use في (in): “في ${x.np.head.c.w}”.` : `“${T[x.at].w}” doesn’t fit here.`));
      out.push({ i: r.i, node: { kind: 'pp', pp: x }, errs });
    }
    return out.length ? out : fail(i, `“${c.w}” can’t go here.`);
  }
  function nominal(i) {
    const out = [];
    let lead = null, j0 = i; if (T[i]?.laysa) { lead = T[i]; j0 = i + 1; }
    const subs = np(j0, { cs: 'nom', pre: null, wa: false, pron: true, dem: true });
    if (T[j0]?.k === 'det' && T[j0].dem) subs.push({ i: j0 + 1, node: { demOnly: T[j0], at: j0 }, errs: [] });
    if (lead) subs.push({ i: j0, node: { pron: lead, pers: lead.pers, at: i, dropped: true }, errs: [] });   // لست طالبا: ليس already says who
    for (const s of subs) {
      let j = s.i, neg = lead;
      if (!neg && T[j]?.laysa) { neg = T[j]; j++; }
      if (lead && s.node.pron && !s.node.dropped) continue;
      for (const p of predicate(j, s.node, !!neg)) {
        const errs = [...s.errs, ...p.errs], S0 = s.node;
        if (S0.head && S0.def === 'none' && !S0.dem) errs.push(E(S0.at, p.node.kind === 'pp' ? `With a thing that has no ال (“${S0.head.c.w}” = “${arAn(S0.head.n[4])}”), start with the place: “${T.slice(p.node.pp.at, p.i).map(w => w.w).join(' ')} ${S0.head.c.w}”.`
          : `To say “the ${S0.head.n[4]} is …”, the noun needs ال: “${arNF(S0.head.n, { num: S0.num, def: 'al', cs: 'nom' })}”.`));
        let per = S0.pron ? S0.pers : S0.demOnly ? [S0.demOnly.dem[2] === 'p' ? '3mp' : S0.demOnly.dem[1] === 'f' ? '3fs' : '3ms'] : [arNpPer(S0)];
        if (neg) {
          const ok = per.filter(p => neg.pers.includes(p));
          if (!ok.length) errs.push(E(neg === lead ? i : s.i, `ليس changes with who it is about: “${AR_LAYSA[per[0]]}”.`)); else per = ok;
        }
        out.push({ i: p.i, P: { kind: 'nom', subj: S0, pred: p.node, neg: !!neg, per }, errs });
      }
    }
    return out;
  }
  // ---- there is: في البيت قطة · هناك قطة في البيت ----
  function exist(i) {
    const out = [];
    for (const p of pp(i)) {
      if (!/^(في|على)$/.test(p.node.p)) continue;
      for (const s of np(p.i, { cs: 'nom', pre: null, wa: false, pron: false, dem: false })) {
        const errs = [...p.errs, ...s.errs];
        if (s.node.def !== 'none') errs.push(E(s.node.at, `With ال it is “the ${s.node.head.n[4]}”, so start with it: “${s.node.head.c.w} ${T.slice(p.node.at, p.i).map(w => w.w).join(' ')}”.`));
        if (!ppPlace(p.node, p.node.p === 'على')) errs.push(E(p.node.at, `“${T[p.node.at].w}” doesn’t fit here.`));
        out.push({ i: s.i, P: { kind: 'exist', subj: s.node, pp: p.node }, errs });
      }
    }
    if (T[i]?.hunak) for (const s of np(i + 1, { cs: 'nom', pre: null, wa: false, pron: false, dem: false })) {
      const errs = [...s.errs]; if (s.node.def !== 'none') errs.push(E(s.node.at, `After هناك (there is) comes a thing without ال: “${arNF(s.node.head.n, { num: s.node.num })}”.`));
      out.push({ i: s.i, P: { kind: 'exist', subj: s.node, pp: null }, errs });
      for (const p of pp(s.i)) {
        const e2 = [...errs, ...p.errs]; if (!/^(في|على)$/.test(p.node.p) || !ppPlace(p.node, p.node.p === 'على')) e2.push(E(p.node.at, `“${T[p.node.at].w}” doesn’t fit here.`));
        out.push({ i: p.i, P: { kind: 'exist', subj: s.node, pp: p.node }, errs: e2 });
      }
    }
    return out;
  }
  // ---- have: عندي كتاب · ليس عندي سيارة ----
  function have(i) {
    const out = []; let neg = null, j = i; if (T[j]?.laysa) { neg = T[j]; j++; }
    const h = T[j]; if (!h?.have) return [];
    for (const s of np(j + 1, { cs: 'nom', pre: null, wa: false, pron: false, dem: false })) {
      const errs = [...s.errs];
      if (neg && !['ليس', 'ليست'].includes(neg.w)) errs.push(E(i, `With ${h.w}, “not” is “ليس”: “ليس ${h.w} …”.`));
      if (s.node.head && arHum(s.node.head.n) && !/F/.test(s.node.head.n[6]) && !/^(صديق|صديقة|طفل)$/.test(s.node.head.n[0])) errs.push(E(s.node.at, `For people, “I have” is used for family and friends.`));
      if (s.node.cat === 'place') errs.push(E(s.node.at, `For places, say what you have differently.`));
      out.push({ i: s.i, P: { kind: 'have', subj: s.node, per: h.pers, neg: !!neg }, errs });
    }
    return out;
  }
  // ---- verbs ----
  function verbal(i, qw) {
    const out = [];
    const pres = [{ i, node: null, errs: [] }, ...(qw ? [] : np(i, { cs: 'nom', pre: null, wa: false, pron: true, dem: true }))];
    for (const s of pres) {
      let j = s.i; const part = T[j]?.k === 'part' && (T[j].neg || T[j].fut) ? T[j] : null; if (part) j++;
      const vc = T[j];
      if (!vc || vc.k !== 'verb' || vc.laysa) { if (s.node || part) fail(j, vc ? (part ? `After “${part.w}” comes a verb.` : `“${vc.w}” can’t go here.`) : 'end'); continue; }
      const v = vc.e, posts = [{ i: j + 1, node: null, errs: [] }];
      if (!s.node) posts.push(...np(j + 1, { cs: 'nom', pre: null, wa: false, pron: false, dem: true }));
      for (const sub of posts) {
        const objs = [{ i: sub.i, list: [], errs: [] }];
        if (v.t === 'acc' && qw !== 'ماذا') for (const o of np(sub.i, { cs: 'acc', pre: null, wa: false, pron: false, dem: true })) {
          objs.push({ i: o.i, list: [o.node], errs: o.errs });
          if (T[o.i]?.k === 'noun') for (const o2 of np(o.i, { cs: 'acc', pre: null, wa: true, pron: false, dem: false })) objs.push({ i: o2.i, list: [o.node, o2.node], errs: [...o.errs, ...o2.errs] });
        }
        for (const ob of objs) {
          let pps = [{ i: ob.i, list: [], errs: [] }], last = pps;
          for (let k = 0; k < 3; k++) { const more = []; for (const x of last) for (const p of pp(x.i)) more.push({ i: p.i, list: [...x.list, p.node], errs: [...x.errs, ...p.errs] }); if (!more.length) break; pps = pps.concat(more); last = more; }
          for (const pq of pps) {
            const errs = [...s.errs, ...sub.errs, ...ob.errs, ...pq.errs];
            out.push({ i: pq.i, P: verbCheck({ s: s.node, part, vc, j, sub: sub.node, objs: ob.list, pps: pq.list, qw }, errs), errs });
          }
        }
      }
    }
    return out;
  }
  // the verb's form, who does it, and what goes with it
  function verbCheck(x, errs) {
    const { vc, j, part } = x, v = vc.e;
    const subj = x.s || x.sub, svo = !!x.s;
    const partOk = r => !part ? (r.tense === 'pres' && r.mood === 'ind') || r.tense === 'fut' || r.tense === 'past'
      : part.fut || part.neg === 'لا' ? r.tense === 'pres' && r.mood === 'ind' : part.neg === 'لن' ? r.tense === 'pres' && r.mood === 'sub' : part.neg === 'لم' ? r.tense === 'pres' && r.mood === 'jus' : r.tense === 'past';
    const wantPer = !subj ? null : subj.pron ? subj.pers : [svo ? arNpPer(subj) : arVsoPer(subj)];
    const perOk = r => !wantPer || wantPer.includes(r.per);
    const rs = vc.r, r = rs.find(r => partOk(r) && perOk(r)) || rs.find(partOk) || rs.find(perOk) || rs[0];
    const tense = part?.fut || part?.neg === 'لن' ? 'fut' : part?.neg === 'لم' || part?.neg === 'ما' ? 'past' : r.tense;
    let per = wantPer ? (wantPer.includes(r.per) ? r.per : wantPer[0]) : r.per;
    if (!subj && isQ && /^(1s|3fs)$/.test(per)) { const y = rs.find(x => x.per === '2ms' && x.tense === r.tense && x.mood === r.mood); if (y) per = '2ms'; }   // هل كتبت…؟ = did you write…?
    const right = (tn, md) => arVF(v, tn, md, per);
    if (!partOk(r)) {
      const drop = right('pres', 'sub') !== right('pres', 'ind') && /(وا|ي)$/.test(right('pres', 'sub'));
      errs.push(E(j, !part ? (r.mood !== 'ind' ? `The ending without ن only comes after لن or لم: “${right('pres', 'ind')}”.` : `Here it is “${right('pres', 'ind')}”.`)
        : part.fut ? `سوف already means “will”: “سوف ${right('pres', 'ind')}” (or “${right('fut', 'ind')}”).`
        : part.neg === 'لا' ? (r.tense === 'past' ? `لا goes with the present. For the past: “لم ${right('pres', 'jus')}”.` : r.tense === 'fut' ? `For “will not”, say لن: “لن ${right('pres', 'sub')}”.` : `After لا: “${right('pres', 'ind')}”.`)
        : part.neg === 'لن' ? (r.tense !== 'pres' ? `لن (will not) takes the present form: “لن ${right('pres', 'sub')}”.` : drop ? `After لن the verb drops its ن: “${right('pres', 'sub')}”.` : `After لن: “${right('pres', 'sub')}”.`)
        : part.neg === 'لم' ? (r.tense !== 'pres' ? `لم (did not) takes the present form: “لم ${right('pres', 'jus')}”.` : drop ? `After لم the verb drops its ن: “${right('pres', 'jus')}”.` : `After لم the verb gets shorter: “${right('pres', 'jus')}”.`)
        : `ما (did not) goes with the past: “ما ${right('past')}”.`));
    }
    if (!perOk(r)) {
      const rw = arVF(v, r.tense, r.mood || 'ind', per);
      if (!svo && subj && !subj.pron && (r.per === '3mp' || r.per === '3fp')) errs.push(E(j, `When the verb comes first, it stays singular: “${rw} ${subj.head?.c.w || ''}”.`));
      else if (subj?.pron) errs.push(E(j, `With “${subj.pron.w}” the verb is “${rw}”.`));
      else errs.push(E(j, svo && subj.num === 'p' && !subj.hum ? `Plurals of things and animals take the “she” form: “${rw}”.` : svo && subj.num === 'p' ? `After “${subj.head.c.w}” (more than one) the verb is “${rw}”.` : `“${subj.head.c.w}” is ${subj.g === 'f' ? 'feminine' : 'masculine'}: “${rw}”.`));
    }
    if (subj && subj.head && !subj.dem && svo && subj.def === 'none') errs.push(E(subj.at, `A sentence that starts with a noun needs ال (“${arNF(subj.head.n, { num: subj.num, def: 'al' })}”), or start with the verb: “${vc.w} ${subj.head.c.w}”.`));
    const sCat = subj?.pron ? 'person' : subj?.cat || 'person';
    if (sCat !== 'person' && (v.who === 'p' || sCat !== 'animal')) errs.push(E(subj.at, `A ${subj.head.n[4]} can’t ${v.en[0]}.`));
    for (const o of x.objs) {
      const ok = v.o.includes('*') ? true : v.o.includes('open') ? arOpen(o.head.n) : v.o.includes(o.cat);
      if (!ok) errs.push(E(o.at, `That doesn’t make sense: you can’t ${v.en[0]} ${o.num === 'p' ? o.head.n[5] : arMass(o.head.n) ? o.head.n[4] : arAn(o.head.n[4])}.`));
      if (subj?.head && o.head?.n === subj.head.n) errs.push(E(o.at, `“${o.head.c.w}” twice?`));
    }
    if (v.t === 'acc' && !x.objs.length && !v.opt && x.qw !== 'ماذا') errs.push(E(T.length, `“${vc.w}” needs the thing: ${v.en[0]} what?`));
    const seen = new Set();
    for (const p of x.pps) {
      if (seen.has(p.p)) errs.push(E(p.at, `Only one “${p.p}” here.`)); seen.add(p.p);
      const c = p.np.cat;
      const ok = p.p === 'مع' ? (c === 'person' || c === 'animal') && !(p.np.head && subj?.head && p.np.head.n === subj.head.n)
        : p.p === 'ب' ? v.t === 'to' && p.np.head?.n[0] === 'سيارة' && p.np.def !== 'none' && !p.np.adjs.length
        : p.p === 'إلى' || p.p === 'من' ? v.t === 'to' && c === 'place'
        : p.p === 'في' ? v.t !== 'to' && c === 'place' : p.p === 'على' ? /^(جلس|نام)$/.test(v.p) && AR_ON.test(p.np.head?.n[0] || '') : false;
      if (!ok) errs.push(E(p.at, p.p === 'في' && v.t === 'to' && c === 'place' ? `Going somewhere: إلى (to): “إلى ${p.np.head.c.w}”.`
        : p.p === 'إلى' && v.t !== 'to' && c === 'place' ? `For where it happens, use في (in, at): “في ${p.np.head.c.w}”.`
        : p.p === 'ب' && p.np.head?.n[0] === 'سيارة' && p.np.def === 'none' ? `By car: “بالسيارة”.` : `“${T[p.at].w}” doesn’t fit with “${vc.w}”.`));
    }
    if (x.qw === 'أين' && x.pps.some(p => /^(في|إلى)$/.test(p.p))) errs.push(E(x.pps.find(p => /^(في|إلى)$/.test(p.p)).at, `أين (where) already asks for the place.`));
    if (x.qw === 'أين' && !/^(to|in)$/.test(v.t)) errs.push(E(j, `Ask “where” with a verb like تذهب, تسكن or تعمل.`));
    if (x.qw === 'ماذا' && v.t !== 'acc') errs.push(E(j, `ماذا (what) goes with a verb that acts on something, like تقرأ or تأكل.`));
    if (v.need && !x.pps.some(p => p.p === 'في') && x.qw !== 'أين') errs.push(E(T.length, `Say where: “${vc.w} في …”.`));
    return { kind: 'verb', v, subj, svo, part, r: { ...r, per }, tense, neg: !!part?.neg, objs: x.objs, pps: x.pps, qw: x.qw };
  }
  // ---- the whole sentence ----
  const results = [];
  const q = !!T[0]?.hal, qw = T[0]?.qw || null, i0 = q || qw ? 1 : 0;
  const starts = [{ i: i0, t: null }]; if (T[i0]?.time) starts.push({ i: i0 + 1, t: T[i0] });
  for (const st of starts) {
    const bodies = [];
    if (qw) {
      bodies.push(...verbal(st.i, qw));
      if (qw === 'أين') for (const s of np(st.i, { cs: 'nom', pre: null, wa: false, pron: false, dem: true })) if (s.node.def !== 'none') bodies.push({ i: s.i, P: { kind: 'where', subj: s.node }, errs: s.errs });
    } else bodies.push(...nominal(st.i), ...exist(st.i), ...have(st.i), ...verbal(st.i, null));
    for (const b of bodies) {
      let t = st.t, i = b.i;
      const errs = [...b.errs];
      if (!t && T[i]?.time) { t = T[i]; i++; }
      if (i !== L) { fail(i, i < L ? (T[i].hal ? 'هل goes at the very start of a question.' : T[i].qw ? `${T[i].w} goes at the very start.` : T[i].time && t ? 'One time word is enough.' : `“${T[i].w}” doesn’t fit here.`) : 'end'); continue; }
      const P = { ...b.P, q: q || !!qw, time: t };
      if (t) {
        const tn = P.kind === 'verb' ? P.tense : 'pres', ti = T.indexOf(t);
        if (!AR_TIME_OK[t.time[2]](tn)) errs.push(E(ti, P.kind !== 'verb' ? `“${t.w}” needs a verb in the past or future; this sentence is about now.`
          : t.time[2] === 'past' ? `${t.w} = yesterday: use the past, “${P.neg ? 'لم ' + arVF(P.v, 'pres', 'jus', P.r.per) : arVF(P.v, 'past', null, P.r.per)}”.`
          : t.time[2] === 'fut' ? `${t.w} = tomorrow: “${P.neg ? 'لن ' + arVF(P.v, 'pres', 'sub', P.r.per) : arVF(P.v, 'fut', 'ind', P.r.per)}” (will).`
          : t.time[2] === 'now' ? `${t.w} = now: “${arVF(P.v, 'pres', 'ind', P.r.per)}”.` : `“${t.w}” goes with the present: “${arVF(P.v, 'pres', 'ind', P.r.per)}”.`));
      }
      if (q && P.neg && P.kind !== 'verb') errs.push(E(0, 'Leave out ليس in a هل question.'));
      if (q && P.kind === 'nom' && P.subj.demOnly) errs.push(E(0, 'Ask without هل here.'));
      results.push({ P, errs });
    }
  }
  if (!results.length) {
    for (let k = 0; k + 1 < L; k++) if (T[k].k === 'adj' && T[k + 1].k === 'noun' && !(k > 0 && T[k - 1].k === 'noun')) return { ok: false, at: k, msg: `In Arabic the describing word comes after the noun: “${T[k + 1].w} ${T[k].w}”.` };
    for (let k = 1; k < L; k++) if (T[k].hal) return { ok: false, at: k, msg: 'هل goes at the very start of a question.' };
    if (far >= L || farMsg === 'end') return { ok: false, at: Math.max(0, L - 1), end: true, msg: L ? 'Keep going: this isn’t a whole sentence yet.' : 'Add some words.' };
    return { ok: false, at: Math.max(0, far), msg: farMsg || `“${T[Math.max(0, far)]?.w}” doesn’t fit here.` };
  }
  results.sort((a, b) => a.errs.length - b.errs.length);
  const best = results[0];
  if (best.errs.length) { const e = best.errs.slice().sort((a, b) => a.at - b.at)[0]; return { ok: false, at: Math.min(e.at, L - 1), msg: e.msg, end: e.at >= L }; }
  return { ok: true, P: best.P };
}

/* ---------------- English ---------------- */
const AR_AT = /^(سوق|مكتب|مستشفى|مكتبة|جامعة|مطعم)$/;
function arNpEn(n) {
  if (n.pron) return null;
  if (n.demOnly) return n.demOnly.dem[2] === 'p' ? 'these' : 'this';
  const e = n.head.n, pl = n.num === 'p';
  let word = pl ? e[5] : e[4];
  const adj = n.adjs.map(x => (x.very ? 'very ' : '') + x.a[4]).join(', ');
  if (adj) word = adj + ' ' + word;
  if (n.dem) return (pl ? 'these ' : 'this ') + word;
  if (n.of) {
    const o = arNpEn(n.of);
    if (n.of.cat === 'person' || n.of.cat === 'animal') return o + (/s$/.test(o) && n.of.num === 'p' ? '’ ' : '’s ') + word;
    return (n.def === 'none' ? (pl || arMass(e) ? '' : /^[aeiou]/i.test(word) ? 'an ' : 'a ') : 'the ') + word + ' of ' + o;
  }
  if (n.def === 'poss') return AR_POSS_EN[n.poss[0]] + ' ' + word;
  if (n.def === 'al') return 'the ' + word;
  return pl || arMass(e) ? word : arAn(word);
}
// a little word + noun in English: at home, to school, by car
function arPpEn(p) {
  const n = p.np, h = n.head?.n[0], plain = n.def === 'al' && !n.adjs.length && n.num === 's' && !n.of && !n.dem;
  if (p.p === 'ب') return 'by car';
  if (plain && h === 'بيت') return p.p === 'إلى' ? 'home' : p.p === 'من' ? 'from home' : p.p === 'في' ? 'at home' : 'in the house';
  if (plain && h === 'مدرسة' && p.p !== 'على') return { إلى: 'to school', من: 'from school', في: 'at school' }[p.p] || 'for the school';
  const en = { في: n.head && AR_AT.test(h) ? 'at' : 'in', إلى: 'to', من: 'from', مع: 'with', على: 'on', ل: 'for' }[p.p];
  return en + ' ' + arNpEn(n);
}
const arCapEn = s => s[0].toUpperCase() + s.slice(1);
function arEnglish(P) {
  if (!P) return null;
  const end = P.q ? '?' : '.', tm = P.time && !/^(دائما|أحيانا)$/.test(P.time.w) ? ' ' + P.time.time[1] : '', freq = P.time && /^(دائما|أحيانا)$/.test(P.time.w) ? P.time.time[1] + ' ' : '';
  if (P.kind === 'where') { const s = arNpEn(P.subj); return `Where ${P.subj.num === 'p' ? 'are' : 'is'} ${s}?`; }
  if (P.kind === 'exist') {
    const s = arNpEn(P.subj), pl = P.subj.num === 'p', where = P.pp ? ' ' + arPpEn(P.pp) : '';
    return arCapEn((P.q ? `${pl ? 'are' : 'is'} there ${s}${where}${tm}` : `there ${pl ? 'are' : 'is'} ${s}${where}${tm}`) + end);
  }
  if (P.kind === 'have') {
    const per = P.per[0], who = AR_PER_EN[per], third = /^3.s$/.test(per), s = arNpEn(P.subj);
    return arCapEn((P.q ? `${third ? 'does' : 'do'} ${who} have ${s}` : P.neg ? `${who} ${third ? 'doesn’t' : 'don’t'} have ${s}` : `${who} ${third ? 'has' : 'have'} ${s}`) + tm + end);
  }
  if (P.kind === 'nom') {
    const S0 = P.subj, per = P.per[0], pr0 = P.pred;
    const who = S0.pron ? AR_PER_EN[per] : S0.demOnly ? (pr0.np?.num === 'p' ? 'these' : 'this') : arNpEn(S0), plural = S0.pron ? !/^(1s|3ms|3fs|2ms|2fs)$/.test(per) || /^2/.test(per) : S0.demOnly ? P.pred.np?.num === 'p' : S0.num === 'p';
    const be = who === 'I' ? 'am' : plural || who === 'you' ? 'are' : 'is';
    const pr = P.pred;
    const pred = pr.kind === 'adj' ? (pr.very ? 'very ' : '') + pr.a[4] : pr.kind === 'noun' ? arNpEn(pr.np) : arPpEn(pr.pp);
    return arCapEn((P.q ? `${be} ${who}` : `${who} ${be}`) + (P.neg ? ' not' : '') + ' ' + pred + tm + end);
  }
  // verbs
  const v = P.v, per = P.r.per, subj = P.subj;
  const who = subj && !subj.pron ? arNpEn(subj) : AR_PER_EN[per];
  const third = subj && !subj.pron ? subj.num === 's' : /^3.s$/.test(per);
  const be = who === 'I' ? 'am' : third ? 'is' : 'are', doo = third ? 'does' : 'do';
  const objs = P.objs.map(arNpEn).join(' and '), pps = P.pps.map(arPpEn).join(' ');
  const hab = P.time && P.time.time[2] === 'hab', now = P.time && P.time.time[2] === 'now';
  const rest = [objs, pps].filter(Boolean).join(' ') + tm;
  const tail = rest.trim() ? ' ' + rest.trim() : '';
  let s;
  const nt = x => P.neg ? { will: 'won’t', did: 'didn’t', does: 'doesn’t', do: 'don’t', is: 'isn’t', are: 'aren’t', am: 'am' }[x] : x;
  if (P.tense === 'fut') s = P.q ? `${nt('will')} ${who} ${freq}${v.en[0]}` : `${who} ${P.neg ? 'won’t' : 'will'} ${freq}${v.en[0]}`;
  else if (P.tense === 'past') s = P.q ? `${nt('did')} ${who} ${freq}${v.en[0]}` : P.neg ? `${who} didn’t ${freq}${v.en[0]}` : `${who} ${freq}${v.en[3]}`;
  else {
    const prog = !v.st && (now || (!hab && !P.neg && (!P.q || P.qw)));
    if (prog) s = P.q ? `${nt(be)} ${who}${P.neg && be === 'am' ? ' not' : ''} ${v.en[2]}` : `${who} ${be}${P.neg ? ' not' : ''} ${v.en[2]}`;
    else s = P.q ? `${nt(doo)} ${who} ${freq}${v.en[0]}` : P.neg ? `${who} ${third ? 'doesn’t' : 'don’t'} ${freq}${v.en[0]}` : `${who} ${freq}${third ? v.en[1] : v.en[0]}`;
  }
  if (P.qw) return (P.qw === 'أين' ? 'Where ' : 'What ') + s + tail + '?';
  return arCapEn(s + tail + end);
}

/* ---------------- making a sentence ---------------- */
// where each verb usually happens, and what you cook (the checker accepts any place; these keep the made-up sentences natural)
const AR_VAT = { أكل: 'مطبخ مطعم بيت حديقة', شرب: 'مطبخ مطعم بيت', طبخ: 'مطبخ بيت مطعم', قرأ: 'مكتبة مدرسة بيت غرفة مكتب حديقة', كتب: 'مكتبة مدرسة بيت غرفة مكتب',
  درس: 'مكتبة مدرسة جامعة بيت غرفة', عمل: 'مكتب مستشفى مدرسة مطعم سوق جامعة مكتبة', لعب: 'حديقة بيت غرفة مدرسة', ركض: 'حديقة', سبح: 'بحر', نام: 'بيت غرفة',
  جلس: 'غرفة مطبخ حديقة مكتب مطعم', ضحك: 'بيت مدرسة حديقة', مشى: 'حديقة مدينة سوق', سكن: 'مدينة بيت', شاهد: 'بيت غرفة', غسل: 'مطبخ بيت', انتظر: 'بيت مدرسة مكتب مستشفى', سمع: 'بيت غرفة' };
const AR_VOBJ = { أحب: /^(قطة|كلب|حصان|أرنب|طائر|شاي|قهوة|عصير|كعكة|موسيقى|تفاحة|قصة|فيلم|كتاب|مدرسة|بحر|مدينة|أغنية)$/, طبخ: /^(أرز|لحم|بيضة)$/, غسل: /^(سيارة|كرة|طاولة|كرسي|باب|نافذة)$/, أخذ: /^(قلم|حقيبة|مفتاح|كتاب|مجلة|تفاحة|كعكة|هاتف|ساعة|كرة)$/ };
function arGenerate(pref) {
  const R = a => a[Math.floor(Math.random() * a.length)], coin = p => Math.random() < p;
  const fav = (list, key) => { const f = list.filter(x => pref?.has(key(x))); return f.length && coin(0.6) ? R(f) : R(list); };
  const nounOf = kinds => fav(AR_NOUN.filter(n => kinds.includes('*') || kinds.includes(n[3])), n => n[0]);
  const fits = (a, n) => a[5].includes(AR_KIND[n[3]]);
  const adjFor = (n, num) => { const l = AR_ADJ.filter(a => fits(a, n) && (num !== 'p' || !arHum(n) || a[2])); return l.length ? fav(l, a => a[0]) : null; };
  const agrOf = (n, num) => num === 'p' && !arHum(n) ? { g: 'f', num: 's' } : { g: n[2], num };
  const PRS = ['1s', '2ms', '2fs', '3ms', '3fs', '1p', '2mp', '3mp'];
  const pronFor = per => AR_PRON.find(p => p[1].includes(per));
  for (let tries = 0; tries < 80; tries++) {
    const out = [], extra = [];
    const kind = R(['verb', 'verb', 'verb', 'verb', 'verb', 'nom', 'nom', 'nomN', 'pp', 'exist', 'have', 'where']);
    const q = kind !== 'where' && coin(0.15);
    // a noun phrase: o = { num, def: none | al | poss | cons | dem, cs, adj, pre, alt }
    const np = (n, o) => {
      const num = o.num || 's', cs = o.cs || 'nom';
      let def = o.def || 'al';
      if (def === 'poss' && (num === 'p' || /food|drink/.test(n[3]) || /P/.test(n[6]) || /[اىيء]$/.test(n[0]) || n[3] === 'person' && !/F/.test(n[6]) && !/^(صديق|صديقة|معلم|معلمة)$/.test(n[0]))) def = 'al';
      if (def === 'dem') { const d = num === 'p' ? (arHum(n) ? AR_DEM[2] : AR_DEM[1]) : n[2] === 'm' ? AR_DEM[0] : AR_DEM[1]; out.push(arDem(d)); extra.push(arDem(R(AR_DEM.filter(x => x !== d)))); def = 'al'; }
      const poss = def === 'poss' ? R(PRS) : null;
      let of = null;
      if (def === 'cons') { of = R(AR_NOUN.filter(x => x[3] === 'person' && x !== n && !/S/.test(x[6]))); if (n[3] === 'person' && !/F/.test(n[6]) && !/^(صديق|صديقة)$/.test(n[0])) def = 'al', of = null; if (num === 'p' && /S/.test(n[6])) def = 'al', of = null; }
      const c = arN(n, { num, def, poss, cs, pre: o.pre || null, wa: !!o.wa });
      if (!c) return null;
      out.push(c);
      if (of) out.push(arN(of, { def: coin(0.3) ? 'poss' : 'al', poss: R(PRS), cs: 'gen' }) || arN(of, { def: 'al', cs: 'gen' }));
      // a wrong spelling next to the right one: لالـ for لل, ة before -ي
      if (o.pre === 'ل' && def === 'al') extra.push(chip({ k: 'noun', w: 'لال' + c.w.slice(2), e: n, cat: n[3], r: c.r, gloss: c.gloss, wrong: `ل + ال is written لل: “${c.w}”.` }));
      if (def === 'poss' && /ة$/.test(num === 'p' ? n[1] : n[0])) extra.push(chip({ k: 'noun', w: n[0] + AR_POSS_SUF[poss], e: n, cat: n[3], r: c.r, gloss: c.gloss, wrong: `Before an ending like -ي, ة becomes ت: “${c.w}”.` }));
      if (cs === 'acc' && def === 'none' && /ا$/.test(c.w) && !/ا$/.test(n[0])) extra.push(arN(n, { num, def, cs: 'nom' }));
      else if (def === 'al' && !o.pre) extra.push(arN(n, { num, def: 'none', cs }));
      if (num === 'p' && /S/.test(n[6])) extra.push(arN(n, { num, def, cs: cs === 'nom' ? 'acc' : 'nom' }));
      if (o.adj) {
        const a = adjFor(n, num); if (a) {
          const ag = agrOf(n, num), adDef = def !== 'none';
          out.push(arA(a, { ...ag, def: adDef, cs }));
          const wrongG = arA(a, { g: ag.g === 'm' ? 'f' : 'm', num: ag.num, def: adDef, cs }), wrongD = arA(a, { ...ag, def: !adDef, cs });
          extra.push(coin(0.5) ? wrongG : wrongD);
          if (num === 'p' && !arHum(n) && a[2]) extra.push(arA(a, { g: n[2], num: 'p', def: adDef, cs }));
        }
      }
      return { n, num, def, c };
    };
    const timeW = tn => { if (tn === 'past') return coin(0.45) ? arAdv('أمس') : null; if (tn === 'fut') return coin(0.5) ? arAdv('غدا') : null; return coin(0.35) ? arAdv(R(['الآن', 'كل يوم', 'دائما', 'أحيانا', 'اليوم', 'صباحا', 'مساء'])) : null; };
    const putTime = t => { if (!t) return; if (coin(0.4)) out.unshift(t); else out.push(t); };
    if (kind === 'verb') {
      const qw = !q && coin(0.08) ? R(['أين', 'ماذا']) : null;
      const vs = AR_VERB.filter(v => qw === 'ماذا' ? v.t === 'acc' && v.opt : qw === 'أين' ? v.t !== 'acc' : true);
      const v = fav(vs, v => v.p);
      const tense = R(['pres', 'pres', 'pres', 'past', 'past', 'fut']);
      const neg = !q && !qw && coin(0.2), style = qw ? R(['pron', 'none']) : R(['pron', 'pron', 'svo', 'vso', 'vso', 'none']);
      let per, subjN = null, subjNum = 's';
      if (style === 'pron' || style === 'none') per = R(v.who === 'p' || true ? PRS : PRS);
      else { subjN = nounOf(v.who === 'p' ? ['person'] : ['person', 'animal']); subjNum = subjN[1] && coin(0.3) ? 'p' : 's'; per = style === 'svo' ? arNpPer({ num: subjNum, g: subjN[2], hum: arHum(subjN) }) : arVsoPer({ num: subjNum, g: subjN[2], hum: arHum(subjN) }); }
      const time = qw ? null : timeW(tense);
      if (time && /^(دائما|أحيانا|كل يوم)$/.test(time.w) && tense !== 'pres') continue;
      if (v.st && time && /^(دائما|أحيانا|كل يوم|الآن|صباحا|مساء)$/.test(time.w)) continue;
      if (neg && time && /^(دائما|أحيانا)$/.test(time.w)) continue;
      if (qw) out.push(arQw(qw)); else if (q) out.push(arHal());
      const subjOpts = { num: subjNum, def: R(['al', 'al', 'al', 'poss', 'cons']), adj: coin(0.15), cs: 'nom' };
      if (style === 'pron' && !qw && coin(0.75)) { const p = pronFor(per); out.push(arPron(p)); extra.push(arPron(R(AR_PRON.filter(x => x !== p && x[0] !== 'هن')))); }
      if (style === 'svo') np(subjN, subjOpts);
      // not / will
      let mood = 'ind', vt = tense;
      if (neg) { const w = tense === 'pres' ? 'لا' : tense === 'fut' ? 'لن' : coin(0.85) ? 'لم' : 'ما'; out.push(arNeg(w)); extra.push(arNeg(R(['لا', 'لن', 'لم'].filter(x => x !== w)))); mood = w === 'لن' ? 'sub' : w === 'لم' ? 'jus' : 'ind'; vt = w === 'ما' ? 'past' : 'pres'; }
      else if (tense === 'fut' && coin(0.3)) { out.push(arSawfa()); vt = 'pres'; }
      const vc = arV(v, vt, mood, per); out.push(vc);
      // the wrong forms: another person, another tense, the form with ن after لن / لم, a plural verb before a plural noun
      extra.push(arV(v, vt, mood, R(PRS.filter(x => x !== per && arVF(v, vt, mood, x) !== vc.w))));
      if (neg && mood !== 'ind' && arVF(v, 'pres', 'ind', per) !== vc.w) extra.push(arV(v, 'pres', 'ind', per));
      else extra.push(arV(v, tense === 'past' ? 'pres' : 'past', 'ind', per));
      if (style === 'vso') { np(subjN, subjOpts); if (subjNum === 'p' && arHum(subjN)) extra.push(arV(v, vt, mood, arNpPer({ num: 'p', g: subjN[2], hum: true }))); }
      if (v.t === 'acc' && qw !== 'ماذا' && (!v.opt || coin(0.85))) {
        const kinds = v.o.includes('open') ? null : v.o.includes('*') ? ['person', 'animal', 'food', 'drink', 'read', 'thing'] : v.o;
        const on = AR_VOBJ[v.p] && coin(0.9) ? R(AR_NOUN.filter(n => AR_VOBJ[v.p].test(n[0]))) : kinds ? nounOf(kinds) : R(AR_NOUN.filter(arOpen));
        if (subjN && on === subjN) continue;
        const onum = on[1] && coin(0.2) ? 'p' : 's';
        np(on, { num: onum, def: v.st && /person|place/.test(on[3]) ? R(['al', 'poss']) : R(['none', 'none', 'al', 'al', 'poss', 'dem']), cs: 'acc', adj: coin(0.2) });
        if ((on[3] === 'food' || on[3] === 'drink') && coin(0.2)) { const o2 = nounOf([on[3]]); if (o2 !== on) np(o2, { def: 'none', cs: 'acc', wa: true }); }
      }
      if (v.t === 'to') {
        if (coin(0.15)) { out.push(arPrep('من')); np(nounOf(['place']), { def: 'al', cs: 'gen' }); }
        if (!qw && coin(0.8)) { const pl = nounOf(['place']); if (out.some(c => c.e === pl)) continue; out.push(arPrep('إلى')); np(pl, { def: R(['al', 'al', 'poss']), cs: 'gen' }); extra.push(arPrep('في')); }
        if (coin(0.1)) np(AR_NOUN.find(n => n[0] === 'سيارة'), { def: 'al', cs: 'gen', pre: 'ب' });
      } else if (!qw && (v.need || !v.st && coin(v.t === 'in' ? 0.45 : 0.15))) {
        if (/^(جلس|نام)$/.test(v.p) && coin(0.3)) { out.push(arPrep('على')); np(R(AR_NOUN.filter(n => AR_ON.test(n[0]))), { def: 'al', cs: 'gen' }); }
        else { const at = AR_VAT[v.p], pl = at ? R(AR_NOUN.filter(n => at.split(' ').includes(n[0]))) : nounOf(['place']); if (out.some(c => c.e === pl)) continue; out.push(arPrep('في')); np(pl, { def: R(['al', 'al', 'al', 'poss']), cs: 'gen' }); extra.push(arPrep('إلى')); }
      }
      if (coin(0.1) && !subjN) { out.push(arPrep('مع')); np(nounOf(['person']), { def: R(['al', 'poss']), cs: 'gen' }); }
      putTime(time);
      if (!time && !qw) extra.push(arAdv(tense === 'past' ? 'غدا' : tense === 'fut' ? 'أمس' : 'أمس'));
    } else if (kind === 'nom' || kind === 'pp') {
      const neg = coin(0.2), pron = coin(kind === 'pp' ? 0.3 : 0.4);
      if (q) out.push(arHal());
      let agr, cat, subjN = null, per;
      const lead = neg && !pron && coin(0.3);
      const pushLaysa = () => { out.push(arLaysa(per)); extra.push(arLaysa(R(PRS.filter(x => AR_LAYSA[x] !== AR_LAYSA[per])))); };
      if (lead) per = 'x';
      if (pron) { per = R(PRS); out.push(arPron(pronFor(per))); agr = { g: arPerG(per) || R(['m', 'f']), num: arPerN(per) }; cat = 'person'; }
      else {
        subjN = kind === 'pp' ? R(AR_NOUN.filter(n => /person|animal|thing|read/.test(n[3]) && !/^(باب|نافذة|طاولة|كرسي|سيارة)$/.test(n[0]))) : nounOf(['*']);
        const num = subjN[1] && coin(0.25) ? 'p' : 's';
        per = arNpPer({ num, g: subjN[2], hum: arHum(subjN) });
        if (lead) pushLaysa();
        np(subjN, { num, def: R(['al', 'al', 'al', 'poss', 'dem', 'cons']), cs: 'nom' });
        agr = agrOf(subjN, num); cat = subjN[3];
      }
      if (neg && !lead) pushLaysa();
      const cs = neg ? 'acc' : 'nom';
      if (kind === 'nom') {
        const l = AR_ADJ.filter(a => a[5].includes(AR_KIND[cat]) && (agr.num === 's' || a[2]) && (!pron || a[5].includes('p')));
        if (!l.length) continue;
        const a = fav(l, a => a[0]);
        out.push(arA(a, { ...agr, def: false, cs }));
        extra.push(arA(a, { ...agr, def: true, cs }), arA(a, { g: agr.g === 'm' ? 'f' : 'm', num: agr.num, def: false, cs }) || arA(a, { ...agr, def: false, cs: neg ? 'nom' : 'acc' }));
        if (neg) extra.push(arA(a, { ...agr, def: false, cs: 'nom' }));
        if (coin(0.15)) out.push(arJiddan());
        if (!neg && coin(0.1)) putTime(arAdv('اليوم'));
      } else {
        if (subjN && subjN[3] === 'thing' && coin(0.3)) { out.push(arPrep('على')); np(R(AR_NOUN.filter(n => AR_ON.test(n[0]) && n !== subjN)), { def: 'al', cs: 'gen' }); }
        else if (subjN && /thing|read/.test(subjN[3]) && /^(هدية|رسالة|كتاب)$/.test(subjN[0]) && coin(0.4)) np(nounOf(['person']), { def: R(['al', 'poss']), cs: 'gen', pre: 'ل' });
        else { const pl = R(AR_NOUN.filter(n => n[3] === 'place' && (subjN?.[3] !== 'animal' || /^(بيت|حديقة|غرفة)$/.test(n[0])) && n[0] !== 'بحر')); if (pl === subjN) continue; out.push(arPrep('في')); np(pl, { def: R(['al', 'al', 'poss']), cs: 'gen' }); extra.push(arPrep('إلى')); }
      }
    } else if (kind === 'nomN') {
      if (coin(0.5)) {
        const per = R(PRS), p = pronFor(per), neg = coin(0.2);
        if (q) out.push(arHal());
        out.push(arPron(p));
        const g = arPerG(per) || R(['m', 'f']), num = arPerN(per);
        const n = R(AR_NOUN.filter(x => x[3] === 'person' && x[2] === g && !/F/.test(x[6]) && (num === 's' || x[1])));
        if (!n) continue;
        if (neg) { out.push(arLaysa(per)); extra.push(arLaysa(R(PRS.filter(x => AR_LAYSA[x] !== AR_LAYSA[per])))); }
        np(n, { num, def: 'none', cs: neg ? 'acc' : 'nom', adj: coin(0.2) });
        const other = AR_NOUN.find(x => x[3] === 'person' && x[4] === n[4] && x[2] !== g); if (other) extra.push(arN(other, { num, cs: neg ? 'acc' : 'nom' }));
      } else {
        const n = nounOf(['*']), num = n[1] && coin(0.25) ? 'p' : 's';
        const d = num === 'p' ? (arHum(n) ? AR_DEM[2] : AR_DEM[1]) : n[2] === 'm' ? AR_DEM[0] : AR_DEM[1];
        out.push(arDem(d)); extra.push(arDem(R(AR_DEM.filter(x => x !== d))));
        np(n, { num, def: 'none', cs: 'nom', adj: coin(0.3) });
      }
    } else if (kind === 'exist') {
      const thing = nounOf(['person', 'animal', 'thing', 'read', 'food', 'drink']);
      const num = thing[1] && coin(0.25) ? 'p' : 's';
      if (q) out.push(arHal());
      const placeOn = /thing|read|food/.test(thing[3]) && coin(0.2);
      const where = { person: 'بيت مدرسة مكتب مستشفى مطعم سوق حديقة غرفة مكتبة مدينة جامعة', animal: 'بيت حديقة غرفة', food: 'مطبخ مطعم سوق', drink: 'مطبخ مطعم',
        read: 'غرفة بيت مكتب مكتبة مدرسة', thing: 'غرفة بيت مكتب مطبخ' }[thing[3]];
      const pl = placeOn ? R(AR_NOUN.filter(n => /^(طاولة|مكتب)$/.test(n[0]))) : R(AR_NOUN.filter(n => where.split(' ').includes(n[0])));
      if (/^(باب|نافذة|طاولة|كرسي|سيارة)$/.test(thing[0]) && (placeOn || coin(0.7))) continue;
      if (pl === thing) continue;
      if (coin(0.6)) { out.push(arPrep(placeOn ? 'على' : 'في')); np(pl, { def: 'al', cs: 'gen' }); np(thing, { num, def: 'none', cs: 'nom', adj: coin(0.2) }); extra.push(arN(thing, { num, def: 'al' })); }
      else { out.push(arHunak()); np(thing, { num, def: 'none', cs: 'nom', adj: coin(0.2) }); if (coin(0.7)) { out.push(arPrep(placeOn ? 'على' : 'في')); np(pl, { def: 'al', cs: 'gen' }); } extra.push(arN(thing, { num, def: 'al' })); }
    } else if (kind === 'have') {
      const per = R(PRS), neg = !q && coin(0.2);
      if (q) out.push(arHal());
      if (neg) out.push(arLaysa('3ms'));
      out.push(arInd(per)); extra.push(arInd(R(PRS.filter(x => AR_POSS_SUF[x] !== AR_POSS_SUF[per]))));
      const n = coin(0.2) ? R(AR_NOUN.filter(x => /F/.test(x[6]) || /^(صديق|صديقة)$/.test(x[0]))) : nounOf(['animal', 'thing', 'read']);
      const num = n[1] && coin(0.2) && !/F/.test(n[6]) ? 'p' : 's';
      np(n, { num, def: 'none', cs: 'nom', adj: coin(0.25) });
      extra.push(arN(n, { num, def: 'none', cs: 'acc' }) || arN(n, { num, def: 'al' }));
      if (coin(0.15)) putTime(arAdv('اليوم'));
    } else {
      out.push(arQw('أين'));
      const n = nounOf(['person', 'animal', 'thing', 'read']), num = n[1] && coin(0.3) ? 'p' : 's';
      np(n, { num, def: R(['al', 'al', 'poss']), cs: 'nom' });
    }
    if (out.some(c => !c) || out.length < 2 || out.length > 11) continue;
    const res = arCheck(out); if (!res.ok) continue;
    extra.push(arN(nounOf(['*']), { def: R(['al', 'none']) }), arAdv(R(['اليوم', 'الآن', 'غدا'])));
    const seen = new Set(out.map(w => w.w)), uniq = [];
    for (const x of extra.filter(Boolean).sort(() => Math.random() - 0.5)) if (!seen.has(x.w)) { seen.add(x.w); uniq.push(x); }
    return { words: out, extra: uniq.slice(0, Math.max(4, 14 - out.length)), english: arEnglish(res.P) };
  }
  return null;
}

/* ---------------- register ---------------- */
if (!BLD_TYPES.part) BLD_TYPES.part = ['particle', 'marks what a word does: 은/는, 을/를, 에, 에서…'];
BLD_LANGS.ar = { name: 'Arabic', check: arCheck, gen: arGenerate, voice: 'ar-SA', english: arEnglish, types: ['pron', 'noun', 'verb', 'adj', 'det', 'prep', 'adv', 'part'], text: arJoin };
BLD_ORDER.ar = { rows: [
    ['Saying what something is like', [['noun', 'the thing (with ال)'], ['verb', '(ليس)'], ['adj', 'describing word (no ال)']]],
    ['A noun and its describing word', [['noun', 'noun'], ['adj', 'describing word (ال if the noun has it)']]],
    ['A verb sentence', [['verb', 'verb (singular)'], ['noun', 'who (with ال)'], ['noun', 'the thing (+ا)'], ['prep', '(في / إلى …)']]],
    ['Starting with who', [['noun', 'who'], ['verb', 'verb (agrees fully)'], ['noun', '(the thing)']]],
    ['Not, will', [['part', 'لا / لن / لم / سوف'], ['verb', 'verb']]],
    ['There is', [['prep', 'في / على'], ['noun', 'place'], ['noun', 'a thing (no ال)']]],
    ['I have', [['prep', 'عندي / عندك …'], ['noun', 'a thing'], ['adj', '(describing word)']]],
    ['A question', [['part', 'هل'], ['verb', '…'], ['noun', '…؟']]],
  ], tips: [
    ['noun', '<b>ال</b> = the, joined to its word. Before a sun letter (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) the l is silent: <b>الشاي</b> = ash-shāy, <b>القمر</b> = al-qamar.'],
    ['adj', 'The describing word comes <b>after</b> the noun and matches it: <b>البيت الكبير</b> (the big house), <b>سيارة جديدة</b>. With no ال after a noun with ال it says what it is like: <b>البيت كبير</b> (the house is big).'],
    ['adj', 'Plurals of things and animals use the “she” form: <b>الكتب جديدة</b>, <b>القطط تلعب</b>, <b>هذه الكتب</b>.'],
    ['verb', 'The verb shows who: <b>أكتب، تكتب، تكتبين، يكتب، تكتب، نكتب، تكتبون، يكتبون</b>. When it comes before its noun it stays singular: <b>يلعب الأولاد</b> but <b>الأولاد يلعبون</b>.'],
    ['noun', 'The thing you act on ends in <b>ا</b> when it has no ال and no ة: <b>أقرأ كتابا</b>, <b>أشرب شايا</b> (but <b>أقرأ رسالة</b>, <b>أقرأ الكتاب</b>). After <b>ليس</b> the describing word does the same: <b>ليس طويلا</b>.'],
    ['part', '<b>لا</b> + present (not), <b>لن</b> + present without ن (will not: <b>لن يذهبوا</b>), <b>لم</b> + present without ن (did not: <b>لم يذهبوا</b>), <b>سـ / سوف</b> (will: <b>سأذهب</b>). Questions: <b>هل</b> … <b>؟</b>'],
    ['prep', '<b>و ب ل</b> are joined to the next word: <b>والخبز</b>, <b>بالسيارة</b>, <b>للمعلمة</b> (ل + ال = لل). Two nouns: <b>كتاب الولد</b> (the boy’s book), only the second one has ال. ة becomes ت before -ي: <b>سيارتي</b>.'] ] };

/* ---------------- Your own Arabic words (📚 Add my deck's words) ---------------- */
const AR_BASE = { n: AR_NOUN.length, a: AR_ADJ.length, v: AR_VERB.length };
const arKnown = w => AR_NOUN.slice(0, AR_BASE.n).some(n => n[0] === w || n[1] === w) || AR_VERB.slice(0, AR_BASE.v).some(v => v.p === w) || AR_ADJ.slice(0, AR_BASE.a).some(a => a.slice(0, 4).includes(w))
  || AR_PRON.some(p => p[0] === w) || AR_ADV.some(a => a[0] === w) || AR_DEM.some(d => d[0] === w) || ['في', 'إلى', 'من', 'مع', 'على', 'هل', 'لا', 'لن', 'لم', 'ليس', 'هناك', 'جدا', 'و', 'عند'].includes(w);
const arWordOk = w => /^[ء-ي]+$/.test(w);
function arApplyMine() {
  AR_NOUN.length = AR_BASE.n; AR_ADJ.length = AR_BASE.a; AR_VERB.length = AR_BASE.v;
  for (const m of S.bldWords || []) {
    if (!m || m.lang !== 'ar' || !m.w || !m.en || arKnown(m.w) || !arWordOk(m.w)) continue;
    const g = m.g === 'f' || (!m.g && /ة$/.test(m.w)) ? 'f' : 'm', pl = m.pl && arWordOk(m.pl) ? m.pl : '';
    if (m.k === 'noun') AR_NOUN.push([m.w, pl, g, m.cat || 'thing', m.en, pl ? (m.enPl || bldPlEn(m.en)) : '', (m.cat === 'person' ? 'h' : '') + (pl ? '' : 'M') + (/^[اىيء]$/.test(m.w.slice(-1)) ? 'P' : '')]);
    if (m.k === 'adj') AR_ADJ.push([m.w, /ة$/.test(m.w) ? m.w : m.w + 'ة', '', '', m.en, 'patlf']);
    if (m.k === 'verb' && Array.isArray(m.forms) && m.forms.length === 2 && /^ي/.test(m.forms[0]) && arWordOk(m.forms[0]) && arWordOk(m.forms[1])) {
      const en = m.en, t = m.obj === 'in' ? 'in' : 'acc', o = m.obj === 'trp' ? ['person', 'animal'] : ['thing', 'food', 'drink', 'read', 'watch', 'hear'];
      AR_VERB.push({ p: m.forms[1], s: m.forms[0].slice(1), en: [en, bld3sEn(en), arIngEn(en), arPastEn(en)], t, o, who: m.who === 'a' ? 'a' : 'p', opt: 1, mine: true });
    }
  }
  AR_NREAD.clear(); AR_AREAD.clear(); AR_VREAD.clear();
}
const arIngEn = w => { const [h, ...r] = w.split(' '); const g = /ie$/.test(h) ? h.slice(0, -2) + 'ying' : /[^aeiou]e$/.test(h) && h !== 'be' ? h.slice(0, -1) + 'ing' : /^[^aeiou]*[aeiou][bdgmnpt]$/.test(h) ? h + h.slice(-1) + 'ing' : h + 'ing'; return [g, ...r].join(' '); };
const arPastEn = w => { const [h, ...r] = w.split(' '); const g = /e$/.test(h) ? h + 'd' : /[^aeiou]y$/.test(h) ? h.slice(0, -1) + 'ied' : /^[^aeiou]*[aeiou][bdgmnpt]$/.test(h) ? h + h.slice(-1) + 'ed' : h + 'ed'; return [g, ...r].join(' '); };
if (typeof bldApplyMine === 'function') { const prevArApply = bldApplyMine; bldApplyMine = function () { prevArApply(); arApplyMine(); }; }
BLD_MINE.ar = { name: 'Arabic', forms: 'present (he), past (he): يكتب, كتب', nForms: 2, m: 'masculine (هذا)', f: 'feminine (هذه)',
  conj: w => [/^[اأإآ]/.test(w) ? '' : 'ي' + w, w].filter(Boolean), pl: w => /ة$/.test(w) ? w.slice(0, -1) + 'ات' : '',
  adj: w => [w, /ة$/.test(w) ? w : w + 'ة'], known: w => arKnown(arStrip(w).replace(/^ال/, '')), gender: w => /ة$/.test(w) ? 'f' : 'm', isVerb: w => arWordOk(w) && !/ة$/.test(w) && !/^ال/.test(w), refl: () => false, minLen: 2,
  guess: (w, en) => /^(hello|hi|thanks?|thank you|bye|goodbye|sorry|excuse|please|welcome|yes|no|not|how|what|who|where|why|when|which|and|but|or|of|in|on|at|today|tomorrow|yesterday|now|always|never|here|there)( |$)/i.test(en) ? '' : 'noun',
  parse: s => { const raw = arStrip(String(s || '').replace(/[（(][^）)]*[）)]/g, '')).replace(/[،؟؛!?.]/g, '').replace(/\s+/g, ' ').trim(); const art = /^ال/.test(raw) && raw.length > 3; const w = art ? raw.slice(2) : raw; return arWordOk(w) ? { w, art } : null; },
  intro: 'verbs are given as “he did” (كتب). The present (يكتب) is filled in from it for regular verbs: check it, since many verbs change their middle or last letter (قال → يقول).' };
