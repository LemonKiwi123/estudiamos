'use strict';
/* ================= Sentence Builder: Hebrew (he) =================
   Everyday sentences in the present and the past, written the everyday way (no vowel points). What the checker teaches:
   • ה (the) is written on the front of the word: הספר. A describing word after it takes ה too: הספר הגדול (the big book).
     Without ה on the describing word it is a whole sentence: הספר גדול (the book is big)
   • describing words and verbs match the noun: masculine / feminine, one / more (גדול, גדולה, גדולים, גדולות)
   • the present has four forms (אוכל, אוכלת, אוכלים, אוכלות) and always needs who does it; the past has one form per person
     (אכלתי, אכלת, אכל, אכלה…), and with אני, אתה, את, אנחנו, אתם, אתן the pronoun can be left out (אכלתי = I ate)
   • את goes before a thing with ה (or a name like אבא) that you act on: אני קורא את הספר, but: אני קורא ספר
   • ב (in, at), ל (to) and מ (from) are written on the front of the next word: בבית, לפארק, מהים.
     ב and ל swallow the ה (בפארק = in the park), מ keeps it (מהפארק)
   • there is no “am / is / are”: הוא בבית (he is at home), הספר חדש. In the past: הייתי, היה, הייתה, היו…
   • יש / אין: there is / there isn’t; with לי, לך, לו…: יש לי כלב (I have a dog). In the past היה / הייתה / היו match the thing
   • who does it comes before the verb; after a time or a place at the start, a noun can come after a past verb:
     אתמול הלך הילד לפארק. לא goes right before the verb (or before what something is)
   • שני / שתי (2) and שלושה / שלוש (3) go before the noun: masculine שלושה ילדים, feminine שלוש ילדות.
     אחד / אחת and הזה / הזאת / האלה go after it: ילד אחד, הספר הזה
   Every chip is a whole written word, prefixes included. The line runs right to left (rtl.js). Loaded after builder.js. */

/* ---------------- words ---------------- */
// [word, person, gender (x = either), number, English]
const HE_PRON = [['אני', 1, 'x', 's', 'I'], ['אתה', 2, 'm', 's', 'you'], ['את', 2, 'f', 's', 'you'], ['הוא', 3, 'm', 's', 'he'], ['היא', 3, 'f', 's', 'she'],
  ['אנחנו', 1, 'x', 'p', 'we'], ['אתם', 2, 'm', 'p', 'you'], ['אתן', 2, 'f', 'p', 'you'], ['הם', 3, 'm', 'p', 'they'], ['הן', 3, 'f', 'p', 'they']];
// ל + pronoun: to me… and “I have” with יש. [word, person, gender, number, English object, English subject]
const HE_LPRON = [['לי', 1, 'x', 's', 'me', 'I'], ['לך', 2, 'x', 's', 'you', 'you'], ['לו', 3, 'm', 's', 'him', 'he'], ['לה', 3, 'f', 's', 'her', 'she'],
  ['לנו', 1, 'x', 'p', 'us', 'we'], ['לכם', 2, 'm', 'p', 'you', 'you'], ['לכן', 2, 'f', 'p', 'you', 'you'], ['להם', 3, 'm', 'p', 'them', 'they'], ['להן', 3, 'f', 'p', 'them', 'they']];
// של + pronoun, after the noun: הספר שלי = my book. [word, English, English “mine”]
const HE_SHEL = [['שלי', 'my', 'mine'], ['שלך', 'your', 'yours'], ['שלו', 'his', 'his'], ['שלה', 'her', 'hers'], ['שלנו', 'our', 'ours'],
  ['שלכם', 'your', 'yours'], ['שלכן', 'your', 'yours'], ['שלהם', 'their', 'theirs'], ['שלהן', 'their', 'theirs']];
/* nouns: [one, more (null: no plural here), gender, kind, English, English plural, flags]
   kinds: person animal food drink thing read song place lang. flags: N = a name-like word that is already definite (אבא),
   M = mass (no “a”), O = you can open it, A = “at” the place in English (at the office), H = home (בבית = at home) */
const HE_NOUN = [
  ['ילד', 'ילדים', 'm', 'person', 'boy', 'children'], ['ילדה', 'ילדות', 'f', 'person', 'girl', 'girls'],
  ['תלמיד', 'תלמידים', 'm', 'person', 'student', 'students'], ['תלמידה', 'תלמידות', 'f', 'person', 'student', 'students'],
  ['חבר', 'חברים', 'm', 'person', 'friend', 'friends'], ['חברה', 'חברות', 'f', 'person', 'friend', 'friends'],
  ['איש', 'אנשים', 'm', 'person', 'man', 'people'], ['אישה', 'נשים', 'f', 'person', 'woman', 'women'],
  ['אבא', null, 'm', 'person', 'Dad', null, 'N'], ['אמא', null, 'f', 'person', 'Mom', null, 'N'],
  ['כלב', 'כלבים', 'm', 'animal', 'dog', 'dogs'], ['חתול', 'חתולים', 'm', 'animal', 'cat', 'cats'], ['ציפור', 'ציפורים', 'f', 'animal', 'bird', 'birds'], ['סוס', 'סוסים', 'm', 'animal', 'horse', 'horses'],
  ['ספר', 'ספרים', 'm', 'read', 'book', 'books', 'O'], ['עיתון', 'עיתונים', 'm', 'read', 'newspaper', 'newspapers'], ['מכתב', 'מכתבים', 'm', 'read', 'letter', 'letters', 'O'],
  ['תפוח', 'תפוחים', 'm', 'food', 'apple', 'apples'], ['עוגה', 'עוגות', 'f', 'food', 'cake', 'cakes'], ['פיצה', 'פיצות', 'f', 'food', 'pizza', 'pizzas', 'M'],
  ['לחם', null, 'm', 'food', 'bread', null, 'M'], ['גבינה', null, 'f', 'food', 'cheese', null, 'M'],
  ['חלב', null, 'm', 'drink', 'milk', null, 'M'], ['קפה', null, 'm', 'drink', 'coffee', null, 'M'], ['תה', null, 'm', 'drink', 'tea', null, 'M'], ['מיץ', null, 'm', 'drink', 'juice', null, 'M'],
  ['שולחן', 'שולחנות', 'm', 'thing', 'table', 'tables'], ['כיסא', 'כיסאות', 'm', 'thing', 'chair', 'chairs'], ['חלון', 'חלונות', 'm', 'thing', 'window', 'windows', 'O'],
  ['דלת', 'דלתות', 'f', 'thing', 'door', 'doors', 'O'], ['מכונית', 'מכוניות', 'f', 'thing', 'car', 'cars'], ['כדור', 'כדורים', 'm', 'thing', 'ball', 'balls'],
  ['שיר', 'שירים', 'm', 'song', 'song', 'songs'], ['סרט', 'סרטים', 'm', 'film', 'movie', 'movies'],
  ['בית', 'בתים', 'm', 'place', 'house', 'houses', 'H'], ['פארק', 'פארקים', 'm', 'place', 'park', 'parks'], ['ים', null, 'm', 'place', 'sea'], ['עיר', 'ערים', 'f', 'place', 'city', 'cities'],
  ['חדר', 'חדרים', 'm', 'place', 'room', 'rooms'], ['גן', 'גנים', 'm', 'place', 'garden', 'gardens'], ['מטבח', 'מטבחים', 'm', 'place', 'kitchen', 'kitchens'],
  ['משרד', 'משרדים', 'm', 'place', 'office', 'offices', 'A'], ['חנות', 'חנויות', 'f', 'place', 'shop', 'shops', 'AO'], ['ספרייה', 'ספריות', 'f', 'place', 'library', 'libraries', 'A'],
  ['מסעדה', 'מסעדות', 'f', 'place', 'restaurant', 'restaurants', 'A'], ['שוק', 'שווקים', 'm', 'place', 'market', 'markets', 'A'],
  ['עברית', null, 'f', 'lang', 'Hebrew', null, 'M'], ['אנגלית', null, 'f', 'lang', 'English', null, 'M'],
];
// the masculine / feminine pairs of people words: היא תלמידה, not היא תלמיד
const HE_PAIR = { ילד: 'ילדה', ילדה: 'ילד', תלמיד: 'תלמידה', תלמידה: 'תלמיד', חבר: 'חברה', חברה: 'חבר', איש: 'אישה', אישה: 'איש', ילדים: 'ילדות', ילדות: 'ילדים', תלמידים: 'תלמידות', תלמידות: 'תלמידים', חברים: 'חברות', חברות: 'חברים' };
/* describing words: [masculine, feminine, masculine plural, feminine plural, English, kinds it describes]
   kind letters: p person, a animal, f food, d drink, t thing, r read, s song, v movie, l place */
const HE_ADJ = [
  ['גדול', 'גדולה', 'גדולים', 'גדולות', 'big', 'patrl'], ['קטן', 'קטנה', 'קטנים', 'קטנות', 'small', 'patrl'], ['חדש', 'חדשה', 'חדשים', 'חדשות', 'new', 'ptrsvl'],
  ['יפה', 'יפה', 'יפים', 'יפות', 'beautiful', 'patsl'], ['טוב', 'טובה', 'טובים', 'טובות', 'good', 'pafdrsvl'], ['חם', 'חמה', 'חמים', 'חמות', 'hot', 'fdl'],
  ['קר', 'קרה', 'קרים', 'קרות', 'cold', 'fdl'], ['עייף', 'עייפה', 'עייפים', 'עייפות', 'tired', 'pa'], ['שמח', 'שמחה', 'שמחים', 'שמחות', 'happy', 'pa'],
  ['רעב', 'רעבה', 'רעבים', 'רעבות', 'hungry', 'pa'], ['עסוק', 'עסוקה', 'עסוקים', 'עסוקות', 'busy', 'p'], ['חכם', 'חכמה', 'חכמים', 'חכמות', 'smart', 'pa'],
  ['נחמד', 'נחמדה', 'נחמדים', 'נחמדות', 'nice', 'pal'], ['טעים', 'טעימה', 'טעימים', 'טעימות', 'tasty', 'fd'], ['מעניין', 'מעניינת', 'מעניינים', 'מעניינות', 'interesting', 'prv'],
  ['אדום', 'אדומה', 'אדומים', 'אדומות', 'red', 'ft'], ['כחול', 'כחולה', 'כחולים', 'כחולות', 'blue', 't'], ['לבן', 'לבנה', 'לבנים', 'לבנות', 'white', 'ta'],
  ['שחור', 'שחורה', 'שחורים', 'שחורות', 'black', 'ta'], ['גבוה', 'גבוהה', 'גבוהים', 'גבוהות', 'tall', 'p'], ['יקר', 'יקרה', 'יקרים', 'יקרות', 'expensive', 'tfr'],
  ['זול', 'זולה', 'זולים', 'זולות', 'cheap', 'tfr'], ['נקי', 'נקייה', 'נקיים', 'נקיות', 'clean', 'tl'], ['מלוכלך', 'מלוכלכת', 'מלוכלכים', 'מלוכלכות', 'dirty', 'tla'],
];
const HE_KIND_OF = { p: 'person', a: 'animal', f: 'food', d: 'drink', t: 'thing', r: 'read', s: 'song', v: 'film', l: 'place', g: 'lang' };
/* verbs: present (he, she, they m, they f) and past (I, you m, you f, he, she, we, you m pl, you f pl, they)
   en: base | he-form | past | -ing. obj: kinds of thing it takes ('' = none). b / l / m: extra kinds after ב (in, with),
   ל (to, for) and מ (from); place after ב is fine for every verb unless noB. home: הביתה (home) fits. man: הרבה / מהר fit.
   who: p = people, a = people and animals. lEn: what ל means in English for this verb (to / for). */
const HE_VERB = [
  { inf: 'לאכול', pres: 'אוכל אוכלת אוכלים אוכלות', past: 'אכלתי אכלת אכלת אכל אכלה אכלנו אכלתם אכלתן אכלו', en: 'eat|eats|ate|eating', obj: 'f', who: 'a', man: 1, at: 'מסעדה מטבח בית גן פארק' },
  { inf: 'לשתות', pres: 'שותה שותה שותים שותות', past: 'שתיתי שתית שתית שתה שתתה שתינו שתיתם שתיתן שתו', en: 'drink|drinks|drank|drinking', obj: 'd', who: 'a', man: 1, at: 'מסעדה מטבח בית גן' },
  { inf: 'לקרוא', pres: 'קורא קוראת קוראים קוראות', past: 'קראתי קראת קראת קרא קראה קראנו קראתם קראתן קראו', en: 'read|reads|read|reading', obj: 'r', who: 'p', b: 'g', man: 1, at: 'ספרייה חדר בית גן פארק משרד' },
  { inf: 'לכתוב', pres: 'כותב כותבת כותבים כותבות', past: 'כתבתי כתבת כתבת כתב כתבה כתבנו כתבתם כתבתן כתבו', en: 'write|writes|wrote|writing', obj: 'rs', who: 'p', b: 'g', l: 'p', lEn: 'to', man: 1, at: 'חדר בית משרד ספרייה' },
  { inf: 'לראות', pres: 'רואה רואה רואים רואות', past: 'ראיתי ראית ראית ראה ראתה ראינו ראיתם ראיתן ראו', en: 'see|sees|saw|seeing', obj: 'patrvl', who: 'a', at: 'פארק גן עיר ים' },
  { inf: 'לאהוב', pres: 'אוהב אוהבת אוהבים אוהבות', past: 'אהבתי אהבת אהבת אהב אהבה אהבנו אהבתם אהבתן אהבו', en: 'love|loves|loved|loving', obj: 'pafdrsvlg', who: 'a', at: '' },
  { inf: 'לקנות', pres: 'קונה קונה קונים קונות', past: 'קניתי קנית קנית קנה קנתה קנינו קניתם קניתן קנו', en: 'buy|buys|bought|buying', obj: 'fdtr', who: 'p', l: 'p', lEn: 'for', at: 'חנות שוק עיר' },
  { inf: 'לבשל', pres: 'מבשל מבשלת מבשלים מבשלות', past: 'בישלתי בישלת בישלת בישל בישלה בישלנו בישלתם בישלתן בישלו', en: 'cook|cooks|cooked|cooking', obj: 'f', who: 'p', l: 'p', lEn: 'for', at: 'מטבח בית מסעדה' },
  { inf: 'לשמוע', pres: 'שומע שומעת שומעים שומעות', past: 'שמעתי שמעת שמעת שמע שמעה שמענו שמעתם שמעתן שמעו', en: 'hear|hears|heard|hearing', obj: 'pas', who: 'a', at: 'חדר בית פארק' },
  { inf: 'לפתוח', pres: 'פותח פותחת פותחים פותחות', past: 'פתחתי פתחת פתחת פתח פתחה פתחנו פתחתם פתחתן פתחו', en: 'open|opens|opened|opening', obj: 'O', who: 'p', at: '' },
  { inf: 'לחפש', pres: 'מחפש מחפשת מחפשים מחפשות', past: 'חיפשתי חיפשת חיפשת חיפש חיפשה חיפשנו חיפשתם חיפשתן חיפשו', en: 'look for|looks for|looked for|looking for', obj: 'patr', who: 'a', at: 'חדר בית פארק גן עיר' },
  { inf: 'ללכת', pres: 'הולך הולכת הולכים הולכות', past: 'הלכתי הלכת הלכת הלך הלכה הלכנו הלכתם הלכתן הלכו', en: 'go|goes|went|going', obj: '', who: 'a', l: 'l', home: 1, noB: 1 },
  { inf: 'לבוא', pres: 'בא באה באים באות', past: 'באתי באת באת בא באה באנו באתם באתן באו', en: 'come|comes|came|coming', obj: '', who: 'a', l: 'l', m: 'l', home: 1, noB: 1 },
  { inf: 'לחזור', pres: 'חוזר חוזרת חוזרים חוזרות', past: 'חזרתי חזרת חזרת חזר חזרה חזרנו חזרתם חזרתן חזרו', en: 'come back|comes back|came back|coming back', obj: '', who: 'a', l: 'l', m: 'l', home: 1, noB: 1 },
  { inf: 'לגור', pres: 'גר גרה גרים גרות', past: 'גרתי גרת גרת גר גרה גרנו גרתם גרתן גרו', en: 'live|lives|lived|living', obj: '', who: 'p', at: 'בית עיר' },
  { inf: 'לעבוד', pres: 'עובד עובדת עובדים עובדות', past: 'עבדתי עבדת עבדת עבד עבדה עבדנו עבדתם עבדתן עבדו', en: 'work|works|worked|working', obj: '', who: 'p', man: 1, at: 'משרד חנות מסעדה ספרייה שוק מטבח בית עיר' },
  { inf: 'לישון', pres: 'ישן ישנה ישנים ישנות', past: 'ישנתי ישנת ישנת ישן ישנה ישנו ישנתם ישנתן ישנו', en: 'sleep|sleeps|slept|sleeping', obj: '', who: 'a', man: 1, at: 'בית חדר' },
  { inf: 'לשחק', pres: 'משחק משחקת משחקים משחקות', past: 'שיחקתי שיחקת שיחקת שיחק שיחקה שיחקנו שיחקתם שיחקתן שיחקו', en: 'play|plays|played|playing', obj: '', who: 'a', b: 't', man: 1, at: 'פארק גן חדר בית ים' },
  { inf: 'לרוץ', pres: 'רץ רצה רצים רצות', past: 'רצתי רצת רצת רץ רצה רצנו רצתם רצתן רצו', en: 'run|runs|ran|running', obj: '', who: 'a', l: 'l', home: 1, man: 1, at: 'פארק גן עיר' },
  { inf: 'לשחות', pres: 'שוחה שוחה שוחים שוחות', past: 'שחיתי שחית שחית שחה שחתה שחינו שחיתם שחיתן שחו', en: 'swim|swims|swam|swimming', obj: '', who: 'a', man: 1, at: 'ים' },
  { inf: 'ללמוד', pres: 'לומד לומדת לומדים לומדות', past: 'למדתי למדת למדת למד למדה למדנו למדתם למדתן למדו', en: 'learn|learns|learned|learning', obj: 'g', who: 'p', man: 1, at: 'ספרייה בית חדר' },
  { inf: 'לדבר', pres: 'מדבר מדברת מדברים מדברות', past: 'דיברתי דיברת דיברת דיבר דיברה דיברנו דיברתם דיברתן דיברו', en: 'speak|speaks|spoke|speaking', obj: 'g', who: 'p', b: 'g', man: 1, at: 'חדר בית משרד' },
  { inf: 'לנקות', pres: 'מנקה מנקה מנקים מנקות', past: 'ניקיתי ניקית ניקית ניקה ניקתה ניקינו ניקיתם ניקיתן ניקו', en: 'clean|cleans|cleaned|cleaning', obj: 'tl', who: 'p', at: '' },
];
const HE_PAST = [[1, 'x', 's'], [2, 'm', 's'], [2, 'f', 's'], [3, 'm', 's'], [3, 'f', 's'], [1, 'x', 'p'], [2, 'm', 'p'], [2, 'f', 'p'], [3, 'x', 'p']];
const HE_HAYA = 'הייתי היית היית היה הייתה היינו הייתם הייתן היו'.split(' ');
// adverbs: [word, English, kind]. time words go at the start or the end; freq right before the verb (or at the start)
const HE_ADV = [['היום', 'today', 'time'], ['אתמול', 'yesterday', 'past'], ['עכשיו', 'now', 'now'], ['בבוקר', 'in the morning', 'time'], ['בערב', 'in the evening', 'time'],
  ['תמיד', 'always', 'freq'], ['לפעמים', 'sometimes', 'freq'], ['כאן', 'here', 'place'], ['הרבה', 'a lot', 'man'], ['מהר', 'fast', 'man'], ['יחד', 'together', 'tog'], ['הביתה', 'home', 'home']];
const HE_NUM = [['שני', 2, 'm', 'two'], ['שתי', 2, 'f', 'two'], ['שלושה', 3, 'm', 'three'], ['שלוש', 3, 'f', 'three']];
const HE_ONE = [['אחד', 'm'], ['אחת', 'f']];
const HE_DEM = [['הזה', 'm', 's', 'this'], ['הזאת', 'f', 's', 'this'], ['האלה', 'x', 'p', 'these']];

/* ---------------- forms ---------------- */
const heFlag = (e, f) => (e[6] || '').includes(f);
const heName = e => heFlag(e, 'N');
const gm = (a, b) => a === 'x' || b === 'x' || a === b;
const heG = g => g === 'f' ? 'feminine' : 'masculine';
// a noun with ה (the) and ב / ל / מ on the front: בפארק (in the park), מהפארק (from the park)
function heNF(e, n, def, pre) {
  let w = n === 'p' ? e[1] : e[0];
  const h = def && !heName(e);
  if (h) w = 'ה' + w;
  if (!pre) return w;
  if (pre === 'מ') return 'מ' + w;
  return pre + (h ? w.slice(1) : w);   // ב and ל swallow the ה
}
const heAF = (a, g, n, def) => (def ? 'ה' : '') + a[(n === 'p' ? 2 : 0) + (g === 'f' ? 1 : 0)];
const heVP = v => v.presL ||= v.pres.split(' ');
const heVPast = v => v.past ? (v.pastL ||= v.past.split(' ')) : null;
const heVEn = v => v.enL ||= v.en.split('|');
const hePastIdx = (per, g, n) => per === 1 ? (n === 'p' ? 5 : 0) : per === 2 ? (n === 'p' ? (g === 'f' ? 7 : 6) : (g === 'f' ? 2 : 1)) : n === 'p' ? 8 : g === 'f' ? 4 : 3;
const hePresIdx = (g, n) => (n === 'p' ? 2 : 0) + (g === 'f' ? 1 : 0);
// the form a subject needs: אני → אוכל (a man) / אכלתי
const heVerbFor = (v, tense, s) => tense === 'past' ? heVPast(v)[hePastIdx(s.per, s.g, s.n)] : heVP(v)[hePresIdx(s.g, s.n)];
const heHayaFor = s => HE_HAYA[hePastIdx(s.per, s.g, s.n)];
const heNumFor = (v, g) => HE_NUM.find(x => x[1] === v && x[2] === g)[0];
const heDemFor = (g, n) => n === 'p' ? 'האלה' : g === 'f' ? 'הזאת' : 'הזה';
const heCopFor = s => s.n === 'p' ? (s.g === 'f' ? 'הן' : 'הם') : s.g === 'f' ? 'היא' : 'הוא';

/* ---------------- what each written word can be ---------------- */
let HE_LEX = null;
function heLex() {
  if (HE_LEX) return HE_LEX;
  const m = new Map(), add = (w, a) => { if (!w) return; a.w = w; if (!m.has(w)) m.set(w, []); const L = m.get(w);
    // the same spelling for both genders (שותה, אכלת, יפה): one reading that fits either
    const same = L.find(b => b.k === a.k && b.e === a.e && b.tense === a.tense && b.per === a.per && b.n === a.n && b.def === a.def && b.pre === a.pre && b.v === a.v && b.k !== 'noun');
    if (same) { if (same.g !== a.g) same.g = 'x'; return; }
    L.push(a); };
  for (const [w, per, g, n, en] of HE_PRON) add(w, { k: 'pron', per, g, n, en });
  add('את', { k: 'et' });
  for (const [w, per, g, n, en, subj] of HE_LPRON) add(w, { k: 'lpron', per, g, n, en, subj });
  for (const [w, en, mine] of HE_SHEL) add(w, { k: 'shel', en, mine });
  for (const e of HE_NOUN) for (const n of e[1] ? ['s', 'p'] : ['s']) for (const pre of ['', 'ב', 'ל', 'מ']) {
    if (heName(e)) { add(heNF(e, n, true, pre), { k: 'noun', e, n, def: true, pre }); continue; }
    if (pre === 'ב' || pre === 'ל') { add(heNF(e, n, false, pre), { k: 'noun', e, n, def: '?', pre }); continue; }   // בפארק: in a park or in the park
    for (const def of [false, true]) add(heNF(e, n, def, pre), { k: 'noun', e, n, def, pre });
  }
  for (const a of HE_ADJ) for (const n of ['s', 'p']) for (const g of ['m', 'f']) for (const def of [false, true]) add(heAF(a, g, n, def), { k: 'adj', e: a, g, n, def });
  for (const v of HE_VERB) {
    heVP(v).forEach((w, i) => add(w, { k: 'verb', e: v, tense: 'pres', per: 'x', g: i % 2 ? 'f' : 'm', n: i > 1 ? 'p' : 's' }));
    (heVPast(v) || []).forEach((w, i) => add(w, { k: 'verb', e: v, tense: 'past', per: HE_PAST[i][0], g: HE_PAST[i][1], n: HE_PAST[i][2] }));
  }
  HE_HAYA.forEach((w, i) => add(w, { k: 'haya', per: HE_PAST[i][0], g: HE_PAST[i][1], n: HE_PAST[i][2] }));
  add('יש', { k: 'yesh' }); add('אין', { k: 'ein' }); add('לא', { k: 'neg' }); add('מאוד', { k: 'mod' });
  add('עם', { k: 'prep', p: 'עם' }); add('על', { k: 'prep', p: 'על' });
  for (const [w, v, g, en] of HE_NUM) add(w, { k: 'num', v, g, en });
  for (const [w, g] of HE_ONE) add(w, { k: 'one', g });
  for (const [w, g, n, en] of HE_DEM) add(w, { k: 'dem', g, n, en });
  for (const a of HE_ADV) add(a[0], { k: 'adv', e: a, kind: a[2] });
  return (HE_LEX = m);
}

/* ---------------- the checker ---------------- */
const heFail = (at, msg, end) => ({ fail: true, at, msg, end: !!end });
const heW = np => np.h.w;   // the noun as written
// a noun with what goes with it: (שני / שתי…) noun (describing words) (אחד) (הזה) (שלי)
function heNP(A, i) {
  const n = A.length, start = i; let num = null;
  if (A[i].k === 'num') {
    num = A[i]; i++;
    if (i >= n) return heFail(n, `After ${num.w} comes a noun in the plural.`, true);
    if (A[i].k !== 'noun') return heFail(i, `After ${num.w} (${num.en}) comes a noun in the plural.`);
  }
  const h = A[i], e = h.e;
  if (num) {
    if (h.n !== 'p') return heFail(i, e[1] ? `After ${num.w} the noun is plural: ${num.w} ${e[1]}.` : `${e[0]} isn’t counted with a number.`);
    if (h.pre) return heFail(i, `Put ${h.pre} on the number, not on the noun.`);
    if (h.def === true) return heFail(i, `No ה on the noun after a number: ${num.w} ${e[1]}.`);
    if (num.g !== e[2]) return heFail(start, `${e[1]} is ${heG(e[2])}: ${heNumFor(num.v, e[2])} ${e[1]}.${num.v === 3 ? ' (With 3–10 it flips: שלושה for masculine nouns, שלוש for feminine ones.)' : ''}`);
  }
  const np = { t: 'np', h, e, g: e[2], n: num ? 'p' : h.n, def: h.def, pre: h.pre, num, adjs: [], one: null, dem: null, shel: null, i: start, hi: i };
  i++;
  for (;;) {
    const a = A[i]; if (!a) break;
    const before = a.k === 'mod' && A[i + 1]?.k === 'adj', adj = a.k === 'adj' ? a : before ? A[i + 1] : null;
    if (adj) {
      const ai = before ? i + 1 : i;
      if (adj.def) {
        if (np.def === false) return heFail(ai, `${heW(np)} has no ה, so ${adj.w} doesn’t take one either: ${heW(np)} ${adj.w.slice(1)}. (Or both: ${heNF(e, np.n, true, np.pre)} ${adj.w}.)`);
        if (np.def === '?') np.def = true;
      } else {
        if (np.def === true && !np.pre) break;   // הספר גדול: the describing word says what it is like (a whole sentence)
        if (np.def === true) return heFail(ai, `${heW(np)} has ה in it, so the describing word takes ה too: ${heW(np)} ${heAF(adj.e, adj.g === 'x' ? np.g : adj.g, adj.n, true)}.`);
        if (np.def === '?') np.def = false;
      }
      if (np.one || np.dem || np.shel) return heFail(ai, `Describing words come right after the noun, before ${(np.one || np.dem || np.shel).w}.`);
      if (!gm(adj.g, np.g) || adj.n !== np.n) return heFail(ai, `${adj.w} must match ${heW(np)} (${heG(np.g)}${np.n === 'p' ? ', plural' : ''}): ${heAF(adj.e, np.g, np.n, adj.def)}.`);
      np.adjs.push({ a: adj, mod: before }); i = ai + 1;
      if (A[i]?.k === 'mod' && !before && A[i + 1]?.k !== 'adj') { np.adjs.at(-1).mod = true; i++; }
      continue;
    }
    if (a.k === 'one') {
      if (np.n === 'p') return heFail(i, `${a.w} (one) goes with one thing, not with ${heW(np)}.`);
      if (np.def === true || np.one || np.dem || np.shel) return heFail(i, `${a.w} goes right after a noun without ה: ${e[0]} ${e[2] === 'f' ? 'אחת' : 'אחד'}.`);
      if (heFlag(e, 'M')) return heFail(i, `${e[0]} isn’t counted with ${a.w}.`);
      if (a.g !== e[2]) return heFail(i, `${e[0]} is ${heG(e[2])}: ${e[0]} ${e[2] === 'f' ? 'אחת' : 'אחד'}.`);
      np.def = false; np.one = a; i++; continue;
    }
    if (a.k === 'dem') {
      if (np.def === false || np.num) return heFail(i, `${a.w} goes after a noun with ה: ${heNF(e, np.n, true, np.pre)} ${a.w}.`);
      if (np.dem || np.shel) return heFail(i, `${a.w} goes right after the noun and its describing words.`);
      if (!(a.n === np.n && gm(a.g, np.g))) return heFail(i, `${heW(np)} is ${np.n === 'p' ? 'plural' : heG(np.g)}: ${heW(np)} ${heDemFor(np.g, np.n)}.`);
      np.def = true; np.dem = a; i++; continue;
    }
    if (a.k === 'shel') { if (np.shel) return heFail(i, 'One “whose” word is enough.'); if (np.num) return heFail(i, `Say it without the number: ${e[1]} ${a.w}.`); np.shel = a; i++; continue; }
    break;
  }
  return { np, next: i };
}
// group the words into pieces: nouns with what goes with them, ב / ל / מ / עם / על + noun, את + noun, describing words…
function heChunk(A) {
  const P = [], n = A.length; let i = 0;
  while (i < n) {
    const a = A[i];
    if (a.k === 'num' || a.k === 'noun') {
      const r = heNP(A, i); if (r.fail) return r;
      P.push(r.np.pre ? { t: 'pp', p: r.np.pre, np: r.np, i: r.np.i, j: r.next - 1 } : { ...r.np, j: r.next - 1 }); i = r.next; continue;
    }
    if (a.k === 'prep' || a.k === 'et') {
      if (i + 1 >= n) return heFail(n, a.k === 'et' ? 'After את comes the thing with ה: את הספר.' : `After ${a.w} comes a noun.`, true);
      const b = A[i + 1];
      if (b.k !== 'noun' && b.k !== 'num') {
        if (a.k === 'et' && b.k === 'pron') return heFail(i, `“Me, him, her…” are one word: אותי, אותו, אותה. Here, use a noun after את.`);
        if (b.k === 'pron') return heFail(i + 1, `With a pronoun ${a.w} becomes one word (${a.p === 'עם' ? 'איתי, איתו, איתה' : 'עליי, עליו, עליה'}). Use a noun after ${a.w} here.`);
        return heFail(i + 1, a.k === 'et' ? 'After את comes the thing you act on, with ה: את הספר.' : `After ${a.w} comes a noun: ${a.w} ${a.p === 'עם' ? 'החבר' : 'השולחן'}.`);
      }
      const r = heNP(A, i + 1); if (r.fail) return r;
      if (r.np.pre) return heFail(i + 1, `${a.w} and ${r.np.pre} don’t go together here: ${a.w} ${heNF(r.np.e, r.np.n, r.np.def !== false, '')}.`);
      if (a.k === 'et') {
        if (r.np.def === false) return heFail(r.np.hi, `${heW(r.np)} has no ה: say it without את (את goes only before a thing with ה, or a name).`);
        if (heFlag(r.np.e, 'M') && r.np.e[3] === 'lang') return heFail(i, `${heW(r.np)} doesn’t take את here.`);
        P.push({ t: 'obj', np: r.np, i, j: r.next - 1 });
      } else P.push({ t: 'pp', p: a.p, np: r.np, i, j: r.next - 1 });
      i = r.next; continue;
    }
    if (a.k === 'adj' || a.k === 'mod' && A[i + 1]?.k === 'adj') {
      const before = a.k === 'mod', adj = before ? A[i + 1] : a, ai = before ? i + 1 : i;
      if (adj.def) return heFail(ai, `${adj.w} with ה goes right after a noun with ה: הספר ${adj.w}.`);
      let mod = before, j = ai;
      if (!before && A[j + 1]?.k === 'mod') { mod = true; j++; }
      P.push({ t: 'adjp', a: adj, mod, i, j }); i = j + 1; continue;
    }
    if (a.k === 'mod') return heFail(i, 'מאוד (very) goes next to a describing word: גדול מאוד.');
    if (a.k === 'one' || a.k === 'dem') return heFail(i, `${a.w} goes right after a noun.`);
    if (a.k === 'shel') return heFail(i, `${a.w} goes right after a noun: הספר ${a.w}.`);
    P.push({ t: a.k, a, i, j: i }); i++;
  }
  return { P };
}
const heSubjOf = x => x.t === 'pron' ? { per: x.a.per, g: x.a.g, n: x.a.n } : { per: 3, g: x.g, n: x.n };
const heIsTime = x => x.t === 'adv' && /^(time|past|now)$/.test(x.a.kind);
const heWords = x => x.t === 'np' ? x.h.w : x.t === 'pp' || x.t === 'obj' ? x.np.h.w : x.a?.w || '';
// a verb sentence: (time / place)… who (תמיד) (לא) verb (who, after a time or place at the start) (את) thing, places, how
function heVerbal(P, V, n) {
  const vi = P.indexOf(V), v = V.a.e, before = P.slice(0, vi), after = P.slice(vi + 1), front = [], times = [];
  let k = 0, subj = null, neg = null, freq = null, inv = false;
  for (; k < before.length; k++) { const x = before[k];
    if (heIsTime(x)) { front.push(x); times.push(x); } else if (x.t === 'pp' && x.p === 'ב') front.push(x); else if (x.t === 'adv' && x.a.kind === 'freq' && !freq) freq = x; else break; }
  if (k < before.length && (before[k].t === 'pron' || before[k].t === 'np')) {
    subj = before[k++];
    if (freq && freq.a.e[0] === 'תמיד') return heFail(freq.i, 'תמיד goes right before the verb: אני תמיד…');
  }
  for (; k < before.length; k++) { const x = before[k];
    if (heIsTime(x) && subj) { times.push(x); continue; }   // אני היום עובד: fine in everyday Hebrew
    if (x.t === 'adv' && x.a.kind === 'freq' && !freq) { freq = x; continue; }
    if (x.t === 'neg' && !neg) { neg = x; continue; }
    break; }
  if (k < before.length) {
    const x = before[k];
    if (neg && x !== neg) return heFail(neg.i, 'לא goes right before the verb.');
    if (x.t === 'obj' || x.t === 'np' && subj) return heFail(x.i, `The thing you act on goes after the verb: ${V.a.w} ${x.t === 'obj' ? 'את ' : ''}${heWords(x)}.`);
    if (x.t === 'pron' && subj?.t === 'np') return heFail(subj.i, `Who does it comes first, and the thing you act on goes after the verb: ${x.a.w} ${V.a.w} ${heWords(subj)}.`);
    if (x.t === 'pron' && subj) return heFail(x.i, 'One “who” is enough before the verb.');
    if (x.t === 'pp') return heFail(x.i, `${heWords(x)} goes after the verb${x.p === 'ב' ? ' (or at the very start)' : ''}.`);
    if (x.t === 'adv') return heFail(x.i, x.a.kind === 'freq' ? `${x.a.w} goes right before the verb.` : `${x.a.w} goes after the verb.`);
    if (x.t === 'adjp') return heFail(x.i, `${x.a.w} describes a noun: put it right after the noun.`);
    if (x.t === 'neg') return heFail(x.i, 'לא goes right before the verb.');
    if (x.t === 'lpron') return heFail(x.i, `${x.a.w} goes after the verb.`);
    return heFail(x.i, 'This word doesn’t go before the verb here.');
  }
  // after a time or place at the start, a noun can come right after a past verb: אתמול הלך הילד לפארק
  if (!subj && front.length && V.a.tense === 'past' && V.a.per === 3 && after[0]?.t === 'np' && /^(person|animal)$/.test(after[0].e[3]) && (after[0].def !== false || after[0].num)) { subj = after.shift(); inv = true; }
  const S = subj ? heSubjOf(subj) : null;
  if (!S && (after[0]?.t === 'np' || after[0]?.t === 'pron') && (V.a.tense === 'pres' || V.a.per === 3)) return heFail(after[0].i, `Who does it goes before the verb: ${heWords(after[0])} ${V.a.w}.`);
  if (!S) {
    if (V.a.tense === 'pres') return heFail(V.i, `Who? The present always says who does it: אני ${heVP(v)[0]}, היא ${heVP(v)[1]}…`);
    if (V.a.per === 3) return heFail(V.i, `Who? Say who did it: ${V.a.n === 'p' ? 'הם' : V.a.g === 'f' ? 'היא' : 'הוא'} ${V.a.w}. Only אני, אתה, את, אנחנו, אתם, אתן can be left out.`);
  } else {
    const okV = V.a.tense === 'pres' ? gm(V.a.g, S.g) && V.a.n === S.n : V.a.per === S.per && gm(V.a.g, S.g) && V.a.n === S.n;
    if (!okV) {
      const want = heVerbFor(v, V.a.tense, { ...S, g: S.g === 'x' ? (gm(V.a.g, 'f') && V.a.g !== 'x' ? 'f' : 'm') : S.g });
      return heFail(V.i, `The verb must match ${subj.t === 'pron' ? subj.a.w : heWords(subj)}: ${want}.`);
    }
  }
  let obj = null; const comps = [];
  for (const x of after) {
    if (x.t === 'obj' || x.t === 'np') {
      if (obj) return heFail(x.i, 'One thing after the verb is enough here.');
      if (!v.obj) return heFail(x.i, `${v.inf} doesn’t take a thing right after it${v.l ? `: going somewhere takes ל (${heNF(x.e, x.n, true, 'ל')})` : ''}.`);
      if (x.t === 'np' && x.def === true) return heFail(x.i, `${heWords(x)} ${heName(x.e) ? 'is a name' : 'has ה'}, so it needs את before it: ${V.a.w} את ${heWords(x)}.`);
      obj = x; continue;
    }
    if (x.t === 'pp') {
      const kind = x.np.e[3], ok = s => !!s && [...s].some(c => HE_KIND_OF[c] === kind);
      if (x.p === 'ב' && !(kind === 'place' && !v.noB || ok(v.b))) return heFail(x.i, kind === 'place' ? `${v.inf} is about going somewhere: use ל (to) or מ (from), not ב.` : `ב here means “in” or “at” a place.`);
      if (x.p === 'ל' && !ok(v.l)) return heFail(x.i, kind === 'place' ? `ל means “to” (going somewhere). To say where it happens, use ב: ${heNF(x.np.e, x.np.n, x.np.def !== false, 'ב')}.` : `${v.inf} doesn’t take ל here.`);
      if (x.p === 'מ' && !ok(v.m)) return heFail(x.i, 'מ means “from”: it goes with בא and חוזר (coming from somewhere).');
      comps.push(x); continue;
    }
    if (x.t === 'lpron') { if (!v.l || !v.l.includes('p')) return heFail(x.i, `${x.a.w} (to ${x.a.en}) doesn’t go with ${v.inf} here.`); comps.push(x); continue; }
    if (x.t === 'adv') {
      const kd = x.a.kind;
      if (kd === 'freq') return heFail(x.i, `${x.a.w} goes right before the verb.`);
      if (kd === 'home' && !v.home) return heFail(x.i, 'הביתה (home) goes with verbs of going: הולך הביתה.');
      if (kd === 'man' && !v.man) return heFail(x.i, `${x.a.w} doesn’t fit ${v.inf} here.`);
      if (kd === 'tog' && S?.n !== 'p' && !(V.a.n === 'p')) return heFail(x.i, 'יחד (together) needs more than one person: אנחנו… יחד.');
      if (heIsTime(x)) times.push(x);
      comps.push(x); continue;
    }
    if (x.t === 'neg') return heFail(x.i, 'לא goes right before the verb.');
    if (x.t === 'adjp') return heFail(x.i, `${x.a.w} describes a noun: put it right after the noun.`);
    if (x.t === 'pron') return heFail(x.i, subj ? 'One “who” is enough.' : 'Who does it goes before the verb.');
    return heFail(x.i, 'This word doesn’t fit after the verb here.');
  }
  const t = heTimeCheck(times, V.a.tense === 'past'); if (t) return t;
  return { ok: true, P: { type: 'verb', subj, S, V, v, neg, freq, obj, comps, times, inv, tense: V.a.tense } };
}
function heTimeCheck(times, past) {
  if (times.length > 1) return heFail(times[1].i, 'One time word is enough.');
  const x = times[0]; if (!x) return null;
  if (x.a.kind === 'past' && !past) return heFail(x.i, 'אתמול is yesterday: use the past.');
  if (x.a.kind === 'now' && past) return heFail(x.i, 'עכשיו is now: use the present.');
  return null;
}
// no verb: who / what (הוא) (לא) (היה) what it is like, what it is, or where it is
function heNominal(P, H, n) {
  let k = 0; const times = [];
  while (P[k] && heIsTime(P[k])) times.push(P[k++]);
  if (!P[k]) return heFail(n, 'Now say who or what, and what happens.', true);
  let subj = null, cop = null, neg = null;
  if (P[k].t === 'pron' || P[k].t === 'np') subj = P[k++];
  else if (!(H && P[k] === H && H.a.per !== 3) && !(H && P[k].t === 'neg' && P[k + 1] === H && H.a.per !== 3)) {
    const x = P[k];
    if (x.t === 'adjp' && P[k + 1]?.t === 'np') return heFail(x.i, `The describing word comes after the noun: ${heWords(P[k + 1])} ${x.a.w}.`);
    if (x.t === 'neg') return heFail(x.i, 'Start with who or what: הוא לא…');
    if (x.t === 'obj') return heFail(x.i, 'את goes after a verb, before the thing you act on.');
    if (x.t === 'lpron') return heFail(x.i, `${x.a.w} goes with יש / אין: יש ${x.a.w}…`);
    return heFail(x.i, 'Start with who or what you’re talking about.');
  }
  const S = subj ? heSubjOf(subj) : { per: H.a.per, g: H.a.g, n: H.a.n };
  if (subj && subj.t === 'np' && P[k]?.t === 'pron' && P[k].a.per === 3) {
    cop = P[k++];
    if (!(gm(cop.a.g, S.g) && cop.a.n === S.n)) return heFail(cop.i, `It must match ${heWords(subj)}: ${heCopFor(S)}.`);
  }
  if (P[k]?.t === 'neg') neg = P[k++];
  if (H) {
    if (P[k] !== H) return heFail(H.i, P.indexOf(H) < k ? (cop ? 'Leave out הוא / היא with היה.' : 'היה goes after who.') : `${H.a.w} goes right after who${neg ? ' and לא' : ''}.`);
    if (cop) return heFail(cop.i, 'Leave out הוא / היא with היה.');
    if (subj && !(H.a.per === S.per && gm(H.a.g, S.g) && H.a.n === S.n)) return heFail(H.i, `It must match ${subj.t === 'pron' ? subj.a.w : heWords(subj)}: ${heHayaFor(S)}.`);
    k++;
  }
  const x = P[k];
  if (!x) return heFail(n, H ? `Now say what or where after ${H.a.w}.` : 'Now say what it is like, what it is, or where it is.', true);
  if (x.t === 'neg') return heFail(x.i, H ? 'לא goes before היה.' : 'לא goes right after who.');
  if (x.t === 'adjp') {
    if (!(gm(x.a.g, S.g) && x.a.n === S.n)) return heFail(x.i, `${x.a.w} must match ${subj ? (subj.t === 'pron' ? subj.a.w : heWords(subj)) : 'who'}: ${heAF(x.a.e, S.g === 'x' ? (x.a.g === 'x' ? 'm' : x.a.g) : S.g, S.n, false)}.`);
    if (cop) return heFail(cop.i, `With a describing word, leave out ${cop.a.w}: ${heWords(subj)} ${x.a.w}.`);
  } else if (x.t === 'np') {
    if (x.n !== S.n && !(subj?.t === 'np' && heFlag(subj.e, 'M'))) return heFail(x.i, `${heWords(x)} must match ${subj ? (subj.t === 'pron' ? subj.a.w : heWords(subj)) : 'who'}: ${S.n === 'p' ? 'more than one' : 'just one'}.`);
    if (x.e[3] === 'person' && S.g !== 'x' && x.g !== S.g && HE_PAIR[heWords(x)]) return heFail(x.i, `${subj ? (subj.t === 'pron' ? subj.a.w : heWords(subj)) : 'Who'} is ${heG(S.g)}: ${HE_PAIR[heWords(x)]}.`);
    if (subj?.t === 'pron' && cop) return heFail(cop.i, 'One “who” is enough.');
  } else if (x.t === 'pp') {
    if (x.p === 'ל' || x.p === 'מ') return heFail(x.i, `${x.p} means “${x.p === 'ל' ? 'to' : 'from'}”. To say where something is, use ב: ${heNF(x.np.e, x.np.n, x.np.def !== false, 'ב')}.`);
    if (x.p === 'ב' && x.np.e[3] !== 'place') return heFail(x.i, 'ב here means “in” a place.');
    if (cop) return heFail(cop.i, `Leave out ${cop.a.w} before a place: ${heWords(subj)} ${heWords(x)}.`);
  } else if (x.t === 'adv' && x.a.kind === 'place') {
    if (cop) return heFail(cop.i, `Leave out ${cop.a.w} here.`);
  } else if (x.t === 'verb' || x.t === 'haya') return heFail(x.i, 'One verb is enough in this sentence.');
  else if (x.t === 'pron') return heFail(x.i, 'One “who” is enough.');
  else if (x.t === 'obj') return heFail(x.i, 'את goes after a verb, before the thing you act on.');
  else if (x.t === 'lpron') return heFail(x.i, `${x.a.w} goes with יש / אין: יש ${x.a.w}…`);
  else return heFail(x.i, x.t === 'adv' ? `${x.a.w} needs a verb.` : 'This word doesn’t fit here.');
  k++;
  while (P[k]) { const y = P[k]; if (heIsTime(y)) { times.push(y); k++; continue; } return heFail(y.i, y.t === 'adjp' && x.t !== 'adjp' ? `${y.a.w} goes right after the noun it describes.` : 'This word doesn’t fit after that.'); }
  const t = heTimeCheck(times, !!H); if (t) return t;
  return { ok: true, P: { type: 'nom', subj, S, cop, neg, H, pred: x, times, tense: H ? 'past' : 'pres' } };
}
const heIsPoss = x => x.t === 'lpron' || x.t === 'pp' && x.p === 'ל' && /^(person|animal)$/.test(x.np.e[3]);
// there is / I have: (place) (לי) יש / אין / (לא) היה (לי) thing (place)
function heExist(P, V, n) {
  const vi = P.indexOf(V); let poss = null, neg = null, thing = null; const locs = [], times = [];
  for (let k = 0; k < vi; k++) { const x = P[k];
    if (heIsPoss(x) && !poss) poss = x;
    else if (x.t === 'pp' && (x.p === 'ב' || x.p === 'על')) { if (x.p === 'ב' && x.np.e[3] !== 'place') return heFail(x.i, 'ב here means “in” a place.'); locs.push(x); }
    else if (heIsTime(x)) times.push(x);
    else if (x.t === 'neg' && k === vi - 1) {
      if (V.t === 'yesh') return heFail(x.i, 'Not “לא יש”: say אין (there isn’t).');
      if (V.t === 'ein') return heFail(x.i, 'אין already means “there isn’t”: leave out לא.');
      neg = x;
    } else if (x.t === 'neg') return heFail(x.i, `לא goes right before ${V.a.w}.`);
    else if (x.t === 'pp' && x.p === 'ל') return heFail(x.i, 'ל + a person says who has it (לדני יש…). For a place, use ב.');
    else if (x.t === 'pron') return heFail(x.i, `For “${x.a.en === 'I' ? 'I have' : x.a.en + ' ' + (x.a.n === 'p' || x.a.per === 2 || x.a.per === 1 ? 'have' : 'has')}”, use ${HE_LPRON.find(l => l[1] === x.a.per && gm(l[2], x.a.g) && l[3] === x.a.n)?.[0] || 'לי'}: ${V.a.w} ${HE_LPRON.find(l => l[1] === x.a.per && gm(l[2], x.a.g) && l[3] === x.a.n)?.[0] || 'לי'}…`);
    else if (x.t === 'np' || x.t === 'obj') return heFail(x.i, `The thing goes after ${V.a.w}: ${V.a.w} ${heWords(x)}.`);
    else return heFail(x.i, `This word doesn’t go before ${V.a.w}.`);
  }
  for (let k = vi + 1; k < P.length; k++) { const x = P[k];
    if (heIsPoss(x) && !poss && !thing) { poss = x; continue; }
    if ((x.t === 'np' || x.t === 'obj') && !thing) {
      if (x.t === 'obj') return heFail(x.i, `No את after ${V.a.w}: ${V.a.w} ${poss ? heWords(poss) + ' ' : ''}${heNF(x.np.e, x.np.n, false, '')}.`);
      if (x.def === true) return heFail(x.hi, `After ${V.a.w} the thing has no ה: ${heName(x.e) ? 'use a word like כלב or ספר' : heNF(x.e, x.n, false, '')}.`);
      thing = x; continue;
    }
    if (x.t === 'pp' && (x.p === 'ב' || x.p === 'על') && thing) { if (x.p === 'ב' && x.np.e[3] !== 'place') return heFail(x.i, 'ב here means “in” a place.'); locs.push(x); continue; }
    if (heIsTime(x) && thing) { times.push(x); continue; }
    if (x.t === 'pron' && !thing) return heFail(x.i, `For “I have”, use לי, לך, לו…: ${V.a.w} לי…`);
    if (x.t === 'neg') return heFail(x.i, V.t === 'haya' ? `לא goes before ${V.a.w}.` : V.t === 'ein' ? 'אין already means “there isn’t”: leave out לא.' : 'Say אין for “there isn’t”.');
    return heFail(x.i, thing ? 'This word doesn’t fit after that.' : `Say what there is right after ${V.a.w}${poss ? ' ' + heWords(poss) : ''}.`);
  }
  if (!thing) return heFail(n, `Now say what there is: ${V.a.w}${poss ? ' ' + heWords(poss) : ''} + a thing.`, true);
  if (V.t === 'haya') { const s = { per: 3, g: thing.g, n: thing.n }; if (!(V.a.per === 3 && gm(V.a.g, s.g) && V.a.n === s.n)) return heFail(V.i, `In the past it matches the thing (${heWords(thing)}): ${heHayaFor(s)}.`); }
  const t = heTimeCheck(times, V.t === 'haya'); if (t) return heFail(t.at, t.msg.replace(/use the past\./, 'use היה / הייתה / היו.').replace(/use the present\./, 'use יש / אין.'));
  return { ok: true, P: { type: 'exist', V, neg: neg || (V.t === 'ein' ? V : null), poss, thing, locs, times, tense: V.t === 'haya' ? 'past' : 'pres' } };
}
function heClause(A) {
  const c = heChunk(A); if (c.fail) return c;
  const P = c.P, n = A.length;
  const preds = P.filter(x => /^(verb|yesh|ein|haya)$/.test(x.t));
  if (preds.length > 1) return heFail(preds[1].i, 'One verb is enough in this sentence.');
  const V = preds[0];
  if (V?.t === 'yesh' || V?.t === 'ein') return heExist(P, V, n);
  if (V?.t === 'verb') return heVerbal(P, V, n);
  if (V?.t === 'haya') {
    const vi = P.indexOf(V), subj = P.slice(0, vi).some(x => x.t === 'pron' || x.t === 'np');
    if (!subj && V.a.per === 3) return heExist(P, V, n);   // היה לי כלב, בבית היה חתול
  }
  return heNominal(P, V, n);
}
function heCheck(T) {
  const L = heLex(), words = Array.from({ length: T.length }, (_, i) => T[i]);
  if (!words.length) return { ok: false, at: 0, msg: 'Start with who or what.', end: true };
  const opts = words.map(c => (L.get(c.w) || [{ k: '?', w: c.w }]).map(a => ({ ...a, i: 0 })));
  // את before a noun is most likely the object marker; before a verb or a describing word, “you”: that reading's message comes first
  opts.forEach((o, i) => { if (o.length > 1 && o.some(a => a.k === 'et') && (L.get(words[i + 1]?.w) || []).some(a => /^(noun|num|pron)$/.test(a.k))) o.sort((a, b) => (b.k === 'et') - (a.k === 'et')); });
  const unk = opts.findIndex(o => o[0].k === '?'); if (unk >= 0) return { ok: false, at: unk, msg: 'This word isn’t in the game’s word list.' };
  // try every reading of the words (את = you or the object marker, גרה = lives or lived…)
  let best = null, tries = 0;
  const pick = new Array(words.length);
  const run = d => {
    if (tries > 6000) return null;
    if (d === words.length) {
      tries++;
      const r = heClause(pick.map((a, i) => ({ ...a, i })));
      if (!r.fail) return r;
      if (!best || r.end && !best.end || r.end === best.end && r.at > best.at) best = r;
      return null;
    }
    for (const a of opts[d]) { pick[d] = a; const r = run(d + 1); if (r) return r; }
    return null;
  };
  const ok = run(0);
  if (ok) return ok;
  return { ok: false, at: best ? Math.min(best.at, words.length - 1) : 0, msg: best ? best.msg : 'Try a different order.', end: !!best?.end };
}

/* ---------------- the English meaning ---------------- */
const heAn = w => (/^[aeiou]/i.test(w) && !/^(uni|use|eu)/i.test(w) || /^hour/i.test(w) ? 'an ' : 'a ') + w;
function heNpEn(np, role) {
  const e = np.e, pl = np.n === 'p', adjs = [...np.adjs].reverse().map(x => (x.mod ? 'very ' : '') + x.a.e[4]).join(' ');
  const word = (adjs ? adjs + ' ' : '') + (pl ? e[5] || e[4] : e[4]);
  if (heName(e)) return np.shel ? `${np.shel.en} ${e[4].toLowerCase()}` : word;
  if (heFlag(e, 'H') && np.pre === 'ב' && np.def !== false && !adjs && !np.shel && !np.dem && !pl && role === 'loc') return 'home';
  if (heFlag(e, 'H') && np.pre === 'מ' && np.def === true && !adjs && !np.shel && !np.dem && !pl) return 'home';
  if (np.shel) return np.def === false ? `${heFlag(e, 'M') || pl ? word : heAn(word)} of ${np.shel.mine}` : `${np.shel.en} ${word}`;
  if (np.dem) return `${pl ? 'these' : 'this'} ${word}`;
  if (np.num) return `${np.num.en} ${word}`;
  if (np.one) return `one ${word}`;
  if (np.def === true || np.def === '?') return e[3] === 'lang' ? word : 'the ' + word;
  if (heFlag(e, 'M') || pl) return word;
  return heAn(word);
}
const hePpEn = (x, v) => {
  const e = x.np.e, np = heNpEn(x.np, x.p === 'ב' ? 'loc' : '');
  if (x.p === 'ב') return np === 'home' ? 'at home' : e[3] === 'lang' ? 'in ' + np : e[3] === 'thing' ? 'with ' + np : (heFlag(e, 'A') ? 'at ' : 'in ') + np;
  if (x.p === 'ל') return (v?.lEn || 'to') + ' ' + np;
  if (x.p === 'מ') return 'from ' + np;
  if (x.p === 'עם') return 'with ' + np;
  return 'on ' + np;
};
const heSubjEn = (subj, S) => subj ? (subj.t === 'pron' ? subj.a.en : heNpEn(subj, 'subj')) : S.per === 1 ? (S.n === 'p' ? 'we' : 'I') : S.per === 2 ? 'you' : S.n === 'p' ? 'they' : S.g === 'f' ? 'she' : 'he';
const he3s = S => S.per === 3 && S.n === 's';
const heBe = (S, past, neg) => { const b = past ? (he3s(S) || S.per === 1 && S.n === 's' ? 'was' : 'were') : S.per === 1 && S.n === 's' ? 'am' : he3s(S) ? 'is' : 'are';
  return neg ? (b === 'am' ? 'am not' : b + 'n’t') : b; };
const heCap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
function heEnglish(P) {
  if (!P) return '';
  const tail = P.times?.length ? ' ' + P.times[0].a.e[1] : '';
  if (P.type === 'verb') {
    const [base, s3, past, ing] = heVEn(P.v), S = P.S || { per: P.V.a.per, g: P.V.a.g, n: P.V.a.n }, who = heSubjEn(P.subj, S), fq = P.freq ? P.freq.a.e[1] + ' ' : '';
    let vp;
    if (P.tense === 'past') vp = P.neg ? `didn’t ${fq}${base}` : fq + past;
    else if (P.times?.[0]?.a.kind === 'now') vp = `${heBe(S, false, !!P.neg)} ${ing}`;
    else vp = P.neg ? `${he3s(S) ? 'doesn’t' : 'don’t'} ${fq}${base}` : fq + (he3s(S) ? s3 : base);
    const rest = [P.obj ? heNpEn(P.obj.t === 'obj' ? P.obj.np : P.obj, 'obj') : '', ...P.comps.filter(c => !heIsTime(c)).map(c => c.t === 'pp' ? hePpEn(c, P.v) : c.t === 'lpron' ? `${P.v.lEn || 'to'} ${c.a.en}` : c.a.e[1])].filter(Boolean);
    return heCap(`${who} ${vp}${rest.length ? ' ' + rest.join(' ') : ''}${tail}`) + '.';
  }
  if (P.type === 'nom') {
    const S = P.S, x = P.pred, who = heSubjEn(P.subj, S);
    const pred = x.t === 'adjp' ? (x.mod ? 'very ' : '') + x.a.e[4] : x.t === 'np' ? heNpEn(x, 'pred') : x.t === 'pp' ? hePpEn(x) : x.a.e[1];
    return heCap(`${who} ${heBe(S, P.tense === 'past', !!P.neg)} ${pred}${tail}`) + '.';
  }
  // there is / have
  const th = P.thing, thEn = heNpEn(th, 'thing'), locs = P.locs.map(l => ' ' + hePpEn(l)).join(''), past = P.tense === 'past', neg = !!P.neg;
  if (P.poss) {
    const o = P.poss.t === 'lpron' ? { en: P.poss.a.subj, S: { per: P.poss.a.per, g: P.poss.a.g, n: P.poss.a.n } } : { en: heNpEn(P.poss.np, 'subj'), S: { per: 3, g: P.poss.np.g, n: P.poss.np.n } };
    const have = past ? (neg ? 'didn’t have' : 'had') : neg ? (he3s(o.S) ? 'doesn’t have' : 'don’t have') : he3s(o.S) ? 'has' : 'have';
    return heCap(`${o.en} ${have} ${thEn}${locs}${tail}`) + '.';
  }
  const pl = th.n === 'p' || !!th.num, be = past ? (pl ? 'were' : 'was') : pl ? 'are' : 'is';
  return heCap(`there ${be}${neg ? 'n’t' : ''} ${thEn}${locs}${tail}`) + '.';
}

/* ---------------- making a sentence ---------------- */
const heR = a => a[Math.floor(Math.random() * a.length)];
const heP = p => Math.random() < p;
const HE_COLOR = { pron: 'pron', lpron: 'pron', shel: 'pron', noun: 'noun', adj: 'adj', verb: 'verb', haya: 'verb', yesh: 'verb', ein: 'verb', neg: 'adv', adv: 'adv', mod: 'adv', et: 'part', prep: 'prep', num: 'det', one: 'det', dem: 'det' };
const HE_GN = (g, n) => n === 'p' ? (g === 'f' ? 'f pl' : g === 'm' ? 'm pl' : 'pl') : g === 'f' ? 'f' : g === 'm' ? 'm' : '';
// the little meaning under each word in the tray
function heGloss(a) {
  switch (a.k) {
    case 'pron': return a.en + (a.per === 2 ? ' (' + HE_GN(a.g, a.n) + ')' : '');
    case 'lpron': return `to ${a.en}`;
    case 'shel': return a.mine;
    case 'et': return '(marks “the” thing)';
    case 'noun': { const e = a.e, w = a.n === 'p' ? e[5] || e[4] : e[4], the = a.def === true && !heName(e) ? 'the ' : '';
      const tt = heName(e) || e[3] === 'lang' ? '' : '(the) ';
      return a.pre === 'ב' ? (e[3] === 'lang' ? 'in ' : e[3] === 'thing' ? 'with ' + tt : 'in ' + tt) + w : a.pre === 'ל' ? 'to ' + tt + w : a.pre === 'מ' ? 'from ' + (the || (heName(e) ? '' : 'a ')) + w : the + w; }
    case 'adj': { const t = HE_GN(a.g, a.n); return a.e[4] + (t ? ' · ' + t : '') + (a.def ? ' · with ה' : ''); }
    case 'verb': { const en = heVEn(a.e); return a.tense === 'past' ? `${en[2]} · ${a.per === 1 ? (a.n === 'p' ? 'we' : 'I') : a.per === 2 ? 'you ' + HE_GN(a.g, a.n) : a.n === 'p' ? 'they' : a.g === 'f' ? 'she' : 'he'}` : `${en[0]} · ${HE_GN(a.g, a.n) || 'm/f'}`; }
    case 'haya': return a.per === 3 ? (a.n === 'p' ? 'were' : 'was') + ' · ' + (a.n === 'p' ? 'pl' : a.g === 'f' ? 'f' : 'm') : (a.per === 1 && a.n === 's' ? 'was · I' : a.per === 1 ? 'were · we' : 'were · you ' + HE_GN(a.g, a.n));
    case 'yesh': return 'there is / has'; case 'ein': return 'there isn’t'; case 'neg': return 'not'; case 'mod': return 'very';
    case 'prep': return a.p === 'עם' ? 'with' : 'on'; case 'num': return a.en + ' · ' + (a.g === 'f' ? 'f' : 'm');
    case 'one': return 'one · ' + a.g; case 'dem': return a.en + (a.n === 'p' ? '' : ' · ' + a.g); case 'adv': return a.e[1];
  }
  return '';
}
const heChip = a => chip({ k: HE_COLOR[a.k] || 'noun', w: a.w, gloss: heGloss(a) });
const heA = w => (heLex().get(w) || [])[0];
// the reading the sentence maker means (a word can have more than one)
const heAof = (w, f) => (heLex().get(w) || []).find(f) || heA(w);
const heNounsOf = (kinds, pref, only) => { const L = HE_NOUN.filter(e => kinds.includes(e[3]) && (!only || only.includes(e[0]) || e.mine && kinds.includes(e[3]) && only === HE_ANY)); const mine = L.filter(e => pref?.has(e[0]) || e.mine); return mine.length && heP(0.5) ? mine : L; };
const heAdjFor = e => HE_ADJ.filter(a => [...a[5]].some(c => HE_KIND_OF[c] === e[3]));
// a noun phrase as words: [{w, a}] where a is the reading meant
function heMakeNP(e, o = {}) {
  const out = [], n = o.n || 's', def = heName(e) ? true : !!o.def, pre = o.pre || '';
  if (o.num) out.push(heA(heNumFor(o.num, e[2])));
  const nw = heNF(e, n, o.num ? false : def, pre);
  out.push(heAof(nw, a => a.k === 'noun' && a.e === e));
  if (o.adj) { const w = heAF(o.adj, e[2], n, def && !o.num); out.push(heAof(w, a => a.k === 'adj' && a.e === o.adj)); if (o.mod) out.push(heA('מאוד')); }
  if (o.one) out.push(heA(e[2] === 'f' ? 'אחת' : 'אחד'));
  if (o.dem) out.push(heA(heDemFor(e[2], n)));
  if (o.shel) out.push(heA(o.shel));
  return out;
}
// where things usually are, and what animals do (the sentence maker only: the checker judges the grammar)
const HE_ANY = [];
const HE_WHERE = { food: 'מטבח מסעדה', drink: 'מטבח מסעדה', animal: 'גן פארק בית חדר', read: 'ספרייה חדר משרד', thing: 'חדר משרד חנות מטבח', song: 'חדר', film: 'חדר', person: 'בית פארק גן עיר משרד ספרייה מסעדה שוק חנות חדר מטבח' };
const HE_ANIMAL_OBJ = 'לחם תפוח גבינה חלב כלב חתול ציפור סוס ילד ילדה כדור'.split(' ');
const hePlaces = s => String(s || '').split(' ').filter(Boolean);
function heRandNP(kinds, pref, o = {}) {
  const e = heR(heNounsOf(kinds, pref, o.only)); if (!e) return null;
  const n = e[1] && !o.sg && heP(o.pl ?? 0.3) ? 'p' : 's', def = heName(e) || (o.def ?? heP(0.55));
  const adjs = heAdjFor(e), adj = o.noAdj || heName(e) || !adjs.length || !heP(o.adjP ?? 0.3) ? null : heR(adjs);
  const num = n === 'p' && !def && !o.pre && heP(0.3) ? heR([2, 3]) : 0;
  const dem = !heName(e) && def && !o.pre && heP(0.12) ? 1 : 0;
  const shel = def && !dem && heP(heName(e) ? 0.3 : 0.15) ? heR(HE_SHEL)[0] : null;
  return { e, n: num ? 'p' : n, def, words: heMakeNP(e, { n, def, pre: o.pre, adj, num, dem, shel, mod: adj && heP(0.15) }) };
}
function heGenVerb(pref) {
  const vs = HE_VERB.filter(v => v.pres), mine = vs.filter(v => pref?.has(heVP(v)[0]) || pref?.has(v.inf) || v.mine), v = heR(mine.length && heP(0.5) ? mine : vs);
  const past = !!heVPast(v) && heP(0.5);
  const kinds = v.who === 'a' ? ['person', 'person', 'animal'] : ['person'];
  let subj = [], S, pronSubj = heP(0.5);
  if (pronSubj) { const p = heR(HE_PRON); S = { per: p[1], g: p[2] === 'x' ? heR(['m', 'f']) : p[2], n: p[3] }; if (!(past && p[1] < 3 && heP(0.4))) subj = [heAof(p[0], a => a.k === 'pron')]; }
  else { const np = heRandNP(kinds, pref, { def: heP(0.7) }); S = { per: 3, g: np.e[2], n: np.n, animal: np.e[3] === 'animal' }; subj = np.words; }
  const animal = !!S.animal;
  const vw = heVerbFor(v, past ? 'past' : 'pres', S), V = heAof(vw, a => a.k === 'verb' && a.e === v && a.tense === (past ? 'past' : 'pres'));
  const neg = heP(0.2), freq = !neg && heP(0.12) ? heR(['תמיד', 'לפעמים']) : null;
  let obj = [];
  if (v.obj && heP(0.75)) {
    const okinds = v.obj === 'O' ? null : [...v.obj].map(c => HE_KIND_OF[c]);
    const pool = okinds ? okinds : ['read', 'thing', 'place'];
    let np = null;
    for (let t = 0; t < 8 && !np; t++) { const x = heRandNP(pool, pref, { def: heP(0.55), pl: 0.25, only: animal ? HE_ANIMAL_OBJ : null }); if (x && (!okinds ? heFlag(x.e, 'O') : true) && !(x.e[3] === 'lang' && x.def)) np = x; }
    if (np) obj = np.def ? [heAof('את', a => a.k === 'et'), ...np.words] : np.words;
  }
  let comps = [];
  const lk = v.l ? [...v.l].map(c => HE_KIND_OF[c]) : [];
  if (v.home && heP(0.2)) comps.push([heA('הביתה')]);
  else if (lk.length && (!obj.length || heP(0.4)) && heP(0.6)) comps.push(heRandNP(lk, pref, { pre: 'ל', noAdj: heP(0.6), pl: 0.1, def: true, only: animal ? hePlaces(HE_WHERE.animal) : lk[0] === 'place' ? hePlaces(HE_WHERE.person).concat('ים') : null }).words);
  else if (v.m && heP(0.4)) comps.push(heRandNP(['place'], pref, { pre: 'מ', noAdj: true, sg: true, def: true }).words);
  else if (v.b && heP(0.35)) { const k = [...v.b].map(c => HE_KIND_OF[c]); comps.push(heRandNP(k, pref, { pre: 'ב', noAdj: true, sg: true, def: true }).words); }
  else if (!v.noB && hePlaces(v.at).length && heP(0.35)) { const at = hePlaces(v.at).filter(w => !animal || HE_WHERE.animal.includes(w)); if (at.length) comps.push(heRandNP(['place'], pref, { pre: 'ב', adjP: 0.2, sg: heP(0.8), def: heP(0.8), only: at }).words); }
  if (heP(0.12) && !animal && v.at !== '') { const np = heRandNP(v.who === 'a' && heP(0.3) ? ['animal'] : ['person'], pref, { def: true, noAdj: true }); if (np) comps.push([heA('עם'), ...np.words]); }
  if (v.man && heP(0.15)) comps.push([heA(heR(['הרבה', 'מהר']))]);
  if (S.n === 'p' && heP(0.12)) comps.push([heA('יחד')]);
  const time = v.inf !== 'לאהוב' && heP(0.4) ? heR(past ? ['אתמול', 'היום', 'בבוקר', 'בערב'] : ['עכשיו', 'היום', 'בבוקר', 'בערב']) : null;
  const front = time && heP(0.5);
  const inv = front && past && !pronSubj && heP(0.4);
  const out = [];
  if (front) out.push(heAof(time, a => a.k === 'adv'));
  if (!inv) out.push(...subj);
  if (freq) out.push(heA(freq));
  if (neg) out.push(heA('לא'));
  out.push(V);
  if (inv) out.push(...subj);
  out.push(...obj);
  for (const c of comps) out.push(...c);
  if (time && !front) out.push(heAof(time, a => a.k === 'adv'));
  return out;
}
function heGenNom(pref) {
  const past = heP(0.35), neg = heP(0.2), r = Math.random();
  let subj, S, pred, copOK = false;
  const usePron = heP(0.45);
  if (usePron) { const p = heR(HE_PRON); S = { per: p[1], g: p[2] === 'x' ? heR(['m', 'f']) : p[2], n: p[3], kind: 'person' }; subj = (past && p[1] < 3 && heP(0.3)) ? [] : [heAof(p[0], a => a.k === 'pron')]; }
  else { const np = heRandNP(['person', 'animal', 'thing', 'food', 'drink', 'read', 'place', 'song', 'film'], pref, { def: true }); S = { per: 3, g: np.e[2], n: np.n, kind: np.e[3] }; subj = np.words; }
  let state = false;
  if (r < 0.5) {
    const adjs = HE_ADJ.filter(a => [...a[5]].some(c => HE_KIND_OF[c] === S.kind)); if (!adjs.length) return null;
    const a = heR(adjs), g = S.g === 'x' ? heR(['m', 'f']) : S.g;
    pred = [heAof(heAF(a, g, S.n, false), x => x.k === 'adj' && x.e === a)]; if (heP(0.2)) pred.push(heA('מאוד')); state = /^(עייף|שמח|רעב|עסוק|חם|קר)$/.test(a[0]);
  } else if (r < 0.7 && S.kind === 'person') {
    const ps = HE_NOUN.filter(e => e[3] === 'person' && !heName(e) && (S.n === 's' || e[1]) && (S.g === 'x' || e[2] === S.g || !HE_PAIR[e[0]]));
    const e = heR(ps); pred = heMakeNP(e, { n: S.n, def: false, adj: heP(0.25) ? heR(heAdjFor(e)) : null }); copOK = !usePron;
  } else {
    if (S.kind === 'place') return null;
    const onTable = /^(food|drink|read)$/.test(S.kind) && heP(0.5);
    pred = onTable ? [heA('על'), ...heRandNP(['thing'], pref, { def: true, noAdj: true, sg: true, only: ['שולחן', 'כיסא'] }).words] : heRandNP(['place'], pref, { pre: 'ב', adjP: 0.15, sg: true, def: true, only: hePlaces(HE_WHERE[S.kind] || HE_WHERE.person) }).words;
    state = true;
  }
  const time = state && heP(0.3) ? heR(past ? ['אתמול', 'בבוקר', 'בערב', 'היום'] : ['עכשיו', 'היום', 'בבוקר', 'בערב']) : null, front = time && heP(0.5);
  const out = [];
  if (front) out.push(heAof(time, a => a.k === 'adv'));
  out.push(...subj);
  if (copOK && !past && heP(0.35)) out.push(heAof(heCopFor(S), a => a.k === 'pron'));
  if (neg) out.push(heA('לא'));
  if (past) out.push(heAof(heHayaFor(S), a => a.k === 'haya'));
  out.push(...pred);
  if (time && !front) out.push(heAof(time, a => a.k === 'adv'));
  return out;
}
function heGenExist(pref) {
  const past = heP(0.3), neg = heP(0.3), possess = heP(0.6);
  const th = heRandNP(['animal', 'thing', 'read', 'food'], pref, { def: false, pl: 0.3, adjP: 0.3 });
  if (!th) return null;
  let poss = [];
  if (possess) poss = heP(0.7) ? [heAof(heR(HE_LPRON)[0], a => a.k === 'lpron')] : heRandNP(['person'], pref, { pre: 'ל', def: true, noAdj: true, sg: true }).words;
  const V = past ? heAof(heHayaFor({ per: 3, g: th.e[2], n: th.n }), a => a.k === 'haya') : heA(neg ? 'אין' : 'יש');
  const onTable = th.e[3] !== 'animal' && th.e[0] !== 'מכונית' && heP(0.35);
  const loc = !possess || heP(0.2) ? (onTable ? [heA('על'), ...heRandNP(['thing'], pref, { def: true, noAdj: true, sg: true, only: ['שולחן'] }).words] : heRandNP(['place'], pref, { pre: 'ב', noAdj: true, sg: true, def: true, only: hePlaces(HE_WHERE[th.e[3]] || HE_WHERE.thing) }).words) : [];
  const out = [], locFront = loc.length && !possess && heP(0.5), possFront = poss.length && heP(0.2);
  if (locFront) out.push(...loc);
  if (possFront) out.push(...poss);
  if (past && neg) out.push(heA('לא'));
  out.push(V);
  if (!possFront) out.push(...poss);
  out.push(...th.words);
  if (!locFront) out.push(...loc);
  return out;
}
// wrong forms of the words in the sentence: the other gender, ה on or off, ב / ל swapped, את added…
function heWrong(a) {
  const L = heLex(), out = [];
  const add = w => { if (w && w !== a.w && L.has(w)) out.push(w); };
  if (a.k === 'verb') { const v = a.e; if (a.tense === 'pres') heVP(v).forEach(add); else { const p = heVPast(v); [p[0], p[3], p[4], p[8], heVP(v)[0]].forEach(add); } }
  if (a.k === 'adj') { [0, 1, 2, 3].forEach(i => add(a.e[i])); add(a.def ? a.w.slice(1) : 'ה' + a.w); }
  if (a.k === 'noun' && !heName(a.e)) { if (!a.pre) add(a.def === true ? heNF(a.e, a.n, false, '') : heNF(a.e, a.n, true, '')); if (a.pre === 'ב') add(heNF(a.e, a.n, true, 'ל')); if (a.pre === 'ל') add(heNF(a.e, a.n, true, 'ב')); }
  if (a.k === 'haya') ['היה', 'הייתה', 'היו'].forEach(add);
  if (a.k === 'num') HE_NUM.filter(x => x[1] === a.v).forEach(x => add(x[0]));
  if (a.k === 'dem') HE_DEM.forEach(x => add(x[0]));
  if (a.k === 'one') HE_ONE.forEach(x => add(x[0]));
  if (a.k === 'pron') HE_PRON.filter(p => p[1] === a.per).forEach(p => add(p[0]));
  if (a.k === 'yesh') add('אין');
  return out;
}
function heGenerate(pref) {
  for (let t = 0; t < 300; t++) {
    const r = Math.random(), A = r < 0.55 ? heGenVerb(pref) : r < 0.8 ? heGenNom(pref) : heGenExist(pref);
    if (!A || A.some(a => !a) || A.length < 2 || A.length > 11) continue;
    const words = A.map(heChip), res = heCheck(words); if (!res.ok) continue;
    const seen = new Set(words.map(w => w.w)), extra = [];
    const wrong = A.flatMap(heWrong).sort(() => Math.random() - 0.5);
    if (A.some(a => a.k === 'noun' && a.def === false && !a.pre) && heP(0.5)) wrong.unshift('את');
    for (const w of wrong) { if (extra.length >= 4) break; if (seen.has(w)) continue; seen.add(w); extra.push(heChip(w === 'את' ? heAof(w, a => a.k === 'et') : heA(w))); }
    for (const w of [heR(HE_NOUN.filter(e => !heName(e)))[0], heR(['היום', 'לא', 'מאוד', 'עם', 'כאן'])]) if (!seen.has(w) && heA(w)) { seen.add(w); extra.push(heChip(heA(w))); }
    return { words, extra: extra.slice(0, Math.max(3, 13 - words.length)), english: heEnglish(res.P) };
  }
  return null;
}

/* ---------------- register ---------------- */
if (!BLD_TYPES.part) BLD_TYPES.part = ['particle', 'marks what a word does: את (the thing you act on)…'];
BLD_LANGS.he = { name: 'Hebrew', check: heCheck, gen: heGenerate, voice: 'he-IL', english: heEnglish, types: ['pron', 'noun', 'verb', 'adj', 'det', 'prep', 'adv', 'part'],
  text: words => words.map(c => c.w).join(' ') + '.' };
BLD_ORDER.he = { rows: [
    ['A basic sentence (read right to left)', [['pron', 'who'], ['adv', '(לא)'], ['verb', 'verb'], ['part', '(את)'], ['noun', 'what'], ['noun', '(ב / ל + place)']]],
    ['“The” and describing words', [['det', '(שני / שתי)'], ['noun', 'ה + noun'], ['adj', 'ה + describing word'], ['det', '(הזה)'], ['pron', '(שלי)']]],
    ['Saying what something is like', [['noun', 'ה + noun'], ['adv', '(לא)'], ['adj', 'describing word, no ה']]],
    ['Saying where something is', [['pron', 'who / what'], ['verb', '(היה, in the past)'], ['noun', 'ב + place'], ['prep', 'or על + thing']]],
    ['There is / I have', [['noun', '(ב + place)'], ['verb', 'יש / אין'], ['pron', '(לי, לך, לו…)'], ['noun', 'thing, no ה']]],
    ['Starting with when', [['adv', 'אתמול'], ['verb', 'past verb'], ['noun', 'who'], ['noun', '(where)']]],
  ], tips: [
    ['noun', '<b>ה</b> (the) is written on the front of the word: <b>הספר</b>. <b>ב</b> (in), <b>ל</b> (to) and <b>מ</b> (from) too: <b>בבית, לפארק, מהים</b>. ב and ל swallow the ה; מ keeps it.'],
    ['adj', 'Describing words go <b>after</b> the noun and match it: <b>ילדה קטנה, ילדים קטנים</b>. After a noun with ה they take ה too: <b>הילדה הקטנה</b>. Without it, it says what the noun is like: <b>הילדה קטנה</b> (the girl is small).'],
    ['verb', 'The present has four forms: <b>אוכל, אוכלת, אוכלים, אוכלות</b>, and always needs who. The past changes by person: <b>אכלתי</b> (I), <b>אכלת</b> (you), <b>אכל</b> (he), <b>אכלה</b> (she), <b>אכלנו, אכלתם, אכלו</b>. You can leave out אני, אתה, את, אנחנו, אתם, אתן in the past.'],
    ['part', '<b>את</b> goes before the thing you act on when it has ה or is a name: <b>אני רואה את הכלב</b>, but <b>אני רואה כלב</b>.'],
    ['verb', 'No “is” in the present: <b>הוא בבית</b> (he is at home). Past: <b>הוא היה בבית</b>. <b>יש</b> / <b>אין</b>: there is / there isn’t. <b>יש לי כלב</b> = I have a dog; in the past <b>היה / הייתה / היו</b> match the thing: <b>הייתה לי עוגה</b>.'],
    ['adv', '<b>לא</b> goes right before the verb or before what something is like. <b>תמיד</b> goes before the verb. Time words (<b>היום, אתמול, עכשיו</b>) go at the start or the end; after one at the start, a past verb can come before the noun: <b>אתמול הלך הילד לפארק</b>.'],
    ['det', '<b>שני</b> / <b>שתי</b> (2) and <b>שלושה</b> / <b>שלוש</b> (3) go before a plural noun: masculine <b>שלושה ספרים</b>, feminine <b>שלוש עוגות</b>. <b>אחד / אחת</b> and <b>הזה / הזאת / האלה</b> go after it.'] ] };

/* ---------------- Your own Hebrew words (📚 Add my deck's words) ---------------- */
const HE_BASE = { n: HE_NOUN.length, a: HE_ADJ.length, v: HE_VERB.length };
const heNiqqud = s => String(s || '').normalize('NFC').replace(/[֑-ׇ]/g, '');
const heKnown = w => HE_NOUN.slice(0, HE_BASE.n).some(e => e[0] === w || e[1] === w) || HE_ADJ.slice(0, HE_BASE.a).some(a => a.slice(0, 4).includes(w))
  || HE_VERB.slice(0, HE_BASE.v).some(v => v.inf === w || heVP(v).includes(w)) || HE_LEX_BASE().has(w);
const HE_LEX_B = new Set(heLex().keys());   // the built-in words only (made before any of yours are added)
const HE_LEX_BASE = () => HE_LEX_B;
// a guess at the present forms from the infinitive of the most common pattern: לכתוב → כותב, כותבת, כותבים, כותבות
function heConjGuess(inf) {
  const m = /^ל(.)(?:ו)?(.)(?:ו)?(.)$/.exec(inf); if (!m) return [];
  const [, a, b, c] = m; if (/[והי]/.test(a + c)) return [];
  const st = a + 'ו' + b + c; return [st, st + 'ת', st + 'ים', st + 'ות'];
}
const heFin = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
const heUnfinal = w => w.slice(0, -1) + (heFin[w.slice(-1)] || w.slice(-1));
const hePlGuess = (w, g) => g === 'f' ? (/[הת]$/.test(w) ? w.slice(0, -1) + 'ות' : w + 'ות') : heUnfinal(w) + 'ים';
function heApplyMine() {
  HE_NOUN.length = HE_BASE.n; HE_ADJ.length = HE_BASE.a; HE_VERB.length = HE_BASE.v;
  for (const m of S.bldWords || []) {
    if (!m || m.lang !== 'he' || !m.w || !m.en || heKnown(m.w) || !/^[א-ת]+$/.test(m.w)) continue;
    const cat = m.cat || 'thing';
    if (m.k === 'noun') { const e = [m.w, m.pl && /^[א-ת]+$/.test(m.pl) ? m.pl : null, m.g === 'f' ? 'f' : 'm', cat, m.en, m.pl ? bldPlEn(m.en) : null, cat === 'food' || cat === 'drink' ? 'M' : '']; e.mine = true; HE_NOUN.push(e); }
    if (m.k === 'adj') { const f = m.forms?.length === 4 ? m.forms : BLD_MINE.he.adj(m.w); if (f.every(x => /^[א-ת]+$/.test(x))) HE_ADJ.push([...f, m.en, 'patfdrsl']); }
    if (m.k === 'verb' && Array.isArray(m.forms) && m.forms.length === 4 && m.forms.every(x => /^[א-ת]+$/.test(x))) {
      const en = String(m.en).replace(/^to\s+/, '');
      HE_VERB.push({ inf: m.w, pres: m.forms.join(' '), past: null, en: [en, bld3sEn(en), en, typeof bldIngEn === 'function' ? bldIngEn(en) : en + 'ing'].join('|'), obj: m.obj === 'in' ? '' : m.obj === 'trp' ? 'pa' : 'tfdrs', who: m.who === 'a' ? 'a' : 'p', mine: true });
    }
  }
  HE_LEX = null;
}
if (typeof bldApplyMine === 'function') { const prevHeApply = bldApplyMine; bldApplyMine = function () { prevHeApply(); heApplyMine(); }; }
BLD_MINE.he = { name: 'Hebrew', forms: 'present: he, she, they (m), they (f) — כותב, כותבת, כותבים, כותבות', nForms: 4, m: 'Masculine', f: 'Feminine',
  conj: w => heConjGuess(w), pl: w => hePlGuess(w, /[הת]$/.test(w) ? 'f' : 'm'),
  adj: w => /ה$/.test(w) ? [w, w, w.slice(0, -1) + 'ים', w.slice(0, -1) + 'ות'] : /י$/.test(w) ? [w, w + 'ת', w + 'ים', w + 'ות'] : [w, heUnfinal(w) + 'ה', heUnfinal(w) + 'ים', heUnfinal(w) + 'ות'],
  known: w => heKnown(heNiqqud(w)), gender: w => /[הת]$/.test(w) ? 'f' : 'm', isVerb: w => /^ל[א-ת]{3,}$/.test(heNiqqud(w)), refl: () => false, minLen: 2,
  guess: (w, en) => /^(hello|hi|thanks?|thank you|bye|goodbye|good|sorry|excuse|please|welcome|you.?re|yes|no|not|how|what|who|where|why|when|which|and|but|or|of|in|on|at|today|tomorrow|yesterday|now|always|never|here|there)( |$)/i.test(en) ? '' : 'noun',
  parse: s => { const w = heNiqqud(s).replace(/[（(][^）)]*[）)]/g, '').replace(/[״׳"'״]/g, '').replace(/\s+/g, ' ').trim(); return /^[א-ת]+$/.test(w) ? { w, g: /[הת]$/.test(w) ? 'f' : 'm' } : null; },
  intro: 'a word starting with ל that ends like לכתוב is probably a verb). Only the present is used for your verbs: check the four forms (he, she, they m, they f), for example כותב, כותבת, כותבים, כותבות. Nouns ending in ה or ת are usually feminine.' };
